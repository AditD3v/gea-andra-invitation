import {
    MailOpen,
    Heart,
    CalendarDays,
    MapPin,
    Images,
    Gift,
    MessageCircle,
    type LucideIcon,
} from "lucide-react";

import type {
    NavigationIcon,
    NavigationItem,
} from "../config";

type BottomNavigationProps = {
    items: NavigationItem[];
    active: string;
    onNavigate: (id: string) => void;
};

const icons: Record<
    NavigationIcon,
    LucideIcon
> = {
    home: MailOpen,

    couple: Heart,

    event: CalendarDays,

    location: MapPin,

    gallery: Images,

    gift: Gift,

    rsvp: MessageCircle,
};

export default function BottomNavigation({
    items,
    active,
    onNavigate,
}: BottomNavigationProps) {
    return (
        <nav
            className="bottom-navigation"
            aria-label="Navigasi undangan"
        >
            {items.map((item) => {
                const Icon = icons[item.icon];

                const isActive =
                    active === item.id;

                return (
                    <button
                        key={item.id}
                        type="button"
                        className={
                            `navigation-item ${isActive ? "active" : ""
                            }`
                        }
                        onClick={() =>
                            onNavigate(item.id)
                        }
                        aria-current={
                            isActive
                                ? "location"
                                : undefined
                        }
                    >
                        <span className="navigation-icon">
                            <Icon
                                size={18}
                                strokeWidth={1.5}
                            />
                        </span>

                        <span className="navigation-label">
                            {item.label}
                        </span>
                    </button>
                );
            })}
        </nav>
    );
}