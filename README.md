# TempleOS AI

[Open web chat](https://neonprecinct.github.io/TempleOS-AI-/chat/index.html) · [Launch TempleOS](https://neonprecinct.github.io/TempleOS-AI-/) · [Read the HolyC inference code](native/TempleChat.HC)

Ask a question in TempleChat or type it at the TempleOS desktop. Both use the same inference program. The browser boots the [TempleOS V5.03 Wasm port](https://github.com/neonprecinct/TemplsOSWASM/tree/e5f3a8f4dfc5dccd4adcc6464ac804873f31ec13), mounts a RedSea volume and starts the TempleOS compiler. HolyC turns your text into tokens, runs the transformer, chooses each next token and decodes the reply.

## Try it

**Web chat** starts with SmolLM2 135M. Try “What is the capital of France?” and a follow-up. Switch models with the button above the conversation. Open **Runtime details → View RedSea source** to inspect the HolyC and shader read from the running guest. Choose **CPU only** there to keep all matrix operations on the TempleOS CPU.

**Desktop chat** boots a fresh Live CD and opens the HolyC prompt for chat. Enter a question at `You>`. Press `q` during generation to stop, use `/set` for generation settings or `/quit` to return to the shell. To change models, choose **Models → Open model menu** on the launcher or run the following line inside TempleOS.

```c
#include "::/Models.HC";
```

Choose a number, confirm replacement if asked and enter **0** for automatic acceleration or **1** for CPU. After loading, start chat with this command.

```c
#include "::/Chat.HC";
```

| Desktop number | Model | Weight source | Web chat |
| --- | --- | --- | --- |
| 3 | SmolLM2 135M Instruct | Bundled, 92 MB | Yes |
| 10 | SmolLM2 360M Instruct | 386 MB | Yes |
| 11 | Qwen2.5 Coder 0.5B Instruct | 531 MB | Yes |
| 8 | SmolLM2 1.7B Instruct | 994 MB | Yes |
| 9 | [TempleOS and HolyC expert](training/temple/README.md) | Same 1.7B file plus bundled adapter | Desktop only |
| 7 | TinyLlama 1.1B Chat | 500 MB | Desktop only |
| 4 | TinyStories 260K completion | Bundled | Desktop only |
| 1, 2, 6 | TempleGPT 1M, 10M and trained 1M demo | Local training or bundled checkpoint | Desktop only |

Choice 5 takes a supported GGUF or the TinyStories Safetensors file dropped onto the desktop. TempleChat also has **Open local GGUF**. Files must match the supported layouts and checksums. A matching filename alone is insufficient.

## Where computation and data live

- Web chat runs one headless TempleOS guest. Desktop chat keeps the visible desktop running and starts a second TempleOS guest for inference. No model server or API key is needed.
- JavaScript handles the UI, downloads, tensor format conversion, scheduling and browser device calls. HolyC controls generation. The [WebGPU driver](GPU.md) can offload the final vocabulary projection to a WGSL kernel after a comparison with the CPU. Other transformer layers stay on the CPU. A failed GPU check leaves CPU inference available.
- On GitHub Pages, selecting a larger model downloads revision-pinned weights from Hugging Face. The browser may cache verified weights. Generation works offline after loading. Model downloads expose ordinary request metadata to the file host. Prompts are processed locally.
- Saved web conversations are plain text in browser storage. Disable history in Settings for a temporary chat. Desktop disks have their own save controls. This project provides no encrypted chat storage or protection from other software with access to the browser.
- Memory use exceeds download size. The largest profiles reserve a 2 GiB arena plus the OS, input files and temporary buffers. Switching desktop models can briefly hold both guests. Use 135M if the browser runs out of memory. Small models can produce incorrect answers and code. Review output before using it.

## Run locally

Run `./start` with Python 3 and open the printed address, normally [127.0.0.1:8197](http://127.0.0.1:8197/). The prebuilt guests and default weights are included. For larger models, use `./fetch-models` to download approximately 2.4 GB of pinned files into the ignored `local-models/` folder or open a matching file directly. The local server uses local files.

For a saved offline startup, open a desktop, press **Shift+F2**, expand **Offline startup** and save. Open the offline copy from that panel. Save it again after upgrading. This copies the application and bundled weights. Optional weights require a cached copy or a local file.

## Train TempleGPT

On a fresh desktop run `#include "::/Train.HC";`. Press Enter four times for the sample corpus and defaults. Save as `Demo.AI`, then start Chat.HC. To reload, select the same TempleGPT size first, open Chat.HC and use `/load`. A few training steps demonstrate the pipeline and will usually produce repetitive output. For the bundled example choose model 6 and type `Hello` or `What is HolyC?`.

The optional training worker uses the existing browser training library. Its output for inference is a snapshot of float32 parameters. The [small-model HolyC routines](native/Small.HC) produce the reply. A 1M checkpoint is self-contained. A 10M checkpoint is a reference to tensors in IndexedDB and needs the original browser storage. Use **Session → Sync & end session** to save changes to the desktop disk.

## Build and verify

See [architecture and model sources](AI.md), [build and test instructions](TESTS.md), the [desktop guide](GUIDE.md) and [upstream notes](UPSTREAM.md). The original ISO is unchanged.
