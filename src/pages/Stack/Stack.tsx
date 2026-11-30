import { SectionHeader } from "../../components/SectionHeader";
import { StackItem } from "./StackItem";
import {
    Css3,
    Daisyui,
    Html5,
    Inertia,
    Javascript,
    Php,
    Typescript,
    Laravel,
    Livewire,
    Git,
    Github,
    Xampp,
    Composer,
    Lucide,
    FontAwesome,
} from "@thesvg/react";

export const Stack = () => {
    const svgs = [
        <Composer variant="mono" className="w-12 h-12" />,
        <Css3 variant="mono" className="w-12 h-12" />,
        <Daisyui variant="mono" className="w-12 h-12" />,
        <img src="src/assets/svg/figma-mono.svg" alt="" className="w-12 h-12" />,
        <FontAwesome variant="mono" className="w-12 h-12" />,
        <Git variant="mono" className="w-12 h-12" />,
        <Github variant="mono" className="w-12 h-12" />,
        <Html5 variant="mono" className="w-12 h-12" />,
        <Inertia variant="mono" className="w-12 h-12" />,
        <Javascript variant="mono" className="w-12 h-12" />,
        <Laravel variant="mono" className="w-12 h-12" />,
        <Livewire variant="mono" className="w-12 h-12" />,
        <Lucide variant="mono" className="w-12 h-12" />,
        <Php variant="mono" className="w-12 h-12" />,
        <img src="src/assets/svg/python-mono.svg" alt="" className="w-12 h-12" />,
        <img src="src/assets/svg/react-mono.svg" alt="" className="w-12 h-12" />,
        <img src="src/assets/svg/tailwind-css-mono.svg" alt="" className="w-12 h-12" />,
        <Typescript variant="mono" className="w-12 h-12" />,
        <Xampp variant="mono" className="w-12 h-12" />,
    ];

    const texts = [
        "REST APIs",
        "JSON",
        "MVC Architecture",
        "Excel Formulas & Automation",
        "Google Forms",
        "Google Apps Script",
        "Looker Studio",
        "Data Processing & Validation",
        "Eloquent ORM",
        "React Router",
        "Lucide React",
        "PapaParse",
        "QR Code & Barcode Generation",
        "PDF Generation",
    ];

    return (
        <div id="stack" className="flex flex-col items-center justify-center gap-8 w-full h-screen">
            <SectionHeader
                title="My Tech Stack"
                subtitle="Tools & Technologies"
                description="Here are the tools and technologies I use to build and maintain software solutions."
            />

            {/* texts */}
            <div className="flex flex-row flex-wrap gap-2 items-center justify-center w-full max-w-300 text-xs">
                {texts.map((text, index) => (
                    <div key={index} className="text-nowrap px-4 py-2 border rounded-lg">
                        {text}
                    </div>
                ))}
            </div>

            {/* icons / logos */}
            <div className="flex flex-row flex-wrap gap-2 items-center justify-center w-full max-w-300">
                {svgs.map((svg, index) => (
                    <StackItem key={index} item={svg} />
                ))}
            </div>
        </div>
    );
};
