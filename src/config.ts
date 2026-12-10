export type OverlayPosition = {
    x: number;
    y: number;
    width: number;
};

export type Section = {
    id: string;
    label: string;
    type: "video" | "gallery" | "gift" | "rsvp";
    video?: string;
    background?: string;
    overlay?: "countdown" | "maps";
    overlayPosition?: OverlayPosition;
    aspectRatio?: number;
    mapsUrl?: string;
    mapsButtonText?: string;
};

export type BankAccount = {
    bank: string;
    number: string;
    name: string;
};

export type NavigationIcon =
    | "home"
    | "couple"
    | "event"
    | "location"
    | "gallery"
    | "gift"
    | "rsvp";

export type NavigationItem = {
    id: string;
    label: string;
    icon: NavigationIcon;
};

/* =====================================
   WEDDING LOCATION
===================================== */

const venue = "Baraja Coffee Amphitheater";

const address =
    "Jalan Tuparev No. 60, Kedungjaya, Kecamatan Kedawung, Kabupaten Cirebon.";

const mapsUrl =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(`${venue}, ${address}`);

/* =====================================
   WEDDING CONFIGURATION
===================================== */

export const wedding = {
    couple: "Gea & Andra",

    date: "Sabtu, 9 Januari 2027",

    target: "2027-01-09T15:30:00+07:00",

    background: "/assets/images/background.jpeg",

    cover: "/assets/images/share-cover.jpeg",

    /* =====================================
       BRIDE & GROOM
    ===================================== */

    bride: {
        nickname: "Gea",

        name: "Ghea Fakhrana, S.M",

        parents:
            "Bapak Dita Aditya & Ibu Rurry Nurhayati",

        description: "Putri pertama",
    },

    groom: {
        nickname: "Andra",

        name: "Shendrady Heryadi, S",

        parents:
            "Bapak Doddy Heryadi (Alm.) & Ibu Tuti Alawiyah (Almh.)",

        description: "Putra pertama",
    },

    /* =====================================
       THEME
    ===================================== */

    theme: {
        primary: "#41482C",

        secondary: "#56603C",

        background: "#352025",

        text: "#FFF5E9",

        accent: "#B5AB82",

        active: "#E8DECA",

        border: "#B5AB82",

        inputBackground: "#FFF5E9",

        inputText: "#352025",

        navigation: "#272C19",

        navigationText: "#FFF5E9",

        button: "#41482C",

        buttonText: "#FFF5E9",

        maxWidth: "480px",
    },

    /* =====================================
       OPENING INVITATION
    ===================================== */

    opening: {
        enabled: true,

        video: "/assets/videos/IMG_06.mp4",

        aspectRatio: 9 / 16,

        guestPrefix:
            "Kepada Yth. Bapak/Ibu/Saudara/i",

        defaultGuest: "Tamu Undangan",

        buttonText: "Buka Undangan",

        position: {
            x: 50,
            y: 85,
            width: 90,
        },
    },

    /* =====================================
       MUSIC PLAYER
    ===================================== */

    music: {
        enabled: true,

        src: "/assets/audio/lover.mp3",

        title: "Lover - Taylor Swift",

        volume: 0.7,

        // Mulai dari awal lagu.
        startAt: 0,

        loop: true,
    },

    /* =====================================
       WEDDING EVENTS
    ===================================== */

    event: {
        akad: {
            date: "Sabtu, 9 Januari 2027",

            time: "15.30 WIB",

            venue,

            address,

            mapsUrl,
        },

        reception: {
            date: "Sabtu, 9 Januari 2027",

            time: "18.30 WIB",

            venue,

            address,

            mapsUrl,
        },
    },

    /* =====================================
       INVITATION SECTIONS
    ===================================== */

    sections: [
        {
            id: "home",

            label: "Home",

            type: "video",

            video: "/assets/videos/IMG_06.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "quote",

            label: "Wedding Quote",

            type: "video",

            video: "/assets/videos/IMG_02.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "couple",

            label: "Bride & Groom",

            type: "video",

            video: "/assets/videos/IMG_03.mp4",

            aspectRatio: 9 / 16,
        },

        {
            id: "event",

            label: "Save the Date",

            type: "video",

            video: "/assets/videos/IMG_04.mp4",

            aspectRatio: 9 / 16,

            overlay: "countdown",

            overlayPosition: {
                x: 50,
                y: 68,
                width: 65,
            },
        },

        {
            id: "location",

            label: "Lokasi Pernikahan",

            type: "video",

            video: "/assets/videos/IMG_05.mp4",

            aspectRatio: 9 / 16,

            overlay: "maps",

            mapsUrl,

            mapsButtonText: "Lokasi Acara",

            overlayPosition: {
                x: 50,
                y: 69,
                width: 50,
            },
        },

        {
            id: "gallery",

            label: "Our Moments",

            type: "gallery",
        },

        /* =====================================
           WEDDING GIFT
        ===================================== */

        {
            id: "gift",

            label: "Wedding Gift",

            type: "gift",
        },

        {
            id: "rsvp",

            label: "RSVP",

            type: "rsvp",
        },

        {
            id: "closing",

            label: "Closing",

            type: "video",

            video: "/assets/videos/IMG_01.mp4",

            aspectRatio: 9 / 16,
        },
    ] as Section[],

    /* =====================================
       GALLERY CONFIGURATION
    ===================================== */

    gallery: {
        enabled: true,

        title: "Our Moments",

        description: "",

        images: Array.from(
            { length: 12 },
            (_, index) =>
                `/assets/images/gallery/gallery-${String(
                    index + 1
                ).padStart(2, "0")}.jpeg`
        ),
    },

    /* =====================================
       BOTTOM NAVIGATION
    ===================================== */

    navigation: {
        enabled: true,

        items: [
            {
                id: "home",

                label: "Home",

                icon: "home",
            },

            {
                id: "couple",

                label: "Couple",

                icon: "couple",
            },

            {
                id: "event",

                label: "Event",

                icon: "event",
            },

            {
                id: "location",

                label: "Map",

                icon: "location",
            },

            {
                id: "gallery",

                label: "Gallery",

                icon: "gallery",
            },

            {
                id: "gift",

                label: "Gift",

                icon: "gift",
            },

            {
                id: "rsvp",

                label: "RSVP",

                icon: "rsvp",
            },
        ] as NavigationItem[],

        aliases: {
            quote: "home",

            closing: "rsvp",
        } as Record<string, string>,
    },

    /* =====================================
       BANK ACCOUNTS
    ===================================== */

    accounts: [
        {
            bank: "BCA DIGITAL",

            number: "005376762866",

            name: "GHEA FAKHRANA",
        },
    ] as BankAccount[],

    /* =====================================
       WEDDING GIFT
    ===================================== */

    gift: {
        title: "Wedding Gift",

        description:
            "Doa restu Anda merupakan hadiah terindah bagi kami. Bagi yang ingin berbagi tanda kasih, dapat melalui rekening atau alamat berikut:",

        address:
            "Harmony Regency Wetan, Jalan Puri, Ciporang, Kuningan (No. 1), Kabupaten Kuningan, Jawa Barat, Indonesia 45513.",

        recipient: "Ghea Fakhrana",

        showAddress: true,

        defaultExpanded: false,
    },

    /* =====================================
       RSVP CONFIGURATION
    ===================================== */

    rsvp: {
        enabled: true,

        apiUrl:
            "https://script.google.com/macros/s/AKfycbxnSSMpw3mDn52hC9tQC9QzXTUDqSIRm52qzZyj76otDy9OGjXg5WkFmfZXpUBOYsf4/exec",

        title:
            "Konfirmasi Kehadiran dan Ucapan Doa",

        wishesTitle: "Ucapan Tamu",

        maxGuests: 5,

        submitText: "Kirim",
    },
};