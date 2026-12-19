# TempleOS and HolyC expert

Choose **9** in Models.HC and launch Chat.HC. Choice 8 remains available for comparison. Both use the same SmolLM2-1.7B-Instruct Q4_0 file. The GitHub Pages demo downloads it from Hugging Face when needed. Only choice 9 adds [the adapter](../../ai/models/holyc-lora.gguf) and [the expert role](role.txt). The original TempleOS ISO is unchanged. The adapter depends on the specific base file.

## What went into the model

The training scripts use the original V5.03 TempleOS.ISO in this checkout. [extract.py](../../source/extract.py) verifies its SHA-256 and expands the RedSea filesystem. [make_data.py](make_data.py) reads the Doc folder, strips DolDoc markup and selects short passages. The project also includes [written dialogue](dialogue.txt) for commands, explanations, identity, music, games and conversation. These are authored examples, separate from the original recordings.

[The public transcription project](https://github.com/ParkerrDev/TerryADavis-archive-transcriber/tree/cf4b3f4f5ee66e675e60f10ff960e1e2c46715ec) uses Whisper on [archived livestreams](https://archive.org/details/TerryADavis_TempleOS_Archive). The [manifest](streams.json) pins transcript paths and Git blob IDs. The builder uses selected segment ranges and [excerpt offsets](excerpts.tsv). The short IDs are the first four characters of each blob ID. The 28 source recordings total 122.3 hours. Only selected text is used. The transcripts include recognition errors and sometimes background voices. Attribution and original filenames are kept outside the model input. The training role, questions and answers are checked for the creator's name. The model is instructed to identify as an AI, and its replies are generated text, not quotations.

The revised dataset has 341 distinct examples. Training used 162 excerpts from 23 streams (6,046 words), 51 manual passages and 102 written dialogues. Validation used 26 held-out examples. The split is by example so similar subjects and the same recordings may appear in both groups. Loss measures next-token prediction on answer text. It does not measure factual accuracy or identity compliance. The training mix repeats the shortest curated excerpts twice and written dialogue four times, with 685 weighted examples per epoch.

## Training

[tune.py](tune.py) dequantizes the exact base to BF16 on the GPU and freezes the weights. Rank 8 LoRA updates query, value, attention output and feed-forward down projections across all 24 blocks. This trains 4,325,376 parameters and exports 192 FP16 tensors in a separate GGUF. Adapter scale is 1. The first run used 301 examples. After testing its responses, a revised run started from the original base with 40 extra dialogue examples, more weight on direct answers and a lower learning rate.

On this Linux system the run used Python 3.12, PyTorch 2.10.0+rocm7.1, gguf 0.19.0, NumPy 2.5.5 and tokenizers 0.22.2. From the repository root, with those packages available, the following commands reproduce the workflow. Use a work folder outside the served project. The scripts verify the tokenizer and base checksums before loading them. The checkpoint files stay separate until selected. GPU kernels can vary across runs.

```sh
work=$(mktemp -d)
./fetch-models
curl -fLsS https://huggingface.co/HuggingFaceTB/SmolLM2-1.7B-Instruct/resolve/main/tokenizer.json -o "$work/tokenizer.json"
python training/temple/download.py "$work/streams"
python training/temple/make_data.py "$work"
python -u training/temple/tune.py "$work"
```

With the project server running, [monitor progress](index.html). It reports the last ten batches' moving average, peak allocated GPU memory, validation loss and approximate time remaining. Use the server port printed by ./start. A run writes status.json and keeps earlier artifacts in the work folder. To compare checkpoints and test the deployed version in Chrome with Playwright installed, run

```sh
export VULKAN=1 CHROME=/usr/bin/google-chrome REQUIRE_GPU=1
node tests/holyc-expert.cjs base "$work"/epoch*.gguf
node tests/holyc-expert.cjs
EXPERT=1 node tests/tiny-browser.cjs
```

## Installed checkpoint and limits

The revised training run completed 345 optimizer steps on an RX 9060 XT, using up to 6.69 GiB of allocated GPU memory. [Recorded validation loss](results.json) went from 3.141 before training to 2.461, 2.430 and 2.503 after each epoch. The installed adapter is epoch 2, step 230, with SHA-256 `1360ba26d3941bdddf3d02039688e50fa2f6acf6c176fc6e8f4e77acec0303f1`. The [Chrome console test](../../evidence/HolyC-Expert.png) used WebGPU, the original base and the selected adapter.

In the comparison without extra hints, the second checkpoint gave the right file listing and Hello World syntax but misstated the display mode. The [worker](../../ai/llama-worker.js) now includes up to two short topic-specific notes from the manual in the system message. The installed version gave 640×480, 16 colors in a separate Chrome check. These development prompts were used to refine the system. They are not an independent benchmark. The model can still invent commands or give misleading explanations. Check commands before executing them, especially anything affecting disks or saved work.

Model 9 has a more conversational style. For the same melody prompt, the original model gave an extended explanation of music theory and the adapter suggested trying a short pattern, changing it and listening again. The transcripts are a sample of the recordings. No voice synthesis or identity guarantee is provided.
