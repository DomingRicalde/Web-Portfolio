import { ArrowDown, Dot, Info } from "lucide-react";

export const Introduction = () => {
    return (
        <div className="h-screen flex flex-col gap-16 items-center justify-center w-full">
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
                <p className="text-sm text-gray-500 w-full max-w-6xl text-wrap text-center">
                    IT professional with experience in software development,
                    administrative operations, personnel data management, IT
                    support, Excel automation, data processing, and business
                    process improvement. Experienced in developing web-based
                    systems, automating data processing and reporting, managing
                    records, troubleshooting technical issues, and improving
                    operational workflows.
                </p>
            </div>

            <div className="flex flex-row items-center gap-4 justify-center text-sm">
                <a
                    href=""
                    className="px-4 py-2 flex flex-row items-center gap-2 rounded-lg border bg-black text-white border-gray-500 hover:bg-white hover:text-black transition-all duration-300"
                >
                    <Info size={16} />
                    <span>Learn More</span>
                </a>
                <a
                    href=""
                    className="px-4 py-2 flex flex-row items-center gap-2 rounded-lg border bg-white text-black border-gray-500 hover:bg-black hover:text-white transition-all duration-300"
                >
                    <ArrowDown size={16} />
                    <span>Download CV</span>
                </a>
            </div>
        </div>
    );
};
