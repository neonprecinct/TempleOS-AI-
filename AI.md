# TempleOS AI • first milestone

Independent snapshot of neonprecinct/TemplsOSWASM main e5f3a8f4dfc5dccd4adcc6464ac804873f31ec13 (718 files, upstream SHA256SUMS checked). Keep the ISO and the original Maze program unchanged.

## Design before implementation

* source/extract.py expands the hash-checked 5.03 RedSea ISO. build.py lowers selected HolyC to C and Zig links a freestanding wasm32 runtime. sysimage.py and link.cjs link compiled units. This is a source port. There is no x86 instruction loop. browser.js instantiates dynamic guest Wasm with h.svc, executes it and resumes suspended work through browser.execute/resume.
* Linear memory holds the heap, virtual hardware state, indexed framebuffer and private writable RedSea volume. Browser events, timers, frame ticks and cooperative task resumption replace PC interrupts. The browser presents pixels and sound, delivers keys and pointer events and saves volume changes via persistence.js. secondary.js handles parallel work.
* Add a typed integer service to the guest compiler, copy through a bounded mailbox and poll it once per frame. Keep model state in a dedicated worker per mounted desktop. Start with a HolyC request and a real forward pass, then train, report progress and round-trip a checkpoint. Ship guest code on RedSea. Keep the original launcher and guest rendering.
* T/Demo/Games/Maze.HC uses mouse-drawn text cells, a draw callback and right-click four-neighbor depth-first traversal with visited dots, a 2048-entry explicit stack, backtracking and a boundary exit. Later MazeAI.HC can compare this with BFS and a policy learned from BFS paths on the same grids.
* GenAI NanoGPT 1.7.4 exposes TeachableLLM.create, selectBackend, trainTokeniser, training.job and responses.create. Its MIT package bundles TensorFlow.js and a WebGPU backend. Prefer it to karpathy/nanoGPT (Python/PyTorch training) and 0hq/WebGPT (browser inference). Keep the worker local.

## Mailbox v1

HolyC compiles `AIRequest(op,ptr,len,arg,opt,seed)` as a call to h.svc with selector 0x414901. Omitted arguments are zero. Include `#include "::/AI.HC"` in the same source unit as calls to its wrappers. See Train.HC for the asynchronous control flow. The desktop attaches the device on mount and polls when drawing, including guest timer wakes. No new Wasm imports are required. The device is absent in standalone compiler instances.

The Wasm export aiMailbox() returns a byte offset into that instance's linear memory. Twelve little-endian signed 32-bit words precede a 6 MiB staging area. In order these are state, opcode, byte count, arg, opt, seed, backend, parameter count, step or tokens, loss times 10,000, elapsed milliseconds and error. The guest passes I64 addresses and lengths to the service. The kernel checks the full range with available() before copying. Requests copy inputs synchronously. The browser copies again into worker-owned memory, receives snapshots and never dereferences a guest pointer. The application owns and frees its original buffers. Read output before starting another operation. One slot is shared across tasks on a desktop.

| Op | Meaning |
|---|---|
| 0 | Protocol version, 0 absent, 1 attached |
| 1–8 | State, backend (0 none, 1 CPU, 2 WebGPU), parameter count, progress, scaled loss, elapsed ms, error, payload bytes |
| 9 | Copy current payload into writable ptr of capacity len. Returns copied length. No terminator is appended. |
| 10 | Request cancellation. Training and generation stop cooperatively. Other active operations can discard the worker. |
| 11 | Create a fresh model, arg 1 forces CPU. opt 0 or 1 selects 1M, opt 2 selects 10M. Options 3–5 and 7–9 select the pretrained worker and 6 loads the 1M demo. Replaces any unsaved model. |
| 12 | Train on ptr,len text. arg epochs 1–32, opt learning rate in millionths 1–10000, seed slot batch size 1–4. Provide at least 256 × batch + 1 characters. |
| 13 | Generate from ptr,len prompt. arg 1–256 tokens, opt high 16 bits top-k, low 16 temperature in hundredths, seed 0 random. Defaults 20 and 80. Read cumulative text with op 9. |
| 14 | Export a self-contained 1M file or a 10M reference to staging. Wait for state 5 before AISaveModel writes them through FileWrite. |
| 15 | Load a checkpoint into an initialized model. AILoadModel uses FileRead and submits a copy. |
| 16 | Destroy the model and worker. |
| 17 | Return the last submitted opcode. AISaveModel requires a completed export. |
| 18 | Active profile word after staging. 0 none, 1 TempleGPT 1M, 2 TempleGPT 10M, 3 chat, 4 completion. |

