import {
    forwardRef,
    useImperativeHandle,
    useRef,
    useState,
} from "react";

import {
    Music,
    Play,
    Pause,
} from "lucide-react";

import { wedding } from "../config";

export type MusicPlayerHandle = {
    play: () => void;
    pause: () => void;
};

type MusicPlayerProps = {
    visible: boolean;
};

const MusicPlayer = forwardRef<
    MusicPlayerHandle,
    MusicPlayerProps
>(function MusicPlayer({ visible }, ref) {
    const audioRef =
        useRef<HTMLAudioElement>(null);

    const [playing, setPlaying] =
        useState(false);

    const [audioError, setAudioError] =
        useState(false);

    function playMusic() {
        if (!wedding.music.enabled) return;

        const audio = audioRef.current;

        if (!audio) return;

        audio.volume = Math.max(
            0,
            Math.min(1, wedding.music.volume)
        );

        setAudioError(false);

        if (audio.error) {
            audio.load();
        }

        void audio.play().catch((error) => {
            console.error(
                "Music playback error:",
                error
            );

            setPlaying(false);

            setAudioError(true);
        });
    }

    function pauseMusic() {
        audioRef.current?.pause();
    }

    function toggleMusic() {
        const audio = audioRef.current;

        if (!audio) return;

        if (audio.paused) {
            playMusic();
        } else {
            pauseMusic();
        }
    }

    useImperativeHandle(ref, () => ({
        play: playMusic,
        pause: pauseMusic,
    }));

    if (!wedding.music.enabled) {
        return null;
    }

    return (
        <>
            <audio
                ref={audioRef}
                src={wedding.music.src}
                preload="metadata"
                loop={wedding.music.loop}
                onLoadedMetadata={(event) => {
                    const audio =
                        event.currentTarget;

                    if (
                        Number.isFinite(audio.duration) &&
                        wedding.music.startAt < audio.duration
                    ) {
                        audio.currentTime = Math.max(
                            0,
                            wedding.music.startAt
                        );
                    }
                }}
                onPlaying={() => {
                    setPlaying(true);

                    setAudioError(false);
                }}
                onPause={() => setPlaying(false)}
                onEnded={() => setPlaying(false)}
                onError={() => {
                    setPlaying(false);

                    setAudioError(true);
                }}
            />

            {visible && (
                <>
                    <button
                        type="button"
                        className="music-control"
                        onClick={toggleMusic}
                        aria-label={
                            playing
                                ? "Jeda musik"
                                : "Putar musik"
                        }
                        aria-pressed={playing}
                    >
                        {playing ? (
                            <Pause size={17} />
                        ) : audioError ? (
                            <Music size={17} />
                        ) : (
                            <Play
                                size={17}
                                fill="currentColor"
                            />
                        )}
                    </button>

                    {audioError && (
                        <div
                            className="audio-note"
                            role="status"
                        >
                            Musik belum dapat diputar.
                            Ketuk tombol untuk mencoba lagi.
                        </div>
                    )}
                </>
            )}
        </>
    );
});

export default MusicPlayer;