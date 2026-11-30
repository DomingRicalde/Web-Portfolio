import { useState } from "react";

export const Navigation = () => {
    const navItems = [
        "Home",
        "Experiences",
        "Projects",
        "Skills",
        "Educations",
        "Certifications",
        "Contact",
    ];

    const [buttonCollapsed, setButtonCollapsed] = useState(true);

    return (
        <>
            <nav className="fixed top-0 w-full z-1 flex flex-row gap-4 uppercase items-center justify-center p-4">
                {navItems.map((item, index) => (
                    <a href={`#${item.toLowerCase()}`} key={index} className="uppercase text-sm font-bold text-gray-800 hover:text-gray-100 transition-all">
                        {item}
                    </a>
                ))}
            </nav>
        </>
    );
};
