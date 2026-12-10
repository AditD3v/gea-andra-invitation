import {
    useCallback,
    useEffect,
    useRef,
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

/* =====================================
   TYPES
===================================== */

type RsvpProps = {
    id: string;

    guest: string;

    background?: string;
};

/* =====================================
   RSVP COMPONENT
===================================== */

export default function Rsvp({
    id,
    guest,
    background,
}: RsvpProps) {

    /* =====================================
       CONFIGURATION
    ===================================== */

    const configured =
        Boolean(
            wedding.rsvp.apiUrl.trim()
        );

    const maxGuests =
        wedding.rsvp.maxGuests;

    /* =====================================
       FORM STATE
    ===================================== */

    const [name, setName] =
        useState<string>(
            guest === wedding.opening.defaultGuest
                ? ""
                : guest
        );

    const [attendance, setAttendance] =
        useState<Attendance>("Hadir");

    const [guests, setGuests] =
        useState<number>(1);

    const [message, setMessage] =
        useState<string>("");

    /* =====================================
       WISHES STATE
    ===================================== */

    const [wishes, setWishes] =
        useState<RsvpItem[]>([]);

    const [loading, setLoading] =
        useState<boolean>(false);

    const [submitting, setSubmitting] =
        useState<boolean>(false);

    const [success, setSuccess] =
        useState<string>("");

    const [error, setError] =
        useState<string>("");

    const [wishesError, setWishesError] =
        useState<string>("");

    /* =====================================
       REQUEST LOCK
    ===================================== */

    const submitLock =
        useRef<boolean>(false);

    const requestVersion =
        useRef<number>(0);

    /* =====================================
       LOAD WISHES
    ===================================== */

    const loadWishes = useCallback(
        async () => {
            if (!configured) return;

            const version =
                ++requestVersion.current;

            setLoading(true);

            setWishesError("");

            try {
                const result =
                    await getWishes();

                if (
                    version !== requestVersion.current
                ) {
                    return;
                }

                setWishes(
                    result.filter(
                        (item) =>
                            Boolean(
                                item.message?.trim()
                            )
                    )
                );

            } catch (error) {
                console.error(
                    "Load wishes error:",
                    error
                );

                if (
                    version === requestVersion.current
                ) {
                    setWishesError(
                        "Ucapan belum dapat dimuat."
                    );
                }

            } finally {
                if (
                    version === requestVersion.current
                ) {
                    setLoading(false);
                }
            }
        },
        [configured]
    );

    /* =====================================
       INITIAL LOAD
    ===================================== */

    useEffect(() => {
        void loadWishes();

        return () => {
            requestVersion.current++;
        };
    }, [loadWishes]);

    /* =====================================
       ATTENDANCE HANDLER
    ===================================== */

    function handleAttendance(
        value: Attendance
    ) {
        setAttendance(value);

        setError("");

        setSuccess("");

        setGuests(
            value === "Tidak Hadir"
                ? 0
                : 1
        );
    }

    /* =====================================
       GUEST COUNT HANDLER
    ===================================== */

    function handleGuests(
        value: string
    ) {
        const count =
            Number(value);

        if (
            attendance === "Tidak Hadir"
        ) {
            setGuests(0);

            return;
        }

        if (
            Number.isInteger(count) &&
            count >= 1 &&
            count <= maxGuests
        ) {
            setGuests(count);

            setError("");

            setSuccess("");
        }
    }

    /* =====================================
       SUBMIT RSVP FORM
    ===================================== */

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        if (submitLock.current) {
            return;
        }

        setError("");

        setSuccess("");

        /* =====================================
           VALIDATE CONFIGURATION
        ===================================== */

        if (!configured) {
            setError(
                "Layanan RSVP belum diaktifkan."
            );

            return;
        }

        /* =====================================
           VALIDATE NAME
        ===================================== */

        const normalizedName =
            name.trim();

        if (!normalizedName) {
            setError(
                "Nama wajib diisi."
            );

            return;
        }

        /* =====================================
           VALIDATE ATTENDANCE
        ===================================== */

        if (
            attendance !== "Hadir" &&
            attendance !== "Tidak Hadir"
        ) {
            setError(
                "Status kehadiran tidak valid."
            );

            return;
        }

        /* =====================================
           NORMALIZE GUEST COUNT
        ===================================== */

        const normalizedGuests =
            attendance === "Tidak Hadir"
                ? 0
                : Number(guests);

        /* =====================================
           VALIDATE GUEST COUNT
        ===================================== */

        if (
            attendance === "Hadir" &&
            (
                !Number.isInteger(normalizedGuests) ||
                normalizedGuests < 1 ||
                normalizedGuests > maxGuests
            )
        ) {
            setError(
                `Jumlah tamu harus antara 1 sampai ${maxGuests} orang.`
            );

            return;
        }

        /* =====================================
           LOCK SUBMISSION
        ===================================== */

        submitLock.current = true;

        setSubmitting(true);

        try {
            /* =====================================
               SEND RSVP
            ===================================== */

            await submitRsvp({
                name: normalizedName,

                attendance,

                guests: normalizedGuests,

                message: message.trim(),
            });

            /* =====================================
               SUCCESS MESSAGE
            ===================================== */

            setSuccess(
                "Konfirmasi berhasil dikirim."
            );

            setMessage("");

            /* =====================================
               REFRESH WISHES
            ===================================== */

            await loadWishes();

        } catch (error) {
            console.error(
                "Submit RSVP error:",
                error
            );

            setError(
                error instanceof Error
                    ? error.message
                    : "Pengiriman belum dapat dikonfirmasi. Silakan cek kembali sebelum mencoba lagi."
            );

        } finally {
            submitLock.current = false;

            setSubmitting(false);
        }
    }

    /* =====================================
       RENDER
    ===================================== */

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

                {/* =====================================
                    SECTION HEADING
                ===================================== */}

                <h2 className="section-title">
                    RSVP &amp; Wishes
                </h2>

                <p className="section-description">
                    {wedding.rsvp.title}
                </p>

                {!configured && (
                    <p className="status-error">
                        Layanan RSVP belum diaktifkan.
                    </p>
                )}

                {/* =====================================
                    RSVP FORM
                ===================================== */}

                <form
                    className="rsvp-form"
                    onSubmit={handleSubmit}
                >

                    {/* =====================================
                        GUEST NAME
                    ===================================== */}

                    <label>
                        Nama

                        <input
                            type="text"
                            value={name}
                            disabled={submitting}
                            onChange={(event) => {
                                setName(
                                    event.target.value
                                );

                                setError("");

                                setSuccess("");
                            }}
                            placeholder="Nama lengkap"
                            maxLength={120}
                            required
                        />
                    </label>

                    {/* =====================================
                        ATTENDANCE
                    ===================================== */}

                    <label>
                        Konfirmasi Kehadiran

                        <select
                            value={attendance}
                            disabled={submitting}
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

                    {/* =====================================
                        GUEST COUNT
                    ===================================== */}

                    <label>
                        Jumlah Tamu

                        <select
                            value={String(guests)}
                            disabled={
                                submitting ||
                                attendance === "Tidak Hadir"
                            }
                            onChange={(event) =>
                                handleGuests(
                                    event.target.value
                                )
                            }
                        >
                            {attendance === "Tidak Hadir" ? (
                                <option value="0">
                                    0
                                </option>
                            ) : (
                                Array.from(
                                    {
                                        length: maxGuests,
                                    },
                                    (_, index) => (
                                        <option
                                            key={index + 1}
                                            value={String(index + 1)}
                                        >
                                            {index + 1}
                                        </option>
                                    )
                                )
                            )}
                        </select>
                    </label>

                    {/* =====================================
                        GUEST MESSAGE
                    ===================================== */}

                    <label>
                        Ucapan Doa

                        <textarea
                            value={message}
                            disabled={submitting}
                            onChange={(event) => {
                                setMessage(
                                    event.target.value
                                );

                                setError("");

                                setSuccess("");
                            }}
                            placeholder="Tulis ucapan atau doa..."
                            rows={4}
                            maxLength={1000}
                        />
                    </label>

                    {/* =====================================
                        SUBMIT BUTTON
                    ===================================== */}

                    <button
                        type="submit"
                        className="wedding-button rsvp-submit"
                        disabled={
                            submitting ||
                            !configured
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

                    {/* =====================================
                        SUCCESS MESSAGE
                    ===================================== */}

                    {success && (
                        <div
                            className="status-success"
                            role="status"
                        >
                            <CheckCircle2 size={17} />

                            {success}
                        </div>
                    )}

                    {/* =====================================
                        ERROR MESSAGE
                    ===================================== */}

                    {error && (
                        <div
                            className="status-error"
                            role="alert"
                        >
                            {error}
                        </div>
                    )}

                </form>

                {/* =====================================
                    GUEST WISHES
                ===================================== */}

                <div className="wishes-section">

                    <h3 className="section-title wishes-title">
                        {wedding.rsvp.wishesTitle}

                        <MessageCircleHeart size={22} />
                    </h3>

                    {/* =====================================
                        WISHES TOOLBAR
                    ===================================== */}

                    <div className="wishes-toolbar">

                        <span>
                            {wishes.length} Ucapan
                        </span>

                        <button
                            type="button"
                            className="copy-button"
                            onClick={() =>
                                void loadWishes()
                            }
                            disabled={
                                loading ||
                                submitting ||
                                !configured
                            }
                        >
                            <RefreshCw
                                size={14}
                                className={
                                    loading
                                        ? "spin"
                                        : ""
                                }
                            />

                            Refresh
                        </button>

                    </div>

                    {/* =====================================
                        LOADING STATE
                    ===================================== */}

                    {loading && (
                        <div className="wishes-loading">

                            <LoaderCircle
                                size={24}
                                className="spin"
                            />

                            Memuat ucapan tamu...

                        </div>
                    )}

                    {/* =====================================
                        WISHES ERROR
                    ===================================== */}

                    {wishesError && (
                        <p className="status-error">
                            {wishesError}
                        </p>
                    )}

                    {/* =====================================
                        EMPTY STATE
                    ===================================== */}

                    {configured &&
                        !loading &&
                        !wishesError &&
                        wishes.length === 0 && (
                            <p className="empty-wishes">
                                Belum ada ucapan.
                            </p>
                        )}

                    {/* =====================================
                        WISHES LIST
                    ===================================== */}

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

                                <p>
                                    {wish.message}
                                </p>

                            </article>
                        ))}

                    </div>

                </div>

            </div>
        </section>
    );
}