declare global {
  interface Window {
    YT?: typeof YT;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const SCRIPT_URL = "https://www.youtube.com/iframe_api";
let loadPromise: Promise<typeof YT> | null = null;

export function loadYouTubeAPI(): Promise<typeof YT> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("YouTube API can only load in browser"));
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (loadPromise) return loadPromise;

  loadPromise = new Promise((resolve, reject) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (prev) prev();
      if (window.YT) resolve(window.YT);
      else reject(new Error("YT object not set after API ready"));
    };
    const script = document.createElement("script");
    script.src = SCRIPT_URL;
    script.async = true;
    script.onerror = () => reject(new Error("Failed to load YouTube IFrame API"));
    document.head.appendChild(script);
  });

  return loadPromise;
}

const DEFAULT_PLAYER_VARS = {
  controls: 0,
  modestbranding: 1,
  rel: 0,
  fs: 0,
  iv_load_policy: 3,
  playsinline: 1,
};

export function createPlayer(
  YT: typeof window.YT,
  options: { videoId: string; containerId?: string; containerElement?: HTMLElement | null }
): Promise<YT.Player> {
  return new Promise((resolve, reject) => {
    const target = options.containerElement ?? (options.containerId ? document.getElementById(options.containerId) : null);
    if (!target) {
      reject(new Error("Player container not found"));
      return;
    }
    new YT.Player(target, {
      height: "180",
      width: "320",
      videoId: options.videoId,
      playerVars: DEFAULT_PLAYER_VARS,
      events: {
        onReady: (event: YT.PlayerEvent) => resolve(event.target),
        onError: (event: YT.OnErrorEvent) => {
          reject(new Error(`YouTube error: ${event.data}`));
        },
      },
    });
  });
}
