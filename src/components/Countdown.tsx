import {
    useEffect,
    useState,
} from "react";

type CountdownProps = {
    target: string;
};

function getRemainingTime(target: string) {
    const endTime = new Date(target).getTime();

    const difference = Number.isFinite(endTime)
        ? Math.max(0, endTime - Date.now())
        : 0;

    const totalSeconds =
        Math.floor(difference / 1000);

    return {
        days: Math.floor(totalSeconds / 86400),

        hours: Math.floor(
            (totalSeconds % 86400) / 3600
        ),

        minutes: Math.floor(
            (totalSeconds % 3600) / 60
        ),

        seconds: totalSeconds % 60,
    };
}

export default function Countdown({
    target,
}: CountdownProps) {
    const [time, setTime] = useState(
        () => getRemainingTime(target)
    );

    useEffect(() => {
        setTime(getRemainingTime(target));

        const timer = window.setInterval(() => {
            setTime(getRemainingTime(target));
        }, 1000);

        return () => {
            window.clearInterval(timer);
        };
    }, [target]);

    const items = [
        { label: "Hari", value: time.days },
        { label: "Jam", value: time.hours },
        { label: "Menit", value: time.minutes },
        { label: "Detik", value: time.seconds },
    ];

    return (
        <div className="countdown-grid">
            {items.map((item) => (
                <div
                    key={item.label}
                    className="countdown-item"
                >
                    <strong>
                        {String(item.value).padStart(2, "0")}
                    </strong>

                    <span>{item.label}</span>
                </div>
            ))}
        </div>
    );
}