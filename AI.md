# TempleOS AI architecture

The [web chat](chat/index.html) and [desktop chat](source/Chat.HC) share [one inference worker](chat/engine.js). Each active worker hosts a local instance of the TempleOS Wasm port. The desktop uses its own visible guest in addition to that worker. The two instances have separate linear memories and RedSea disks.

## Follow one prompt

1. [guest.js](chat/guest.js) instantiates the SIMD or scalar TempleOS module, reserves an arena and mounts [the disk](chat/os/volume.dat). [weights.js](chat/weights.js) converts known tensor blocks and checks the resulting data against the model catalog. The browser handles file formats and storage.
2. Startup sends a fixed include command to the TempleOS shell. The guest compiler reads [TempleChat.HC](native/TempleChat.HC) and [Small.HC](native/Small.HC) from RedSea and generates Wasm. [vector.h](native/vector.h) adds compiler instructions for memory access and vector arithmetic. The inference build removes the desktop AIRequest service and its export. It has no host operation that accepts a prompt and returns an answer.
3. The UI supplies length-prefixed UTF-8 messages and control words through the chat mailbox. Prompt bytes never go into the compiler command. HolyC builds the model template, encodes the text, manages the attention cache, computes the transformer, selects tokens and returns decoded text. It can ask the [GPU driver](GPU.md) to execute the final projection. CPU-only mode skips this step.
4. The browser polls for output and renders it as text. The desktop [device adapter](ai/device.js) maps op 13 onto that same worker. It limits the display to 2,047 plain ASCII bytes and neutralizes DolDoc commands. The optional [trainer](ai/trainer.js) only handles training, checkpoints and snapshots. It rejects generation requests.

SmolLM2 and Qwen have a 1,024-token context in this port. The transport sends at most 31 messages within 32 KiB and removes complete older pairs first. When a model would stop before its first visible answer in a conversation, HolyC can retry using just the latest question. The transcript stays intact. TinyLlama, TinyStories and the character models receive one prompt at a time. The small models have separate context lengths of 512 for TinyStories and 256 for TempleGPT.

## Desktop mailbox v1

HolyC compiles `AIRequest(op,ptr,len,arg,opt,seed)` as a call to h.svc with selector 0x414901. Omitted arguments are zero. Include `#include "::/AI.HC"` in the same source unit as calls to its wrappers. See Train.HC for the asynchronous control flow. The desktop attaches the device on mount and polls when drawing, including guest timer wakes. No new Wasm imports are required. The device is absent in standalone compiler instances.

The Wasm export aiMailbox() returns a byte offset into that instance's linear memory. Twelve little-endian signed 32-bit words precede a 6 MiB staging area. In order these are state, opcode, byte count, arg, opt, seed, backend, parameter count, step or tokens, loss times 10,000, elapsed milliseconds and error. The guest passes I64 addresses and lengths to the service. The kernel checks the full range with available() before copying. Requests copy inputs synchronously. The browser copies again into worker-owned memory, receives snapshots and never dereferences a guest pointer. The application owns and frees its original buffers. Read output before starting another operation. One slot is shared across tasks on a desktop.

| Op | Meaning |
|---|---|
| 0 | Protocol version, 0 absent, 1 attached |
| 1–8 | State, backend (0 none, 1 CPU, 2 WebGPU), parameter count, progress, scaled loss, elapsed ms, error, payload bytes |
| 9 | Copy current payload into writable ptr of capacity len. Returns copied length. No terminator is appended. |
| 10 | Request cancellation. Training and generation stop cooperatively. Other active operations can discard the worker. |
| 11 | Create a fresh model, arg 1 forces CPU. opt 0 or 1 selects 1M, opt 2 selects 10M. Options 3–5 and 7–11 select the supported weight profiles. Option 6 loads the 1M demo. Replaces any unsaved model. |
| 12 | Train on ptr,len text. arg epochs 1–32, opt learning rate in millionths 1–10000, seed slot batch size 1–4. Provide at least 256 × batch + 1 characters. |
| 13 | Generate from ptr,len prompt. arg 1–256 tokens, opt low 16 bits set temperature in hundredths. High bits are reserved for compatibility. Temperature zero selects greedy decoding. TempleGPT always uses greedy decoding. Read cumulative text with op 9. |
| 14 | Export a self-contained 1M file or a 10M reference to staging. Wait for state 5 before AISaveModel writes them through FileWrite. |
| 15 | Load a checkpoint into an initialized model. AILoadModel uses FileRead and submits a copy. |
| 16 | Destroy the model and worker. |
| 17 | Return the last submitted opcode. AISaveModel requires a completed export. |
| 18 | Active profile word after staging. 0 none, 1 TempleGPT 1M, 2 TempleGPT 10M, otherwise the selected model number. The demo reports 1 and a dropped file reports its matched profile. |

The desktop request accepts up to 65,536 input bytes. Generation also checks the smaller chat mailbox and per-model context limits. States are 0 absent, 1 idle, 2 queued, 3 running, 4 stopping, 5 complete, 6 cancelled and -1 failed. Error 8 means no drop, 9 means model load failed and 10 means a generation or context error. A failed pretrained replacement retains the previous model. A timeout discards the current worker.

