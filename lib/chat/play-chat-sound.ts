const CHAT_SOUND_VOLUME = 0.3;

const CHAT_SOUND_URLS = {
  send: "/sounds/pop.mp3",
  receive: "/sounds/notification.mp3",
} as const;

type ChatSound = keyof typeof CHAT_SOUND_URLS;

const audioBySound = new Map<ChatSound, HTMLAudioElement>();

function getAudio(sound: ChatSound): HTMLAudioElement | null {
  if (typeof window === "undefined") {
    return null;
  }

  let audio = audioBySound.get(sound);
  if (!audio) {
    audio = new Audio(CHAT_SOUND_URLS[sound]);
    audio.volume = CHAT_SOUND_VOLUME;
    audio.preload = "auto";
    audioBySound.set(sound, audio);
  }

  return audio;
}

export function playChatSound(sound: ChatSound): void {
  const audio = getAudio(sound);
  if (!audio) {
    return;
  }

  audio.currentTime = 0;
  void audio.play().catch(() => {
    // Browsers may block playback without a recent user gesture.
  });
}
