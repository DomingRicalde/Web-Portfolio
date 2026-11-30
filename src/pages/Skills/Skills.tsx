import { useState } from "react";

export const Skills = () => {
    const technicalSkills = [
        {
            category: "Programming & Web Development",
            skills: [
                "PHP",
                "Laravel",
                "JavaScript",
                "React",
                "TypeScript",
                "HTML5",
                "CSS3",
                "Tailwind CSS",
                "Inertia.js",
                "MVC Architecture",
                "CRUD Development",
                "REST APIs",
            ],
        },
        {
            category: "Database Management",
            skills: [
                "MySQL",
                "SQLite",
                "Database Design",
                "Database Migrations",
                "Eloquent ORM",
                "Data Validation",
                "Database Queries",
                "Data Integrity",
            ],
        },
        {
            category: "Excel & Data Automation",
            skills: [
                "Advanced Microsoft Excel",
                "Dynamic Array Formulas",
                "XLOOKUP",
                "INDEX/MATCH",
                "FILTER",
                "SORT",
                "UNIQUE",
                "COUNTIFS",
                "SUMIFS",
                "SUMPRODUCT",
                "LET",
                "INDIRECT",
                "PivotTables",
                "Dashboard Development",
                "Spreadsheet Automation",
                "Data Cleaning",
                "Data Consolidation",
                "Data Reconciliation",
                "Reporting",
            ],
        },
        {
            category: "IT Support",
            skills: [
                "    Hardware and Software Troubleshooting",
                "Computer Setup",
                "Printer Support",
                "Network and Wi-Fi Troubleshooting",
                "Software Installation",
                "Preventive Maintenance",
                "First-Level IT Support",
                "End-User Support",
            ],
        },
        {
            category: "Business & Administrative Operations",
            skills: [
                "Personnel Records Management",
                "HR Administrative Support",
                "Appointment Processing",
                "Payroll Preparation",
                "Salary Computation",
                "Document Processing",
                "Records Management",
                "Data Entry and Validation",
                "Report Preparation",
                "Front Desk Assistance",
            ],
        },
        {
            category: "Automation & Process Improvement",
            skills: [
                "Workflow Automation",
                "Business Process Analysis",
                "Process Improvement",
                "Data Processing Automation",
                "Automated Reporting",
                "Document Generation",
                "Data Validation",
                "Workflow Optimization",
            ],
        },
        {
            category: "Tools",
            skills: [
                "Visual Studio Code",
                "Git",
                "GitHub",
                "XAMPP",
                "Composer",
                "Figma",
            ],
        },
        {
            category: "Professional Skills",
            skills: [
                "Analytical Thinking",
                "Problem-Solving",
                "Attention to Detail",
                "Adaptability",
                "Initiative",
                "Communication",
                "Organization",
                "Time Management",
                "Independent Learning",
                "Collaboration",
                "Resourcefulness",
            ],
        },
    ];

    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    return (
        <div id="skills" className="flex h-screen w-full flex-col gap-4 p-4">
            <h1 className="text-2xl uppercase font-bold">Technical Skills</h1>

            <div className="flex flex-row items-start gap-4 h-full">
                {/* category */}
                <div className="flex flex-col gap-2 min-w-1/4 justify-start h-full">
                    {technicalSkills.map((skillCategory: any, index: number) => (
                        <button onClick={() => setSelectedCategory(skillCategory.category)} key={index} className="px-4 py-2 border rounded-lg text-lg font-bold text-start hover:bg-bray-100 hover:shadow-lg transition-all cursor-pointer">
                            {skillCategory.category}
                        </button>
                    ))}
                </div>

                {/* skills */}
                <div className="flex flex-col gap-4 grow h-full p-4">
                    {selectedCategory ? (
                        <div>
                            <h2 className="text-xl font-bold">{selectedCategory}</h2>
                            <ul className="list-disc list-inside">
                                {technicalSkills
                                    .find((skillCategory) => skillCategory.category === selectedCategory)
                                    ?.skills.map((skill: string, index: number) => (
                                        <li key={index}>{skill}</li>
                                    ))}
                            </ul>
                        </div>
                    ) : (
                        <div>
                            <h2 className="text-xl font-bold">Select a Category</h2>
                            <p className="text-gray-500">Click on a category to view its skills.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
