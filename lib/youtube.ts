declare global {
  interface Window {
    YT?: typeof YT;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const SCRIPT_URL = "https://www.youtube.com/iframe_api";
let loadPromise: Promise<typeof YT> | null = null;

/**
 * Load the YouTube IFrame API once. Returns a promise that resolves when YT is ready.
 */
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
      if (window.YT) {
        resolve(window.YT);
      } else {
        reject(new Error("YT object not set after API ready"));
      }
    };
    const script = document.createElement("script");
    script.src = SCRIPT_URL;
    script.async = true;
    script.onerror = () => reject(new Error("Failed to load YouTube IFrame API"));
    document.head.appendChild(script);
  });

  return loadPromise;
}

export type PlayerVars = {
  controls?: number;
  modestbranding?: number;
  rel?: number;
  fs?: number;
  iv_load_policy?: number;
  playsinline?: number;
};

const DEFAULT_PLAYER_VARS: PlayerVars = {
  controls: 0,
  modestbranding: 1,
  rel: 0,
  fs: 0,
  iv_load_policy: 3,
  playsinline: 1,
};

export type CreatePlayerOptions = {
  videoId: string;
  containerId: string;
  playerVars?: PlayerVars;
};

/**
 * Create a YT.Player instance in the given container. Container should be hidden (e.g. 1px, offscreen).
 */
export function createPlayer(
  YT: typeof window.YT,
  options: CreatePlayerOptions
): Promise<YT.Player> {
  return new Promise((resolve) => {
    new YT.Player(options.containerId, {
      height: "1",
      width: "1",
      videoId: options.videoId,
      playerVars: { ...DEFAULT_PLAYER_VARS, ...options.playerVars },
      events: {
        onReady: (event: YT.PlayerEvent) => resolve(event.target),
      },
    });
  });
}
