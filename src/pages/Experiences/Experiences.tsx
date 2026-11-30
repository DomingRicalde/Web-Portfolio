import { SectionHeader } from "../../components/SectionHeader";
import { ExperienceSection } from "./ExperienceSection";

const Experience = ({ experience }: { experience: any }) => {
    return (
        <>
            <div className="flex flex-col gap-4 w-full p-4 border rounded-lg">
                {/* header */}
                <div className="flex flex-col gap-2 w-full">
                    {/* top */}
                    <div className="flex flex-row items-center justify-between w-full gap-4">
                        <div className="text-xl font-bold uppercase">
                            {experience.title}
                        </div>
                        <div className="text-sm">{experience.period}</div>
                    </div>

                    {/* company */}
                    <div className="text-sm text-gray-500">
                        {experience.company}
                    </div>
                </div>

                {/* responsibilities */}
                <ul className="list-disc pl-4">
                    {experience.responsibilities.map(
                        (responsibility: string, index: number) => (
                            <li key={index} className="text-sm">
                                {responsibility}
                            </li>
                        ),
                    )}
                </ul>
            </div>
        </>
    );
};

export const Experiences = () => {
    const experiences = [
        {
            title: "Personnel Clerk",
            company:
                "Department of Education (DepEd), Division of Dasmariñas, Cavite",
            period: "June 2026 - Present",
            responsibilities: [
                "Automated payroll form generation by developing an Excel-based payroll generator that uses teachers’ salary grades, employment periods, and applicable National Budget Circular (NBC) salary schedules.",
                "Reduced manual salary computation work by an estimated 25% across 100+ promotion and reclassification cases by automating year-by-year salary calculations based on teacher names, salary grades, and specified start and end years.",
                "Supported leave benefit calculations and budget monitoring covering 1,900+ ECP-related records by creating an Excel-based Leave Monetization Calculator and ECP Budget Tracker.",
                "Organized 150+ appointment documents for systematic storage and retrieval by scanning, classifying, and filing documents in designated storage locations and records boxes.",
            ],
            stack: [
                "Excel",
                "Google Sheets",
                "Google Forms",
                "Google Apps Script",
                "Looker Studio",
                "Data Processing & Validation",
            ],
        },
        {
            title: "IT Support & Web Developer",
            company:
                "Department of Labor and Employment (DOLE), Cavite Provincial Office",
            period: "May 2025 - June 2026",
            responsibilities: [
                "Supported daily front-desk operations by assisting approximately 15–20 clients per day with inquiries and other client concerns. Maintained office computer and printer functionality across an estimated 40–50 devices by providing hardware troubleshooting, technical support, and assistance with repairs and adjustments.",
                "Supported office equipment readiness through quarterly preventive maintenance by setting up and configuring new computers and conducting routine equipment maintenance.",
                "Contributed to the development of the TUPAD All-In-One System (TAIOS) by collaborating with co-interns on a web-based platform for beneficiary management, document generation, and reporting.",
                "Improved beneficiary processing workflows by handling backend development, system reviews, and bug fixes involving beneficiary validation, duplicate detection, barangay official verification, and Palawan payout tracking.",
                "Made TAIOS accessible for operational use by deploying the Laravel application to GoDaddy hosting and configuring its production environment.",
                "Helped reduce officers’ manual workload by an estimated 50% by contributing to frontend development and workflow automation.",
            ],
            stack: [
                "Laravel",
                "Livewire",
                "Tailwind CSS",
                "PHP",
                "MySQL",
                "Excel",
                "DaisyUI",
            ],
        },
    ];

    return (
        <div
            id="experiences"
            className="flex flex-col gap-4 w-full items-center justify-center min-h-screen"
        >
            <SectionHeader
                title="My Journey"
                subtitle="Work Experiences"
                description="Here are some of the professional experiences I've had, showcasing my contributions, responsibilities, and achievements in various roles."
            />

            <div className="flex flex-col gap-4 w-full">
                {experiences.map((exp: any, index: number) => (
                    <ExperienceSection
                        key={index}
                        title={exp.title}
                        company={exp.company}
                        period={exp.period}
                        responsibilities={exp.responsibilities}
                        stack={exp.stack}
                    />
                ))}
            </div>
        </div>
    );
};
