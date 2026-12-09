import {
    useEffect,
    useState,
} from "react";

import {
    X,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

import { wedding } from "../config";

type GalleryProps = {
    id: string;
    background?: string;
};

export default function Gallery({
    id,
    background,
}: GalleryProps) {
    const [selected, setSelected] =
        useState<number | null>(null);

    const images = wedding.gallery.images;

    function previousImage() {
        setSelected((current) =>
            current === null
                ? null
                : (current - 1 + images.length) %
                images.length
        );
    }

    function nextImage() {
        setSelected((current) =>
            current === null
                ? null
                : (current + 1) % images.length
        );
    }

    useEffect(() => {
        if (selected === null) return;

        const previousOverflow =
            document.body.style.overflow;

        document.body.style.overflow = "hidden";

        function handleKeyboard(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setSelected(null);
            }

            if (event.key === "ArrowLeft") {
                setSelected((current) =>
                    current === null
                        ? null
                        : (current - 1 + images.length) %
                        images.length
                );
            }

            if (event.key === "ArrowRight") {
                setSelected((current) =>
                    current === null
                        ? null
                        : (current + 1) % images.length
                );
            }
        }

        window.addEventListener(
            "keydown",
            handleKeyboard
        );

        return () => {
            document.body.style.overflow =
                previousOverflow;

            window.removeEventListener(
                "keydown",
                handleKeyboard
            );
        };
    }, [selected, images.length]);

    return (
        <section
            id={id}
            className="content-section gallery-section"
            style={
                background
                    ? {
                        backgroundImage:
                            `url("${background}")`,
                    }
                    : undefined
            }
        >
            <div className="section-inner reveal-content">
                <h2 className="section-title">
                    {wedding.gallery.title}
                </h2>

                {wedding.gallery.description && (
                    <p className="section-description">
                        {wedding.gallery.description}
                    </p>
                )}

                <div className="gallery-grid">
                    {images.map((image, index) => (
                        <button
                            key={image}
                            type="button"
                            className="gallery-item"
                            onClick={() => setSelected(index)}
                            aria-label={`Lihat foto ${index + 1}`}
                        >
                            <img
                                src={image}
                                alt={`Gea dan Andra - Foto ${index + 1}`}
                                loading="lazy"
                                decoding="async"
                            />
                        </button>
                    ))}
                </div>
            </div>

            {selected !== null && (
                <div
                    className="gallery-lightbox"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Galeri foto"
                    onClick={() => setSelected(null)}
                >
                    <button
                        type="button"
                        className="lightbox-close"
                        onClick={() => setSelected(null)}
                        aria-label="Tutup galeri"
                        autoFocus
                    >
                        <X size={24} />
                    </button>

                    <button
                        type="button"
                        className="lightbox-arrow lightbox-prev"
                        aria-label="Foto sebelumnya"
                        onClick={(event) => {
                            event.stopPropagation();

                            previousImage();
                        }}
                    >
                        <ChevronLeft size={28} />
                    </button>

                    <img
                        className="lightbox-image"
                        src={images[selected]}
                        alt={`Foto ${selected + 1}`}
                        onClick={(event) =>
                            event.stopPropagation()
                        }
                    />

                    <button
                        type="button"
                        className="lightbox-arrow lightbox-next"
                        aria-label="Foto berikutnya"
                        onClick={(event) => {
                            event.stopPropagation();

                            nextImage();
                        }}
                    >
                        <ChevronRight size={28} />
                    </button>

                    <span className="lightbox-counter">
                        {selected + 1} / {images.length}
                    </span>
                </div>
            )}
        </section>
    );
}