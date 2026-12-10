import { wedding } from "../config";

/* =====================================
   TYPES
===================================== */

export type Attendance =
    | "Hadir"
    | "Tidak Hadir";

export type RsvpPayload = {
    name: string;

    attendance: Attendance;

    guests: number;

    message: string;
};

export type RsvpItem = RsvpPayload & {
    timestamp: string;
};

type ApiRsvpItem = {
    timestamp?: string;

    name?: string;

    attendance?: Attendance;

    guests?: number | string;

    count?: number | string;

    guestCount?: number | string;

    message?: string;
};

type ApiResponse = {
    success: boolean;

    message?: string;

    data?: ApiRsvpItem[];

    wishes?: ApiRsvpItem[];
};

/* =====================================
   GET API URL
===================================== */

function getApiUrl(): string {
    const url =
        wedding.rsvp.apiUrl.trim();

    if (!url) {
        throw new Error(
            "Google Apps Script belum dikonfigurasi."
        );
    }

    return url;
}

/* =====================================
   REQUEST HELPER
===================================== */

async function request(
    url: string,
    options?: RequestInit
): Promise<ApiResponse> {
    const controller =
        new AbortController();

    const timeout =
        window.setTimeout(() => {
            controller.abort();
        }, 20000);

    try {
        const response = await fetch(url, {
            ...options,

            signal: controller.signal,

            redirect: "follow",

            cache: "no-store",
        });

        if (!response.ok) {
            throw new Error(
                `HTTP Error ${response.status}`
            );
        }

        const text =
            await response.text();

        let result: ApiResponse;

        try {
            result =
                JSON.parse(text) as ApiResponse;

        } catch {
            throw new Error(
                "Respons Google Apps Script tidak valid."
            );
        }

        if (
            !result ||
            result.success !== true
        ) {
            throw new Error(
                result?.message ||
                "Permintaan tidak berhasil."
            );
        }

        return result;

    } catch (error) {
        if (
            error instanceof Error &&
            error.name === "AbortError"
        ) {
            throw new Error(
                "Waktu tunggu habis. Periksa apakah konfirmasi sudah tersimpan sebelum mencoba kembali."
            );
        }

        throw error;

    } finally {
        window.clearTimeout(timeout);
    }
}

/* =====================================
   GET RSVP & GUEST WISHES
===================================== */

export async function getWishes():
    Promise<RsvpItem[]> {
    const url =
        new URL(getApiUrl());

    url.searchParams.set(
        "action",
        "list"
    );

    url.searchParams.set(
        "_t",
        String(Date.now())
    );

    const response =
        await request(url.toString());

    const items =
        Array.isArray(response.data)
            ? response.data
            : Array.isArray(response.wishes)
                ? response.wishes
                : [];

    return items
        .filter(
            (item) =>
                item &&
                (
                    item.attendance === "Hadir" ||
                    item.attendance === "Tidak Hadir"
                )
        )
        .map((item) => ({
            timestamp:
                String(item.timestamp ?? ""),

            name:
                String(item.name ?? ""),

            attendance:
                item.attendance === "Tidak Hadir"
                    ? "Tidak Hadir"
                    : "Hadir",

            guests:
                item.attendance === "Tidak Hadir"
                    ? 0
                    : Number(
                        item.count ??
                        item.guests ??
                        item.guestCount ??
                        0
                    ),

            message:
                String(item.message ?? ""),
        }));
}

/* =====================================
   SUBMIT RSVP
===================================== */

export async function submitRsvp(
    payload: RsvpPayload
): Promise<void> {

    /* =====================================
       NORMALIZE INPUT
    ===================================== */

    const name =
        payload.name.trim();

    const attendance =
        payload.attendance;

    const message =
        payload.message.trim();

    const maxGuests =
        wedding.rsvp.maxGuests;

    /* =====================================
       VALIDATE NAME
    ===================================== */

    if (!name) {
        throw new Error(
            "Nama wajib diisi."
        );
    }

    /* =====================================
       VALIDATE ATTENDANCE
    ===================================== */

    if (
        attendance !== "Hadir" &&
        attendance !== "Tidak Hadir"
    ) {
        throw new Error(
            "Status kehadiran tidak valid."
        );
    }

    /* =====================================
       NORMALIZE GUEST COUNT
    ===================================== */

    const count =
        attendance === "Tidak Hadir"
            ? 0
            : Number(payload.guests);

    /* =====================================
       VALIDATE GUEST COUNT
    ===================================== */

    if (
        attendance === "Hadir" &&
        (
            !Number.isInteger(count) ||
            count < 1 ||
            count > maxGuests
        )
    ) {
        throw new Error(
            `Jumlah tamu harus antara 1 sampai ${maxGuests} orang.`
        );
    }

    /* =====================================
       REQUEST PAYLOAD

       Mengikuti implementasi RSVP
       yang sudah berhasil sebelumnya.

       count dan guests dikirim bersamaan
       untuk menjaga kompatibilitas.
    ===================================== */

    const requestBody = {
        action: "submit",

        name,

        attendance,

        count,

        guests: count,

        message,
    };

    /* =====================================
       SEND RSVP TO GOOGLE APPS SCRIPT
    ===================================== */

    await request(getApiUrl(), {
        method: "POST",

        headers: {
            "Content-Type":
                "text/plain;charset=UTF-8",
        },

        body: JSON.stringify(
            requestBody
        ),
    });
}