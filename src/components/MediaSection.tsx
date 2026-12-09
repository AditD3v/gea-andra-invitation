import {
    useEffect,
    useRef,
} from "react";

import { MapPin } from "lucide-react";

import Countdown from "./Countdown";

import {
    wedding,
    type Section,
} from "../config";

type MediaSectionProps = {
    section: Section;
    enabled: boolean;
};

export default function MediaSection({
    section,
    enabled,
}: MediaSectionProps) {
    const sectionRef =
        useRef<HTMLElement>(null);

    const videoRef =
        useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const element = sectionRef.current;

        const video = videoRef.current;

        if (!element || !video) return;

        if (!enabled) {
            video.pause();

            return;
        }

        if (!("IntersectionObserver" in window)) {
            void video.play().catch(() => { });

            return () => video.pause();
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    void video.play().catch(() => { });
                } else {
                    video.pause();
                }
            },
            {
                threshold: 0.15,
            }
        );

        observer.observe(element);

        return () => {
            observer.disconnect();

            video.pause();
        };
    }, [enabled]);

    const position =
        section.overlayPosition || {
            x: 50,
            y: 75,
            width: 70,
        };

    return (
        <section
            ref={sectionRef}
            id={section.id}
            className="media-section"
            aria-label={section.label}
            style={
                section.background
                    ? {
                        backgroundImage:
                            `url("${section.background}")`,
                    }
                    : undefined
            }
        >
            <video
                ref={videoRef}
                className="section-video"
                src={section.video}
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
            />

            {section.overlay && (
                <div
                    className="media-overlay"
                    style={{
                        left: `${position.x}%`,

                        top: `${position.y}%`,

                        width: `${position.width}%`,
                    }}
                >
                    {section.overlay === "countdown" && (
                        <Countdown
                            target={wedding.target}
                        />
                    )}

                    {section.overlay === "maps" &&
                        section.mapsUrl && (
                            <a
                                className="wedding-button maps-button"
                                href={section.mapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <MapPin size={16} />

                                {section.mapsButtonText ||
                                    "Lihat Lokasi"}
                            </a>
                        )}
                </div>
            )}
        </section>
    );
}