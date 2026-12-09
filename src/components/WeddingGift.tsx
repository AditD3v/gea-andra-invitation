import { useState } from "react";

import {
    Gift,
    Copy,
    Check,
    CreditCard,
    MapPin,
    ChevronDown,
    ChevronUp,
} from "lucide-react";

import { wedding } from "../config";

type WeddingGiftProps = {
    id: string;
    background?: string;
};

export default function WeddingGift({
    id,
    background,
}: WeddingGiftProps) {
    const [expanded, setExpanded] = useState(
        wedding.gift.defaultExpanded
    );

    const [copied, setCopied] =
        useState("");

    const [copyError, setCopyError] =
        useState(false);

    async function copyText(
        value: string,
        key: string
    ) {
        try {
            await navigator.clipboard.writeText(value);

            setCopied(key);

            setCopyError(false);

            window.setTimeout(() => {
                setCopied((current) =>
                    current === key ? "" : current
                );
            }, 1800);
        } catch {
            setCopyError(true);
        }
    }

    const hasAddress =
        wedding.gift.showAddress &&
        Boolean(wedding.gift.address.trim());

    return (
        <section
            id={id}
            className="content-section gift-section"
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
                    {wedding.gift.title}
                </h2>

                <p className="section-description">
                    {wedding.gift.description}
                </p>

                <button
                    type="button"
                    className="wedding-button gift-toggle"
                    aria-expanded={expanded}
                    onClick={() =>
                        setExpanded((previous) => !previous)
                    }
                >
                    <Gift size={17} />

                    {expanded
                        ? "Tutup Detail"
                        : "Lihat Detail"}

                    {expanded ? (
                        <ChevronUp size={15} />
                    ) : (
                        <ChevronDown size={15} />
                    )}
                </button>

                {expanded && (
                    <div className="gift-details">
                        {wedding.accounts.map((account) => {
                            const key =
                                `${account.bank}-${account.number}`;

                            return (
                                <div
                                    key={key}
                                    className="bank-card"
                                >
                                    <div className="bank-card-header">
                                        <strong>
                                            {account.bank}
                                        </strong>

                                        <CreditCard size={25} />
                                    </div>

                                    <p className="bank-label">
                                        Nomor Rekening
                                    </p>

                                    <p className="bank-number">
                                        {account.number}
                                    </p>

                                    <p className="bank-label">
                                        Atas Nama
                                    </p>

                                    <div className="bank-card-footer">
                                        <p className="bank-name">
                                            {account.name}
                                        </p>

                                        <button
                                            type="button"
                                            className="copy-button"
                                            onClick={() =>
                                                copyText(
                                                    account.number,
                                                    key
                                                )
                                            }
                                        >
                                            {copied === key ? (
                                                <Check size={14} />
                                            ) : (
                                                <Copy size={14} />
                                            )}

                                            {copied === key
                                                ? "Disalin"
                                                : "Salin"}
                                        </button>
                                    </div>
                                </div>
                            );
                        })}

                        {hasAddress && (
                            <div className="address-card">
                                <MapPin size={26} />

                                <h3>
                                    Alamat Pengiriman Hadiah
                                </h3>

                                {wedding.gift.recipient && (
                                    <strong>
                                        {wedding.gift.recipient}
                                    </strong>
                                )}

                                <p>
                                    {wedding.gift.address}
                                </p>

                                <button
                                    type="button"
                                    className="copy-button"
                                    onClick={() =>
                                        copyText(
                                            [
                                                wedding.gift.recipient,
                                                wedding.gift.address,
                                            ]
                                                .filter(Boolean)
                                                .join("\n"),
                                            "address"
                                        )
                                    }
                                >
                                    {copied === "address" ? (
                                        <Check size={14} />
                                    ) : (
                                        <Copy size={14} />
                                    )}

                                    {copied === "address"
                                        ? "Disalin"
                                        : "Salin Alamat"}
                                </button>
                            </div>
                        )}

                        {copyError && (
                            <p className="status-error">
                                Gagal menyalin. Silakan salin
                                informasi secara manual.
                            </p>
                        )}
                    </div>
                )}

                <p className="gift-thank-you">
                    Thank you for your love and kindness.
                </p>
            </div>
        </section>
    );
}