import { MailOpen } from "lucide-react";

import { wedding } from "../config";

type OpeningProps = {
    guest: string;
    onOpen: () => void;
};

export default function Opening({
    guest,
    onOpen,
}: OpeningProps) {
    const { opening } = wedding;

    return (
        <section className="opening-screen">
            <video
                className="section-video"
                src={opening.video}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
            />

            <div
                className="opening-content"
                style={{
                    left: `${opening.position.x}%`,

                    top: `${opening.position.y}%`,

                    width: `${opening.position.width}%`,
                }}
            >
                <p className="guest-prefix">
                    {opening.guestPrefix}
                </p>

                <h1 className="guest-name">
                    {guest}
                </h1>

                <button
                    type="button"
                    className="wedding-button opening-button"
                    onClick={onOpen}
                >
                    <MailOpen size={17} />

                    {opening.buttonText}
                </button>
            </div>
        </section>
    );
}