Text inputs are limited to 65,536 bytes. Use printable ASCII. A request returns 1 when queued, -1 busy, -2 invalid range, -3 unknown op or -4 absent. States are 0 absent, 1 idle, 2 queued, 3 running, 4 stopping, 5 complete, 6 cancelled and -1 failed. Errors are 1 worker/backend, 2 bad parameters or output limit, 3 missing model, 4 bad checkpoint, 5 device loss, 6 timeout, 7 storage failure, 8 missing drop, 9 invalid model or load failure, 10 generation failure or context overflow and 11 inference-only operation. A worker failure, device loss or timeout discards unsaved state. Recreate and load the last saved file. The timeout is 15 minutes per request and 30 seconds after cooperative cancellation. Use short runs.

## TempleGPT-1M

The pinned GenAI_NanoGPT_v1 decoder uses rotary positions, a 256-character window, four heads, five blocks, width 128, GELU feedforward width 512 and tied embeddings. The tokenizer initializes printable ASCII in ascending order followed by newline and tab, with backend special and reserved slots. There are 128 vocabulary slots. The measured model variable sizes sum to **1,000,832**.

    128 × 128 token embedding
    + 5 × (4 × 128² attention + 2 × 128 × 512 feedforward + 2 × 128 RMS scales)
    + 128 final RMS scales

The library estimate of 999,424 omits RMS scales. v1 files encode this fixed layout and tokenizer by version. Four little-endian uint32 words (0x49504154, 1, parameter count, cumulative step) precede float32 weights in the pinned model's variable order and a 32-byte SHA-256 digest of header and weights. Total 4,003,376 bytes. Length, header, digest and finite weights are checked before assignment. No executable content or remote model loaders are used. The digest detects corruption. Optimizer moments and sampling state are not saved. A new training job initializes a new optimizer.

## TempleGPT-10M and checkpoint v2

Models.HC exposes both profiles. The second uses width 256, 13 layers, eight heads, 1024 feedforward units and the same tokenizer, 256-token context and tied embeddings. The same parameter calculation gives 10,263,296. The loader requires a matching active profile. Errors leave an existing model intact when validation fails.

For this profile, [checkpoints.js](ai/checkpoints.js) writes one float32 tensor per IndexedDB transaction to the local TempleGPT-checkpoints database. A tensor key uses the SHA-256 digest of its bytes, so repeated identical saves reuse blocks. After all writes complete, a manifest records the ordered tensor digests. The guest file has eight little-endian uint32 fields (magic, version 2, parameters, step, layer count, width, heads, context), the 32-byte manifest digest and a SHA-256 checksum over the preceding 64 bytes. The model family, feedforward multiplier, tokenizer and tensor order are fixed by version.

Load verifies the reference, manifest, shapes by element count, finite values and every tensor digest before assignment. A second pass reads and verifies each tensor for assignment. A failure during assignment terminates the worker. Interrupted writes can leave unreferenced blocks. No garbage collection or standalone export for v2 is implemented. Models on the same origin share storage. A reference and local site data are both required to restore weights.

Run `CHROME=/usr/bin/google-chrome node tests/ai-checkpoints.cjs` against the local server for isolated round-trip, deduplication, corruption, missing block and wrong-profile tests. Add `LARGE=1` to the browser keyboard test to exercise Models.HC and the 10M profile.

## Dependencies and provenance

