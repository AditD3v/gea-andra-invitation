import { wedding } from "../config";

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

type ApiResponse = {
    success: boolean;
    message?: string;
    data?: RsvpItem[];
};

function getApiUrl(): string {
    const url = wedding.rsvp.apiUrl.trim();

    if (!url) {
        throw new Error(
            "Google Apps Script belum dikonfigurasi."
        );
    }

    return url;
}

async function request(
    url: string,
    options?: RequestInit
): Promise<ApiResponse> {
    const controller =
        new AbortController();

    const timeout = window.setTimeout(() => {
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
                `HTTP error ${response.status}`
            );
        }

        const result =
            (await response.json()) as ApiResponse;

        if (!result.success) {
            throw new Error(
                result.message ||
                "Permintaan tidak berhasil."
            );
        }

        return result;
    } finally {
        window.clearTimeout(timeout);
    }
}

/* =====================================
   GET RSVP & WISHES
===================================== */

export async function getWishes(): Promise<RsvpItem[]> {
    const url = new URL(getApiUrl());

    url.searchParams.set(
        "action",
        "list"
    );

    url.searchParams.set(
        "_t",
        String(Date.now())
    );

    const response = await request(
        url.toString()
    );

    return Array.isArray(response.data)
        ? response.data
        : [];
}

/* =====================================
   SUBMIT RSVP
===================================== */

export async function submitRsvp(
    payload: RsvpPayload
): Promise<void> {
    const body = new URLSearchParams({
        action: "submit",

        name: payload.name.trim(),

        attendance: payload.attendance,

        guests: String(payload.guests),

        message: payload.message.trim(),
    });

    await request(getApiUrl(), {
        method: "POST",

        body,
    });
}