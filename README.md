# TempleOS AI

Chat with a pretrained model or train a small character transformer from HolyC. This independent project starts from [TemplsOSWASM build 141](https://github.com/neonprecinct/TemplsOSWASM/tree/e5f3a8f4dfc5dccd4adcc6464ac804873f31ec13). The browser supplies local compute through a worker. The keyboard, prompts, scrolling output and model selection run inside TempleOS.

## Run in your browser

[Launch TempleOS AI on GitHub Pages](https://neonprecinct.github.io/TempleOS-AI-/). Choose **Start chat** to boot a fresh Live CD straight into the bundled 92 MB model. At `You>`, type a question and press Enter. Use `/quit` to return to the HolyC prompt.

For the TempleOS and HolyC expert, choose **Models → Open model menu**, enter **9** and wait for the download. Then type `#include "::/Chat.HC";`. Both shortcuts start fresh and leave saved sessions alone. Use **Launch TempleOS** for a saved disk, the desktop or the guided tour.

On GitHub Pages, choices **8** and **9** share a 994 MB SmolLM2 download. Choice **7** downloads 500 MB of TinyLlama weights. The browser contacts Hugging Face only when you select a large model without a matching local copy. It verifies the file and tries to cache it. Inference and chat history stay in the browser. If downloading fails, drop the matching GGUF from [the pinned files](AI.md#local-models-and-webgpu-measurements) onto the running desktop and choose the same menu number again. Use a desktop browser with enough free memory for the model and its working buffers.

## Run locally

Run `./start` here with Python 3. Open the printed loopback URL, normally http://127.0.0.1:8197/, in a recent Chromium browser. Choose **Launch TempleOS**. The prebuilt Wasm, disk and neural library are included. No package installation, account or AI service is needed. Use a fresh session. This release changes the base disk, so disk deltas from build 141 and the first 1M build require their original runtime.

**To chat with the [TempleOS and HolyC expert](training/temple/README.md)**, start a fresh desktop, run `#include "::/Models.HC";`, choose **9**, then run `#include "::/Chat.HC";`. Ask “How do I list files?” or “Give me a little game idea.” The model uses the same local 994 MB file as choice 8 plus a trained adapter. Check generated code against the manual before running it.

**To run the original 994 MB model on Linux**, use `./start --gpu` to open Chrome with Vulkan in a separate persistent profile. Its browser saves are separate from your regular profile. Choose **Launch TempleOS**, enter `#include "::/Models.HC";`, choose **8**, then enter `#include "::/Chat.HC";`. Check for **WebGPU** above the prompt. If the two optional files are missing from `local-models/`, run `./fetch-models` once before starting. It verifies the downloads and needs about 1.5 GB of free space. Choices 7–9 are excluded from the offline startup cache.

**To chat immediately**, enter `#include "::/Chat.HC";` at the TempleOS prompt and type `Hello`. A fresh session loads SmolLM2-135M-Instruct locally. Chat reuses an active model. Press lowercase `q` during generation to stop. Use `/set` to adjust sampling and `/quit` to return to the shell.

**To switch models**, quit Chat, run `#include "::/Models.HC";`, select a number and enter **1** if prompted to replace the current model. Save any training first. Open Chat again after loading.

| Choice | Model | Use |
|---|---|---|
| 3 | SmolLM2-135M-Instruct, 92 MB quantized GGUF | Short conversations with recent history |
| 4 | TinyStories-260K, 1.05 MB Safetensors | Complete a story starting with “Once upon a time” |
| 7 | TinyLlama 1.1B Chat Q3_K_S, 500 MB | Optional chat model |
| 8 | SmolLM2 1.7B Instruct Q4_0, 994 MB | Original larger chat model |
| 9 | TempleOS and HolyC expert | SmolLM2 1.7B with a local 8.25 MiB LoRA adapter |
| 5 | Local model dropped onto the TempleOS screen | Compatible single-file Llama GGUF or one of the two supported Safetensors layouts |
| 1 or 2 | TempleGPT 1M or 10M | Train from random weights |
| 6 | TempleGPT 1M demo | Repeat [17 training examples](training/dialogue.txt) |

Pretrained models try WebGPU and fall back to CPU WebAssembly. [See the 1.7B model in TempleOS](evidence/SmolLM2-1.7B-WebGPU.png). They can produce incorrect answers and odd prose. Switching models clears chat history. Dropped weights stay local and must be dropped again in a new session. See [formats, limits and provenance](AI.md#pretrained-models) before importing.

![SmolLM2 in TempleOS](evidence/SmolLM2.png)

## Train from scratch in a separate fresh session

1. At the TempleOS prompt enter `AIRequest(0);`. A result of 1 means the device is present.
2. Enter `#include "::/Train.HC";`. Press Enter four times to use the sample, one epoch, a 0.001 learning rate and batch size 1. The loss column shows loss multiplied by 10,000. Type `Demo.AI` to save in the current directory. Use a new name to avoid replacing a file.
3. Enter `#include "::/Chat.HC";`. Type a short prompt. The model is already in memory. Use `/set` for token limit, temperature, top-k and seed. Press lowercase `q` during generation to stop. Use `/quit` to return to HolyC.
4. To test a fresh load, select a fresh 1M model through Models.HC, launch Chat again, type `/load` and enter `Demo.AI`. To train more, quit Chat and run Train on the loaded weights.
5. To keep files across visits, use the launcher's **Session → Sync & end session** and reopen the saved disk at the same address. The live worker does not persist. Save weights to a guest file first.

For CPU-only TempleGPT operation enter `AIRequest(11,0,0,1);` before opening an app. Wait until `AIRequest(1);` returns 5. The normal automatic mode tries WebGPU first. A WebGPU implementation can use software.

**What to expect** — The Train.HC sample exercises two updates on fresh weights. Output will usually be repetitive or meaningless. TempleGPT keeps a visible transcript and conditions on the current prompt only. Each desktop runs one model at a time.

![Native train, checkpoint, reload and generation test](evidence/TempleGPT-WebGPU.png)

## Try the HolyC WebGPU driver

Run `#include "::/GPUTest.HC";` for the CPU versus GPU matrix test. Run `#include "::/GPUChat.HC";` to generate with the active 1M weights under HolyC control. Without WebGPU the matrix check reports a GPU skip and runs a CPU check. GPUChat falls back to the model backend. The original Chat.HC remains available for CPU use, sampling controls and 10M models. See the [driver guide and test results](GPU.md).

## Try the 10M model

At the TempleOS prompt, run `#include "::/Models.HC";` and select **2** for TempleGPT-10M, then **0** for automatic backend selection. Wait for the parameter count. Train and chat as above. Model creation starts from scratch and replaces the current weights after confirmation.

| Model | Parameters | Float32 weights | Checkpoint |
|---|---:|---:|---|
| 1M (training default) | 1,000,832 | 4,003,328 bytes | Self-contained guest file |
| 10M | 10,263,296 | 41,053,184 bytes | 96-byte guest reference to local IndexedDB data |

**Keep the browser data for 10M.** A disk or session backup contains only the reference. Use the same browser profile, hostname and port when reopening, select 10M again, then use `/load` inside Chat. Clearing site data, private browsing teardown or browser eviction can remove the weights. Separate saves may consume another 41 MB each. Removing the guest file does not reclaim stored tensors.

[10M training](evidence/TempleGPT-10M-Train.png) · [Reload and generation](evidence/TempleGPT-10M.png)

## Demo tests

Run `OPENBLAS_NUM_THREADS=1 python3 tests/chat-demo.py` with NumPy to verify the checkpoint and all 17 memorized responses. Run `node tests/gpu-upgrade.cjs` to test saved disk compatibility. The optional `training/train.py` script rebuilds the demo from scratch with 240 CPU training updates and overwrites ai/demo.bin. Normal use requires no training step.

## Code and tests

- [Architecture, protocol, tests and limitations](AI.md)
- [Model selector](source/Models.HC), [HolyC library](source/AI.HC), [training](source/Train.HC), [chat](source/Chat.HC) and [sample](source/Sample.TXT)
- [Wasm device](source/ai.h), [browser adapter](ai/device.js) and [model worker](ai/worker.js)
- [Original port notes](UPSTREAM.md) and [launcher guide](GUIDE.md). Links to the original hosted demo run the original port without AI.

To reproduce the build, install Python 3, Node.js and Zig 0.13.0. Run `./rebuild` with Zig on PATH or set ZIG to its absolute executable path. The script reports its build folder, verifies the ISO, regenerates the disk and module and compares them to this checkout. After a source change, inspect the new artifacts there before replacing the runtime files.
