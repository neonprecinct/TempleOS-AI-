# HolyC WebGPU compute driver

This experimental interface lets a HolyC program allocate GPU buffers, upload bytes, compile WGSL from a guest file, bind buffers, dispatch compute work, wait for queue completion, read results and release resources. The browser supplies WebGPU objects in a dedicated worker. JavaScript has no matrix dimensions, model architecture, tokenizer or sampling logic in this path.

## Run inside TempleOS

Start a new live session with `./start`. Run each command separately at the prompt.

```c
#include "::/GPUTest.HC";
#include "::/GPUChat.HC";
```

The first command multiplies a 2×3 and a 3×2 signed integer matrix. HolyC calculates each answer independently and prints the pairs. Expect 20, 14, 56 and 41 followed by PASS.

The second takes a snapshot of the current TempleGPT-1M model. With no active model it loads the bundled demonstration weights. To try trained weights, run Train.HC first or load a 1M checkpoint through Chat.HC and quit Chat. Enter a short ASCII prompt. Lowercase q stops decoding. The program handles one prompt, up to 224 characters, and generates up to 16 characters with greedy printable sampling with end-token detection. The program escapes the DolDoc dollar marker as a question mark.

![HolyC matrix verification and native decoding](evidence/GPU-Decode.png)

## Implementation

[GPU.HC](source/GPU.HC) wraps GPURequest and sleeps between polls. [GPUTest.HC](source/GPUTest.HC) and [MatMul.WGSL](source/MatMul.WGSL) are a minimal example. [GPUChat.HC](source/GPUChat.HC) requests one v1 export from the original backend. It uploads the 4,003,328 weight bytes once, creates a 1,310,720-byte key/value cache, and writes the token and position to an eight-byte input buffer on each dispatch. [Decode.WGSL](source/Decode.WGSL) runs one 128-lane workgroup per token. It computes the tied embedding, five pre-normalized transformer blocks with rotary attention and GELU, final normalization, projection, and greedy choice including the end token. The 516-byte output holds the chosen token and 128 float32 logits. Readback waits for prior commands on the same queue. The prompt loop and stop handling stay in HolyC.

The inference shader uses fixed v1 offsets. It assumes the exact tensor order and character vocabulary documented in [AI.md](AI.md). The original model worker supplies initialization, weight export and training. Chat.HC still uses the original generator and supports both profiles. The shader requires WebGPU and supports only 1M. If no adapter is available GPUChat.HC uses the standard worker for one prompt and GPUTest.HC verifies the CPU results separately. The single-workgroup shader prioritizes correctness and has not been tuned for throughput.

## GPURequest v1

The compiler lowers GPURequest(op,id,ptr,size,x,y) to service 0x475001. [gpu.h](source/gpu.h) validates the guest range before a copy. The Wasm export gpuMailbox points to eight 32-bit words (state, opcode, slot, byte count or group count, reserved, x, y, adapter) followed by 4 MiB of staging. [gpu.js](ai/gpu.js) polls from the desktop and transfers copies to [gpu-worker.js](ai/gpu-worker.js). Pointers never reach a worker. This command slot is independent of AIRequest. One client at a time should use it per desktop.

| Op | Use |
|---|---|
| 0 | Read status. 0 absent, 1 ready or success, 2 queued, 3 submitted |
| 1 | Read adapter code. 0 inactive, 1 no fallback flag detected, 2 fallback detected |
| 2 | Copy the last successful readback to ptr of capacity size. Returns byte count |
| 3 | Request the default adapter and compute device |
| 4 | Allocate size bytes in buffer slot id |
| 5 | Upload size bytes from ptr at byte offset x |
| 6 | Compile size bytes of WGSL from ptr into pipeline slot id, entry point main |
| 7 | Read size bytes from buffer id at offset x into staging |
| 8 | Dispatch pipeline id with size × y × 1 workgroups. x packs up to four storage slots from least significant byte to most significant. 0x030201 binds slots 1, 2, 3 in order |
| 9 | Wait for queue completion |
| 10 | Destroy buffer id |
| 11 | Terminate the worker and release all resources |

Use slots 1–15, four-byte buffer alignment and transfers up to 4 MiB. Total GPU storage allocations are capped at 64 MiB per driver instance. WGSL source is limited to 64 KiB. Each dispatch supports at most 65,536 workgroups total with each dimension at most 65,535. A submission returns 1 on acceptance. Errors are -1 busy or absent, -2 invalid input, -3 unavailable, -4 compilation or WebGPU validation, -5 timeout, device loss or worker failure. GPUPrepare uses -6 for snapshot failure. The 60-second command timeout closes the worker. GPUClose releases the pipelines as well as any remaining buffers. Run only trusted guest programs and shaders. Large workloads can occupy the adapter.

## Checks

Run with the local server active and Playwright available. The following commands opt into a software adapter for test coverage. Omit SOFTWARE_GPU when testing the system adapter and check the actual browser adapter independently.

```sh
CHROME=/usr/bin/google-chrome SOFTWARE_GPU=1 node tests/gpu-browser.cjs
CHROME=/usr/bin/google-chrome SOFTWARE_GPU=1 node tests/gpu-parity.cjs
CHROME=/usr/bin/google-chrome SOFTWARE_GPU=1 REFERENCE=webgpu node tests/gpu-parity.cjs
node tests/ai-guest.cjs
```

The Chrome SwiftShader run passed all four matrix comparisons. The browser test also verified output scores and the selected printable token from GPUChat.HC. The numerical test feeds the same weights and five successive character IDs to the shader and the reference backend. Across 640 logits the observed maximum absolute differences were 2.78e-6 or less against CPU and 4.48e-7 or less against WebGPU in separate runs with random initializations. Those are observations from software WebGPU. Physical GPU execution and performance remain unverified.
