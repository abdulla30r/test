let currentAudio: HTMLAudioElement | null = null;
let currentKey: string | null = null;
const listeners = new Set<(key: string | null) => void>();

function notify() {
  listeners.forEach((l) => l(currentKey));
}

export function subscribePlaying(listener: (key: string | null) => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function playingKey(): string | null {
  return currentKey;
}

export function toggleAudio(key: string, url: string) {
  if (currentKey === key && currentAudio) {
    currentAudio.pause();
    currentAudio = null;
    currentKey = null;
    notify();
    return;
  }
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  const audio = new Audio(url);
  audio.addEventListener('ended', () => {
    if (currentKey === key) {
      currentAudio = null;
      currentKey = null;
      notify();
    }
  });
  audio.addEventListener('error', () => {
    if (currentKey === key) {
      currentAudio = null;
      currentKey = null;
      notify();
    }
  });
  audio.play().catch(() => {
    currentAudio = null;
    currentKey = null;
    notify();
  });
  currentAudio = audio;
  currentKey = key;
  notify();
}
