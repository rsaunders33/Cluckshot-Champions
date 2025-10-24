
class AudioService {
  private audioContext: AudioContext | null = null;

  public init() {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  private playSound(type: 'sine' | 'square' | 'sawtooth' | 'triangle' | 'noise', freq: number, duration: number, startVolume: number = 1, endVolume: number = 0.01) {
    if (!this.audioContext) return;
    const now = this.audioContext.currentTime;

    const gainNode = this.audioContext.createGain();
    gainNode.connect(this.audioContext.destination);
    gainNode.gain.setValueAtTime(startVolume, now);
    gainNode.gain.exponentialRampToValueAtTime(endVolume, now + duration);

    if (type === 'noise') {
      const bufferSize = this.audioContext.sampleRate * duration;
      const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
      const output = buffer.getChannelData(0);

      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const noise = this.audioContext.createBufferSource();
      noise.buffer = buffer;
      noise.connect(gainNode);
      noise.start(now);
      noise.stop(now + duration);
    } else {
      const oscillator = this.audioContext.createOscillator();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(freq, now);
      oscillator.connect(gainNode);
      oscillator.start(now);
      oscillator.stop(now + duration);
    }
  }

  public playLaunchSound() {
    this.playSound('sine', 100, 0.3, 0.5);
    this.playSound('sawtooth', 50, 0.3, 0.3);
  }

  public playSplatSound() {
    this.playSound('noise', 0, 0.5, 0.8);
  }

  public playSizzleSound() {
    this.playSound('noise', 0, 1.5, 0.2, 0.01);
  }
}

export const audioService = new AudioService();