The guest disk adds ten files at its root during packing. The original ISO is unchanged. The sample is original demonstration text. The browser modules in ai/vendor are from the [@genai-fi/nanogpt 1.7.4 distribution](https://www.npmjs.com/package/@genai-fi/nanogpt/v/1.7.4) with its [MIT license](ai/vendor/LICENSE). One console log of training tokens was removed. The local CPU MatMul16 kernel now applies the requested GELU activation for v1. The published CPU implementation returned a plain matrix product. This correction changes CPU outputs for existing weights. See [GPU.md](GPU.md) for the parity checks. Its generated TensorFlow.js backend and GPU device exports are version-specific. Recheck these imports, tensor order, training callbacks, licenses and offline asset lists before upgrading. The worker only uses local inputs. For comparison see [GenAI NanoGPT](https://github.com/knicos/genai-nanogpt), [nanoGPT](https://github.com/karpathy/nanoGPT) and [WebGPT](https://github.com/0hq/WebGPT).

## Verification and remaining work

Run `node tests/ai-guest.cjs`, `node tests/kernelbootcheck.cjs`, `node tests/consolecheck.cjs` and `node tests/taskviewcheck.cjs` at project root. Run displayunitcheck.cjs by absolute path from the rebuilt directory containing T/. All five passed. A fresh rebuild matched the Wasm, disk, AOT results and both root includes. The upstream test reports describe the earlier port.

With Playwright installed and the local server running, run `CHROME=/usr/bin/google-chrome SOFTWARE_GPU=1 node tests/ai-browser.cjs` or set CPU=1 instead. Set URL to override the loopback address. The test uses a temporary browser profile, observes the registers and drives the original launcher and guest with keyboard input. It tests boot, creation, training, save, destruction, fresh load, generation and stop. The recorded WebGPU run used Chrome's Google SwiftShader fallback. It exercised WebGPU compute, with no evidence of physical GPU acceleration. A separate worker round trip produced a byte-identical checkpoint.

This milestone leaves arbitrary architecture settings, validation sets and metrics, scheduled checkpoints, optimizer resume, a graphical loss plot, hardware benchmarks and MazeAI for later work. The loss display uses text bars. Seeded sampling is best effort across backends. Cross-session disk restoration, device loss, memory pressure and all original programs have not been exhaustively tested. Keep backups. Avoid relying on old volume deltas against the new base disk.

The 10M keyboard test passed on SwiftShader using a 320-byte sample for one training update, a 96-byte reference, fresh worker reload, four generated characters and cancellation of a second request. A separate two-step run reached reload but the browser closed during generation. A worker-only round trip reproduced the same checkpoint reference.

The forced CPU keyboard test also passed, including cancellation and return to the prompt. [CPU evidence](evidence/TempleGPT-CPU.png) and [WebGPU evidence](evidence/TempleGPT-WebGPU.png) show independent runs. Timing depends on the backend and the generated sequence.

## Scaling beyond this milestone

A 1 GB target refers to file size. At decimal GB scale, weights alone would allow approximately 250 million float32 or 500 million float16 parameters. The 10M checkpoint path supplements the 64 MiB guest volume with chunked reads and writes. Further scaling depends on measuring peak memory and throughput, reducing precision where supported and providing portable backups. Training requires additional memory for activations, optimizer state and gradients. For pretrained inference measurements see below.

## Chat startup and CPU fallback

With no active model Chat.HC selects SmolLM2. GPUChat.HC requests profile 1 with the final creation argument set to 1. This reads the local ai/demo.bin checkpoint and verifies its v1 header, length, digest and finite values. An active model takes precedence. Train.HC and Models.HC still initialize fresh weights when creating a new model. Chat now defaults to top-k 1 for reproducible demo completions. GPUChat also recognizes the end token. Without an adapter it uses the standard AI worker for one completion. Chat.HC stays open for multiple prompts.

The demo was trained locally with training/train.py on 17 original prompt/answer pairs using 240 Adam updates. tests/chat-demo.py checks those same 17 completions. This is a regression test for memorization. There is no held-out accuracy claim. In the in-app browser the CPU path answered Hello and What is HolyC? and returned to the input prompt. The new checkpoint has yet to be tested on a physical GPU.

## Pretrained models

HolyC drives model selection, prompts, generation controls and display. The local [worker](ai/llama-worker.js) runs [wllama 4.1.0](https://github.com/ngxson/wllama) and llama.cpp with WebGPU offload and single-thread Wasm for CPU work. The JavaScript and Wasm files come from the npm distribution of @wllama/wllama. MIT notices are under ai/llama. This path provides inference only. Training and WebGPU remain available for TempleGPT.

* Choice 3 uses [SmolLM2-135M-Instruct](https://huggingface.co/HuggingFaceTB/SmolLM2-135M-Instruct) in [bartowski's Q4_0 GGUF](https://huggingface.co/bartowski/SmolLM2-135M-Instruct-GGUF/blob/09816acd5d99df7be770d85ea30822623dab342c/SmolLM2-135M-Instruct-Q4_0.gguf). The file contains 134,515,008 parameters in mixed precision. Run `python3 training/smol-metadata.py` to extract smol.meta from smol.gguf. This derived header supplies the tokenizer and architecture for matching Safetensors imports. See ai/models/apache.LICENSE.
* Choice 9 attaches [the locally trained HolyC adapter](training/temple/README.md) to the unchanged choice 8 base. The dedicated role, sampling settings, and weights apply only to choice 9.
* Choice 4 uses [Karpathy's stories260K](https://huggingface.co/karpathy/tinyllamas/tree/0bd21da7698eaf29a0d7de3992de8a46ef624add/stories260K). Run `python3 training/package-tiny.py DIRECTORY` with NumPy and the two original files stories260K.bin and tok512.bin. The script verifies both hashes and converts the 260,032 weights and tokenizer. See ai/models/karpathy.LICENSE.

For choice 5, drop one trusted file into the live desktop before selecting the menu entry. The browser holds the file outside the guest disk. A rejected import leaves the previous model active. Switching temporarily needs memory for both models.

* [GGUF validation](ai/formats.js) accepts single-file v3 Llama models with 32-byte alignment, a header and tensor directory within 16 MiB and supported GGML types. Chat requires embedded chat template metadata. Other files use raw completion. A 1 GiB file ceiling is an input limit. Actual memory use is larger and some models under the ceiling can still exceed adapter or browser limits.
* Safetensors requires the exact tied-weight tensor names, shapes, tokenizer and configuration of the two bundled models. Conversion accepts F32, BF16 and F16, reverses the HF rotary layout and constructs an in-memory GGUF. Tested with the bundled F32 file and the [original BF16 SmolLM2 checkpoint](https://huggingface.co/HuggingFaceTB/SmolLM2-135M-Instruct/blob/12fd25f77366fa6b3b4b768ec3050bf629380bac/model.safetensors). Equal shapes alone cannot establish tokenizer compatibility.
* Context is capped at 1,024 tokens for chat and 512 for the bundled story model. Chat estimates the space for previous turns and drops old pairs as needed. Reload the model to clear history. Output is limited to 2,047 bytes of guest-safe text. Throughput uses nonempty streamed chunks as a token estimate.

With the launcher running and Playwright installed, use `CHROME=/usr/bin/google-chrome node tests/tiny-browser.cjs`. The test drives the HolyC console, checks Hello for repetition, cancels a generation, follows up, changes to story completion, rejects a malformed file and imports a local GGUF. Set SAFE to the path of the original BF16 file to exercise that import too. This checks operation, not factual accuracy.


### Local models and WebGPU measurements

The optional [download script](fetch-models) pins revisions and checks SHA-256 for [TinyLlama Chat Q3_K_S](https://huggingface.co/TheBloke/TinyLlama-1.1B-Chat-v1.0-GGUF/tree/52e7645ba7c309695bec7ac98f4f005b139cf465) and [SmolLM2 Instruct Q4_0](https://huggingface.co/bartowski/SmolLM2-1.7B-Instruct-GGUF/tree/1f03464768bfcc0319fc50da8ff5fb20b6417ba2). The weights stay outside Git. On GitHub Pages, [the loader](ai/large-models.js) fetches the selected base directly from Hugging Face, verifies SHA-256, and tries to store it in Cache Storage. Browsers can decline storage or evict cached files. The desktop shares its most recent download across model switches. On local servers, use `./fetch-models` to populate `local-models/`. You can also drop the exact GGUF onto the desktop before selecting 7, 8 or 9. Choice 5 loads generic supported files without the trained adapter.

The worker requests all layers and reports WebGPU only when llama.cpp logs a positive WebGPU model buffer allocation. The offload count alone can be misleading without an adapter. Some operations may still run on CPU. A rejected GPU load retries once in a fresh CPU worker. A failed replacement keeps the previous model. To force CPU from a fresh prompt, enter `AIRequest(11,0,0,1,8);` and wait for `AIRequest(1);` to return 5 before opening Chat. A device loss during generation may require reloading the model.

Chrome 159 on Linux with Vulkan reported an AMD RDNA 4 adapter, fallback false. Each row is one headed worker run with the prompt “Hello” and a 12-token cap. The time to first output excludes model loading. The GPU memory column covers only model buffers. The 1.7B model also allocated 192 MiB of GPU KV cache and 17.72 MiB of GPU compute buffers.

| Model | File bytes | GPU weights | Load | First output | Generation |
|---|---:|---:|---:|---:|---:|
| SmolLM2 135M | 91,893,088 | 85.93 MiB | 1,196 ms | 122 ms | 294 ms |
| TinyLlama 1.1B | 500,315,520 | 475.51 MiB | 2,743 ms | 164 ms | 322 ms |
| SmolLM2 1.7B | 993,874,912 | 946.13 MiB | 4,099 ms | 219 ms | 430 ms |

All three also generated on forced CPU. In the [HolyC console test](evidence/SmolLM2-1.7B-WebGPU.png), choice 8 returned nine streamed chunks in 314 ms. These short samples test operation. TinyLlama gave an unrelated response to the greeting.

With Playwright available and the server on port 8197, reproduce with

```sh
export CHROME=/usr/bin/google-chrome
VULKAN=1 HEADED=1 REQUIRE_GPU=1 node tests/pretrained.cjs ai/models/smol.gguf local-models/*.gguf
CPU=1 node tests/pretrained.cjs ai/models/smol.gguf local-models/*.gguf
VULKAN=1 REQUIRE_GPU=1 LARGE=1 node tests/tiny-browser.cjs
node tests/pretrained-retry.mjs
PRETRAINED=1 node tests/gpu-upgrade.cjs
```
