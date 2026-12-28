import React, { useEffect, useRef, useState } from 'react';

export const SARA_VIDEO_SRC = '/assets/aistudio/gemini_generated_video_6dc02bfb_b0e11946.mp4';

interface SaraVideoBannerProps {
  playing?: boolean;
  className?: string;
}

const MAX_AUDIBLE_PLAYS = 2;

export const SaraVideoBanner: React.FC<SaraVideoBannerProps> = ({
  playing = true,
  className = '',
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audiblePlaysRef = useRef<number>(0);
  const [isUnmuted, setIsUnmuted] = useState<boolean>(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (playing) {
      video.play().catch(() => {
        // Ignore autoplay promise rejections if browser blocks playback before interaction
      });
    } else {
      video.pause();
    }
  }, [playing]);

  const handleToggleAudio = () => {
    const video = videoRef.current;
    if (!video) return;

    const willUnmute = video.muted;
    audiblePlaysRef.current = 0;

    if (willUnmute) {
      // Reinicia do início ao ativar o som para a narração tocar inteira (2x)
      video.currentTime = 0;
    }

    video.muted = !willUnmute;
    video.play().catch(() => {});
    setIsUnmuted(willUnmute);
  };

  const handleEnded = () => {
    const video = videoRef.current;
    if (!video) return;

    if (!video.muted) {
      audiblePlaysRef.current += 1;
      if (audiblePlaysRef.current >= MAX_AUDIBLE_PLAYS) {
        video.muted = true;
        audiblePlaysRef.current = 0;
        setIsUnmuted(false);
      }
    }

    video.currentTime = 0;
    if (playing) {
      video.play().catch(() => {});
    }
  };

  return (
    <div
      className={`sara-hero-banner ${className}`.trim()}
      role="region"
      aria-label="Apresentação em vídeo da Sara"
    >
      <video
        ref={videoRef}
        className="sara-hero-video"
        autoPlay={playing}
        muted
        playsInline
        preload="metadata"
        onEnded={handleEnded}
      >
        <source src={SARA_VIDEO_SRC} type="video/mp4" />
        Seu navegador não suporta a reprodução de vídeo.
      </video>

      <button
        type="button"
        className="sara-audio-toggle"
        aria-pressed={isUnmuted}
        aria-label={
          isUnmuted
            ? 'Silenciar apresentação da Sara'
            : 'Ativar som da apresentação da Sara'
        }
        onClick={handleToggleAudio}
      >
        <span className="sara-audio-dot" aria-hidden="true" />

        {!isUnmuted ? (
          <svg
            className="sara-audio-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
        ) : (
          <svg
            className="sara-audio-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
          </svg>
        )}

        <span>{isUnmuted ? 'Silenciar' : 'Ouvir a Sara'}</span>
      </button>
    </div>
  );
};
