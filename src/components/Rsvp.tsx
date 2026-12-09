import {
    useCallback,
    useEffect,
    useState,
    type FormEvent,
} from "react";

import {
    Send,
    RefreshCw,
    MessageCircleHeart,
    CheckCircle2,
    LoaderCircle,
} from "lucide-react";

import { wedding } from "../config";

import {
    getWishes,
    submitRsvp,
    type Attendance,
    type RsvpItem,
} from "../services/rsvp.service";

type RsvpProps = {
    id: string;
    guest: string;
    background?: string;
};

export default function Rsvp({
    id,
    guest,
    background,
}: RsvpProps) {
    const configured =
        Boolean(wedding.rsvp.apiUrl.trim());

    const [name, setName] = useState(
        guest === wedding.opening.defaultGuest
            ? ""
            : guest
    );

    const [attendance, setAttendance] =
        useState<Attendance>("Hadir");

    const [guests, setGuests] =
        useState(1);

    const [message, setMessage] =
        useState("");

    const [wishes, setWishes] =
        useState<RsvpItem[]>([]);

    const [loading, setLoading] =
        useState(false);

    const [submitting, setSubmitting] =
        useState(false);

    const [success, setSuccess] =
        useState("");

    const [error, setError] =
        useState("");

    const [wishesError, setWishesError] =
        useState("");

    /* =====================================
       LOAD WISHES
    ===================================== */

    const loadWishes = useCallback(async () => {
        if (!configured) return;

        setLoading(true);

        setWishesError("");

        try {
            const result = await getWishes();

            setWishes(
                result.filter(
                    (item) => item.message?.trim()
                )
            );
        } catch (error) {
            console.error(error);

            setWishesError(
                "Ucapan belum dapat dimuat."
            );
        } finally {
            setLoading(false);
        }
    }, [configured]);

    useEffect(() => {
        void loadWishes();
    }, [loadWishes]);

    /* =====================================
       ATTENDANCE
    ===================================== */

    function handleAttendance(
        value: Attendance
    ) {
        setAttendance(value);

        setGuests(
            value === "Tidak Hadir"
                ? 0
                : 1
        );
    }

    /* =====================================
       SUBMIT FORM
    ===================================== */

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        setError("");

        setSuccess("");

        if (!configured) {
            setError(
                "Layanan RSVP belum diaktifkan."
            );

            return;
        }

        if (!name.trim()) {
            setError("Nama wajib diisi.");

            return;
        }

        if (
            attendance === "Hadir" &&
            (
                !Number.isInteger(guests) ||
                guests < 1 ||
                guests > wedding.rsvp.maxGuests
            )
        ) {
            setError(
                `Jumlah tamu maksimal ${wedding.rsvp.maxGuests} orang.`
            );

            return;
        }

        setSubmitting(true);

        try {
            await submitRsvp({
                name: name.trim(),

                attendance,

                guests:
                    attendance === "Tidak Hadir"
                        ? 0
                        : guests,

                message: message.trim(),
            });

            setSuccess(
                "Konfirmasi berhasil dikirim."
            );

            setMessage("");

            await loadWishes();
        } catch (error) {
            console.error(error);

            setError(
                "Pengiriman belum dapat dikonfirmasi. Silakan cek kembali sebelum mencoba lagi."
            );
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <section
            id={id}
            className="content-section rsvp-section"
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
                    RSVP & Wishes
                </h2>

                <p className="section-description">
                    {wedding.rsvp.title}
                </p>

                {!configured && (
                    <p className="status-error">
                        Layanan RSVP belum diaktifkan.
                    </p>
                )}

                <form
                    className="rsvp-form"
                    onSubmit={handleSubmit}
                >
                    <label>
                        Nama

                        <input
                            type="text"
                            value={name}
                            onChange={(event) =>
                                setName(event.target.value)
                            }
                            placeholder="Nama lengkap"
                            maxLength={120}
                            required
                        />
                    </label>

                    <label>
                        Konfirmasi Kehadiran

                        <select
                            value={attendance}
                            onChange={(event) =>
                                handleAttendance(
                                    event.target.value as Attendance
                                )
                            }
                        >
                            <option value="Hadir">
                                Hadir
                            </option>

                            <option value="Tidak Hadir">
                                Tidak Hadir
                            </option>
                        </select>
                    </label>

                    <label>
                        Jumlah Tamu

                        <select
                            value={guests}
                            disabled={
                                attendance === "Tidak Hadir"
                            }
                            onChange={(event) =>
                                setGuests(
                                    Number(event.target.value)
                                )
                            }
                        >
                            {attendance === "Tidak Hadir" ? (
                                <option value={0}>
                                    0
                                </option>
                            ) : (
                                Array.from(
                                    {
                                        length:
                                            wedding.rsvp.maxGuests,
                                    },
                                    (_, index) => (
                                        <option
                                            key={index + 1}
                                            value={index + 1}
                                        >
                                            {index + 1}
                                        </option>
                                    )
                                )
                            )}
                        </select>
                    </label>

                    <label>
                        Ucapan Doa

                        <textarea
                            value={message}
                            onChange={(event) =>
                                setMessage(event.target.value)
                            }
                            placeholder="Tulis ucapan atau doa..."
                            rows={4}
                            maxLength={1000}
                        />
                    </label>

                    <button
                        type="submit"
                        className="wedding-button rsvp-submit"
                        disabled={
                            submitting || !configured
                        }
                    >
                        {submitting ? (
                            <LoaderCircle
                                size={17}
                                className="spin"
                            />
                        ) : (
                            <Send size={16} />
                        )}

                        {submitting
                            ? "Mengirim..."
                            : wedding.rsvp.submitText}
                    </button>

                    {success && (
                        <div
                            className="status-success"
                            role="status"
                        >
                            <CheckCircle2 size={17} />

                            {success}
                        </div>
                    )}

                    {error && (
                        <div
                            className="status-error"
                            role="alert"
                        >
                            {error}
                        </div>
                    )}
                </form>

                <div className="wishes-section">
                    <h3 className="section-title wishes-title">
                        {wedding.rsvp.wishesTitle}

                        <MessageCircleHeart size={22} />
                    </h3>

                    <div className="wishes-toolbar">
                        <span>
                            {wishes.length} Ucapan
                        </span>

                        <button
                            type="button"
                            className="copy-button"
                            onClick={() => void loadWishes()}
                            disabled={
                                loading || !configured
                            }
                        >
                            <RefreshCw
                                size={14}
                                className={
                                    loading ? "spin" : ""
                                }
                            />

                            Refresh
                        </button>
                    </div>

                    {loading && (
                        <div className="wishes-loading">
                            <LoaderCircle
                                size={24}
                                className="spin"
                            />

                            Memuat ucapan tamu...
                        </div>
                    )}

                    {wishesError && (
                        <p className="status-error">
                            {wishesError}
                        </p>
                    )}

                    {!loading &&
                        !wishesError &&
                        wishes.length === 0 && (
                            <p className="empty-wishes">
                                Belum ada ucapan.
                            </p>
                        )}

                    <div className="wishes-list">
                        {wishes.map((wish, index) => (
                            <article
                                key={
                                    `${wish.timestamp}-${index}`
                                }
                                className="wish-card"
                            >
                                <div className="wish-header">
                                    <strong>
                                        {wish.name}
                                    </strong>

                                    <span
                                        className={
                                            `attendance-badge ${wish.attendance === "Hadir"
                                                ? "attending"
                                                : "not-attending"
                                            }`
                                        }
                                    >
                                        {wish.attendance}
                                    </span>
                                </div>

                                <p>{wish.message}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}