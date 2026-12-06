// Batch mono samples so voice activity can keep the onset of a new utterance.
class VoiceInput extends AudioWorkletProcessor {
  buffer = new Float32Array(1024);
  used = 0;
  process(inputs) {
    for (const sample of inputs[0]?.[0] ?? []) {
      this.buffer[this.used++] = sample;
      if (this.used === this.buffer.length) {
        this.port.postMessage(this.buffer, [this.buffer.buffer]);
        this.buffer = new Float32Array(1024);
        this.used = 0;
      }
    }
    return true;
  }
}
registerProcessor('mind-input', VoiceInput);
