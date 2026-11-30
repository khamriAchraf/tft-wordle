import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

const MusicContext = createContext(null);
const MUSIC_MUTED_KEY = "musicMuted";

const tracks = {
  "10": "/music/set10_intro.mp3",
  "14": "/music/set14_intro.mp3",
  "15": "/music/set15_intro.mp3",
  "16": "/music/set16_intro.mp3",
  "19": "/music/set19_intro.mp3",
};

export function MusicProvider({ children }) {
  const audioElements = useRef(null);
  const [activeSet, setActiveSet] = useState(null);
  const [muted, setMuted] = useState(true);
  const [mutePreferenceLoaded, setMutePreferenceLoaded] = useState(false);
  const [playbackError, setPlaybackError] = useState("");

  useEffect(() => {
    const savedPreference = window.localStorage.getItem(MUSIC_MUTED_KEY);
    if (savedPreference !== null) {
      setMuted(savedPreference === "true");
    }
    setMutePreferenceLoaded(true);
  }, []);

  useEffect(() => {
    if (!mutePreferenceLoaded) return;
    window.localStorage.setItem(MUSIC_MUTED_KEY, muted ? "true" : "false");
  }, [muted, mutePreferenceLoaded]);

  const selectSet = useCallback(
    (setKey) => {
      if (!tracks[setKey]) {
        const error = new Error(`No intro track is configured for set ${setKey}.`);
        console.error(error);
        setPlaybackError(error.message);
        return;
      }

      setActiveSet(setKey);

      if (!audioElements.current) {
        const elements = Object.fromEntries(
          Object.entries(tracks).map(([key, source]) => {
            const audio = new Audio(source);
            audio.preload = "auto";
            audio.loop = false;
            audio.volume = 0.2;
            audio.muted = muted || key !== setKey;
            return [key, audio];
          })
        );
        audioElements.current = elements;

        Object.entries(elements).forEach(([key, audio]) => {
          audio.play().catch((error) => {
            console.error(`Unable to play the set ${key} intro track.`, error);
            setPlaybackError(
              `Unable to play the set ${key} intro track: ${error.message}`
            );
          });
        });
      } else {
        Object.entries(audioElements.current).forEach(([key, audio]) => {
          audio.muted = muted || key !== setKey;
        });
      }

      setPlaybackError("");
    },
    [muted]
  );

  useEffect(() => {
    if (!audioElements.current) return;

    Object.entries(audioElements.current).forEach(([key, audio]) => {
      audio.muted = muted || key !== activeSet;
    });
  }, [activeSet, muted]);

  useEffect(
    () => () => {
      if (!audioElements.current) return;
      Object.values(audioElements.current).forEach((audio) => audio.pause());
    },
    []
  );

  const toggleMuted = useCallback(() => {
    setMuted((currentMuted) => !currentMuted);
  }, []);

  return (
    <MusicContext.Provider
      value={{ muted, toggleMuted, selectSet, playbackError }}
    >
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error("useMusic must be used within a MusicProvider");
  }
  return context;
}
