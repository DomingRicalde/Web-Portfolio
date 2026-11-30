import { SectionHeader } from "../../components/SectionHeader";
import { ExpertiseCard } from "./ExpertiseCard";

const expertise = [
    {
        title: "Software & Web Development",
        description:
            "Designing and developing web applications using modern technologies to create functional, maintainable, and practical software solutions.",
    },

    {
        title: "Backend Development",
        description:
            "Building application logic, managing server-side operations, implementing validation, and integrating databases using PHP and Laravel.",
    },

    {
        title: "Frontend Development",
        description:
            "Developing interactive, responsive, and user-friendly interfaces using React, JavaScript, TypeScript, HTML, CSS, and modern UI frameworks.",
    },

    {
        title: "Database Management",
        description:
            "Designing database structures, managing records, creating relationships, querying data, and maintaining data integrity using MySQL and SQLite.",
    },

    {
        title: "UI/UX Implementation",
        description:
            "Translating interface designs into functional applications with intuitive navigation, organized layouts, responsive components, and user-focused workflows.",
    },

    {
        title: "Excel Automation",
        description:
            "Automating repetitive spreadsheet tasks, complex calculations, data processing, tracking, and reporting using advanced Excel formulas and tools.",
    },

    {
        title: "Data Management & Analytics",
        description:
            "Organizing, cleaning, validating, consolidating, and analyzing datasets to produce accurate information and meaningful reports.",
    },

    {
        title: "Business Process Automation",
        description:
            "Transforming manual and repetitive workflows into automated processes through software, spreadsheets, data validation, and digital tools.",
    },

    {
        title: "Reporting & Dashboard Development",
        description:
            "Creating tracking systems, dashboards, summaries, and reports that help monitor performance, records, statuses, and operational data.",
    },

    {
        title: "IT Support & Troubleshooting",
        description:
            "Diagnosing and resolving hardware, software, computer, printer, connectivity, and end-user technical issues through practical troubleshooting.",
    },

    {
        title: "Hardware Maintenance",
        description:
            "Performing computer and peripheral setup, basic hardware inspection, preventive maintenance, equipment troubleshooting, and technical upkeep.",
    },

    {
        title: "Technical & End-User Support",
        description:
            "Providing technical assistance to users, addressing common IT concerns, guiding users through solutions, and helping maintain reliable day-to-day operations.",
    },

    {
        title: "HR & Personnel Administration",
        description:
            "Managing employee information, personnel records, appointment processing, employee status monitoring, and administrative HR workflows.",
    },

    {
        title: "Payroll & Compensation Processing",
        description:
            "Handling payroll-related computations, salary adjustments, salary grade and step calculations, promotions, reclassifications, and compensation records.",
    },

    {
        title: "Records & Document Management",
        description:
            "Organizing, digitizing, scanning, filing, verifying, tracking, and maintaining administrative and personnel documents for accurate and accessible records.",
    },

    {
        title: "Administrative Operations",
        description:
            "Supporting daily office operations through document processing, data encoding, report preparation, front desk assistance, coordination, and records maintenance.",
    },

    {
        title: "Software Testing & Debugging",
        description:
            "Testing application functionality, identifying bugs, validating outputs, troubleshooting errors, and ensuring features work as intended.",
    },

    {
        title: "Project Implementation",
        description:
            "Translating requirements into working solutions, planning features, implementing systems, maintaining applications, and refining projects based on user needs.",
    },

    {
        title: "Requirements & Workflow Analysis",
        description:
            "Understanding user needs, analyzing existing workflows, identifying operational problems, and translating requirements into practical technical solutions.",
    },

    {
        title: "Communication & Coordination",
        description:
            "Communicating with users and colleagues, handling inquiries, providing assistance, preparing correspondence, and coordinating administrative and technical tasks.",
    },

    {
        title: "Analytical Problem-Solving",
        description:
            "Approaching technical and operational challenges logically, identifying root causes, evaluating possible solutions, and finding practical ways to improve efficiency and accuracy.",
    },

    {
        title: "Continuous Learning & Adaptability",
        description:
            "Adapting to new technologies, learning unfamiliar tools, exploring modern development practices, and continuously improving technical and professional capabilities.",
    },
];

export const Expertise = () => {
    return (
        <div
            id="expertise"
            className="flex flex-col items-center justify-center gap-8 h-screen"
        >
            <SectionHeader
                title="My Expertise"
                subtitle="What I'm Offering"
                description="I specialize in software development, data management, automation, and technical support, with a focus on creating practical solutions and improving processes through technology."
            />

            <div className="flex flex-row items-center overflow-auto max-h-sm gap-4 w-full scrollbar-none">
                {expertise.map((card, index) => (
                    <ExpertiseCard
                        key={index}
                        title={card.title}
                        description={card.description}
                        index={index + 1}
                    />
                ))}
            </div>
        </div>
    );
};