## TempleGPT-1M

The pinned GenAI_NanoGPT_v1 decoder uses rotary positions, a 256-character window, four heads, five blocks, width 128, GELU feedforward width 512 and tied embeddings. The tokenizer initializes printable ASCII in ascending order followed by newline and tab, with backend special and reserved slots. There are 128 vocabulary slots. The measured model variable sizes sum to **1,000,832**.

    128 × 128 token embedding
    + 5 × (4 × 128² attention + 2 × 128 × 512 feedforward + 2 × 128 RMS scales)
    + 128 final RMS scales

The library estimate of 999,424 omits RMS scales. v1 files encode this fixed layout and tokenizer by version. Four little-endian uint32 words (0x49504154, 1, parameter count, cumulative step) precede float32 weights in the pinned model's variable order and a 32-byte SHA-256 digest of header and weights. Total 4,003,376 bytes. Length, header, digest and finite weights are checked before assignment. No executable content or remote model loaders are used. The digest detects corruption. Optimizer moments and sampling state are not saved. A new training job initializes a new optimizer.

## TempleGPT-10M and checkpoint v2

The training profiles remain available to existing HolyC programs outside the desktop model picker. The second uses width 256, 13 layers, eight heads, 1024 feedforward units and the same tokenizer, 256-token context and tied embeddings. The same parameter calculation gives 10,263,296. The loader requires a matching active profile. Errors leave an existing model intact when validation fails.

For this profile, [checkpoints.js](ai/checkpoints.js) writes one float32 tensor per IndexedDB transaction to the local TempleGPT-checkpoints database. A tensor key uses the SHA-256 digest of its bytes, so repeated identical saves reuse blocks. After all writes complete, a manifest records the ordered tensor digests. The guest file has eight little-endian uint32 fields (magic, version 2, parameters, step, layer count, width, heads, context), the 32-byte manifest digest and a SHA-256 checksum over the preceding 64 bytes. The model family, feedforward multiplier, tokenizer and tensor order are fixed by version.

Load verifies the reference, manifest, shapes by element count, finite values and every tensor digest before assignment. A second pass reads and verifies each tensor for assignment. A failure during assignment terminates the worker. Interrupted writes can leave unreferenced blocks. No garbage collection or standalone export for v2 is implemented. Models on the same origin share storage. A reference and local site data are both required to restore weights.

Run `CHROME=/usr/bin/google-chrome node tests/ai-checkpoints.cjs` against the local server for isolated round-trip, deduplication, corruption, missing block and wrong-profile tests. Add `LARGE=1` to the browser keyboard test to exercise Models.HC and the 10M profile.

## Dependencies and provenance

The original ISO is unchanged. The sample is original demonstration text. The browser modules in ai/vendor are from the [@genai-fi/nanogpt 1.7.4 distribution](https://www.npmjs.com/package/@genai-fi/nanogpt/v/1.7.4) with its [MIT license](ai/vendor/LICENSE). One console log of training tokens was removed. The local CPU MatMul16 kernel now applies the requested GELU activation for v1. The published CPU implementation returned a plain matrix product. This correction changes CPU outputs for existing weights. Its generated TensorFlow.js backend and GPU device exports are version-specific. Recheck these imports, tensor order, training callbacks, licenses and offline asset lists before upgrading. The worker only uses local inputs. For comparison see [GenAI NanoGPT](https://github.com/knicos/genai-nanogpt), [nanoGPT](https://github.com/karpathy/nanoGPT) and [WebGPT](https://github.com/0hq/WebGPT).


## Weights and adapters

- The bundled [SmolLM2 135M](https://huggingface.co/HuggingFaceTB/SmolLM2-135M-Instruct) uses [bartowski’s Q4_0 GGUF](https://huggingface.co/bartowski/SmolLM2-135M-Instruct-GGUF/blob/09816acd5d99df7be770d85ea30822623dab342c/SmolLM2-135M-Instruct-Q4_0.gguf). See [Apache license](ai/models/apache.LICENSE).
- [TinyStories 260K](https://huggingface.co/karpathy/tinyllamas/tree/0bd21da7698eaf29a0d7de3992de8a46ef624add/stories260K) uses the tensors and tokenizer prepared by [package-tiny.py](training/package-tiny.py). See [license](ai/models/karpathy.LICENSE).
- [fetch-models](fetch-models) lists exact revisions and SHA-256 sums for the optional SmolLM2, Qwen and TinyLlama files. [pack.py](native/pack.py) and [legacy.py](native/legacy.py) derive dictionaries, tensor maps and integrity records. The browser only accepts supported layouts. The Q3_K conversion uses the [GGML block format](https://github.com/ggml-org/llama.cpp/blob/master/ggml/src/ggml-quants.c). Repacking some tensors to signed 8-bit blocks can change rounding.
- The [expert adapter](training/temple/README.md) uses the same 1.7B file as choice 8 and is kept outside the model picker. The loader copies verified float16 data as float32. HolyC applies both rank-eight matrix products at four projections per layer.

These integrity checks catch wrong or damaged files. The browser, delivered code and runtime still need to be trusted. A saved web chat is plain text. Training quality and factual correctness are separate from runtime tests.
