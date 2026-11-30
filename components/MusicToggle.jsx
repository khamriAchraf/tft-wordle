import { MdVolumeOff, MdVolumeUp } from "react-icons/md";
import { useMusic } from "../context/MusicContext";
import styles from "@/styles/MusicToggle.module.css";

export default function MusicToggle({
  buttonClassName,
  iconClassName,
  prompt,
}) {
  const { muted, toggleMuted, playbackError } = useMusic();
  const label = muted ? "Unmute intro music" : "Mute intro music";
  const VolumeIcon = muted ? MdVolumeOff : MdVolumeUp;
  const className = [
    buttonClassName,
    prompt && muted ? styles.attention : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      {prompt && muted && <span className={styles.prompt}>{prompt}</span>}
      <button
        type="button"
        className={className}
        onClick={toggleMuted}
        aria-label={label}
        aria-pressed={muted}
        title={label}
      >
        <VolumeIcon className={iconClassName} />
      </button>
      {playbackError && (
        <span role="status" className={styles.visuallyHidden}>
          {playbackError}
        </span>
      )}
    </>
  );
}
