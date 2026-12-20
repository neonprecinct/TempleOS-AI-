# HolyC WebGPU compute driver

This experimental interface lets a HolyC program allocate GPU buffers, upload bytes, compile WGSL from a guest file, bind buffers, dispatch compute work, wait for queue completion, read results and release resources. The browser supplies WebGPU objects in a dedicated worker. JavaScript has no matrix dimensions, model architecture, tokenizer or sampling logic in this path.

## Run inside TempleOS

Start a new live session with `./start`. Run each command separately at the prompt.

```c
#include "::/GPUTest.HC";
#include "::/GPUChat.HC";
```

The first command multiplies a 2×3 and a 3×2 signed integer matrix. HolyC calculates each answer independently and prints the pairs. Expect 20, 14, 56 and 41 followed by PASS.

The second opens Chat.HC through its compatibility entry point. Both desktop and web chat use the driver inside the inference guest. Automatic mode checks adapter information, runs a matrix test and compares every output of the actual vocabulary projection against a CPU result. A fallback adapter requires explicit opt-in in web chat. CPU-only mode skips WebGPU.

## Implementation

[TempleChat.HC](native/TempleChat.HC) reads [Projection.WGSL](native/Projection.WGSL) from RedSea, uploads the output matrix in chunks, schedules work and reads scores back. The shader computes a blocked matrix-vector product. HolyC owns tokenization, the transformer layers, attention cache and sampling. If a dispatch fails, HolyC computes the affected product on the CPU, disables acceleration and continues generation.

The inference build adds GPURequest op 12 to upload a slice of its private arena. It translates that slice into the normal upload operation. The [browser binding](chat/os/gpu-worker.js) holds browser WebGPU resources. The desktop matrix demo uses its own device through [GPU.HC](source/GPU.HC).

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

With the test server running, use **npm run test:gpu**. The software adapter test compares the projection with the CPU and checks that a reply used WebGPU. The loss test destroys the test device during generation and checks that the response finishes on CPU. The desktop test runs GPUTest.HC and GPUChat.HC using keyboard input. Software-adapter results do not establish physical GPU throughput.
