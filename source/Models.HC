#include "::/AI.HC"
U0 Models()
{
  I64 size,cpu=0;
  if (!AIInit() || AIBusy()) {
    "Device unavailable or busy.\n";
    return;
  }
  "HolyC inference\n";
  "1  New TempleGPT 1M\n";
  "2  New TempleGPT 10M\n";
  "3  SmolLM2 135M Q4 chat\n";
  "4  TinyStories 260K completion\n";
  "5  Dropped supported weights\n";
  "6  TempleGPT 1M demo\n";
  "7  TinyLlama 1.1B Q3\n";
  "8  SmolLM2 1.7B Q4\n";
  "9  TempleOS and HolyC expert (1.7B)\n";
  "10 SmolLM2 360M\n";
  "11 Qwen2.5 Coder 0.5B\n";
  size=GetI64("Model [3]: ",3,1,11);
  if (AIParams()) {
    if (!GetI64("Replace active model? 1=yes: ",0,0,1)) return;
  }
  cpu=GetI64("Backend 0=auto 1=CPU: ",0,0,1);
  "Loading...\n";
  AICreateModel(cpu,size);
  AIWait();
  if (AIGetStatus()==5) {
    "%d parameters in %d ms\n",AIParams(),AIMillis();
    if (AIGetCapabilities()==2) "WebGPU\n";
    else "CPU\n";
    "Run Chat.HC\n";
  } else "AI error %d\n",AIGetError();
}
Models;
