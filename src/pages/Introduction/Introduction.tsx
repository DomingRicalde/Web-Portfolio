import { ArrowDown, Dot, Info } from "lucide-react";
import { useState, type CSSProperties } from "react";
import "./introduction.css";

const ORBITS = [
    {
        name: "inner",
        baseDuration: 18,
        icons: ["laravel", "php", "mysql", "typescript", "react", "python"],
    },
    {
        name: "middle",
        baseDuration: 28,
        icons: ["github", "git", "tailwind", "vue", "livewire", "daisyui"],
    },
    {
        name: "outer",
        baseDuration: 40,
        icons: ["bash", "c++", "html", "googlescript", "fontawesome", "lucide"],
    },
];

/* Tuning knobs */
const SPEED_JITTER = 0.3; // ±30% on rotation duration
const SPACING_JITTER = 0.3; // fraction of one slot an icon may drift
const SIZE_JITTER = 0.15; // ±15% icon size

const rand = (min: number, max: number) => min + Math.random() * (max - min);

const shuffle = <T,>(items: T[]) => {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
};

const buildOrbits = () => {
    const flip = Math.random() < 0.5;

    return ORBITS.map((orbit, orbitIndex) => {
        const icons = shuffle(orbit.icons);
        const step = 360 / icons.length;
        const startAngle = rand(0, 360);
        const clockwise = (orbitIndex % 2 === 0) !== flip;

        return {
            name: orbit.name,
            duration:
                orbit.baseDuration * rand(1 - SPEED_JITTER, 1 + SPEED_JITTER),
            clockwise,
            zoomDuration: rand(6, 14),
            zoomDelay: -rand(0, 10),
            icons: icons.map((icon, i) => {
                const angle =
                    startAngle +
                    step * i +
                    rand(-step * SPACING_JITTER, step * SPACING_JITTER);
                const rad = (angle * Math.PI) / 180;

                return {
                    icon,
                    // position on the circle, as a percentage of the orbit box
                    x: 50 + 50 * Math.cos(rad),
                    y: 50 + 50 * Math.sin(rad),
                    scale: rand(1 - SIZE_JITTER, 1 + SIZE_JITTER),
                    swayDuration: rand(2.4, 4.4),
                    swayDelay: -rand(0, 4),
                    swayAngle: rand(4, 10),
                };
            }),
        };
    });
};

const BackgroundCircles = () => {
    const [orbits] = useState(buildOrbits);

    return (
        <div className="circle-container">
            {orbits.map((orbit) => (
                <div
                    key={orbit.name}
                    className={`orbit orbit-${orbit.name}`}
                    style={
                        {
                            "--spin-duration": `${orbit.duration}s`,
                            "--spin-direction": orbit.clockwise
                                ? "normal"
                                : "reverse",
                            "--counter-direction": orbit.clockwise
                                ? "reverse"
                                : "normal",
                            "--zoom-duration": `${orbit.zoomDuration}s`,
                            "--zoom-delay": `${orbit.zoomDelay}s`,
                        } as CSSProperties
                    }
                >
                    <div className="orbit-track">
                        {orbit.icons.map((item) => (
                            <div
                                key={item.icon}
                                className="icon-slot"
                                style={
                                    {
                                        left: `${item.x}%`,
                                        top: `${item.y}%`,
                                        "--size-scale": item.scale,
                                        "--sway-duration": `${item.swayDuration}s`,
                                        "--sway-delay": `${item.swayDelay}s`,
                                        "--sway-angle": `${item.swayAngle}deg`,
                                    } as CSSProperties
                                }
                            >
                                <div className="icon-upright">
                                    <img
                                        src={`/src/assets/icons/${item.icon}.png`}
                                        alt={item.icon}
                                        className="icon-item"
                                        draggable={false}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export const Introduction = () => {
    return (
        <section className="introduction relative min-h-screen w-full overflow-hidden">
            <BackgroundCircles />

            <div className="hero-content relative z-10 min-h-screen flex flex-col gap-16 items-center justify-center w-full px-6">
                <div className="text-sm uppercase px-2 py-1 flex flex-row items-center border rounded-lg">
                    <Dot className="text-green-500 animate-ping" />
                    <span>Available for Work</span>
                </div>

                <div className="flex flex-col gap-4 items-center">
                    <h1 className="text-2xl text-center w-full">
                        Hello! I’m Doming Ricalde. A Junior Developer
                    </h1>

                    <div className="text-9xl font-black uppercase w-full text-center">
                        Web Developer
                    </div>

                    <p className="text-sm text-gray-500 w-full max-w-6xl text-center">
                        IT professional with experience in software development,
                        administrative operations, personnel data management, IT
                        support, Excel automation, data processing, and business
                        process improvement. Experienced in developing web-based
                        systems, automating data processing and reporting,
                        managing records, troubleshooting technical issues, and
                        improving operational workflows.
                    </p>
                </div>

                <div className="flex flex-row items-center gap-4 justify-center text-sm">
                    <a
                        href="#about"
                        className="px-4 py-2 flex flex-row items-center gap-2 rounded-lg border bg-black text-white border-gray-500 hover:bg-white hover:text-black transition-all duration-300"
                    >
                        <Info size={16} />
                        <span>Learn More</span>
                    </a>

                    <a
                        href="/Doming-Ricalde-CV.pdf"
                        download
                        className="px-4 py-2 flex flex-row items-center gap-2 rounded-lg border bg-white text-black border-gray-500 hover:bg-black hover:text-white transition-all duration-300"
                    >
                        <ArrowDown size={16} />
                        <span>Download CV</span>
                    </a>
                </div>
            </div>
        </section>
    );
};
