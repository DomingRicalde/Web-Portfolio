const Project = ({
    title,
    descriptions,
}: {
    title: string;
    descriptions: string[];
}) => {
    return (
        <div className="flex flex-col gap-4 w-full p-4 border rounded-lg">
            <div className="text-xl font-bold uppercase">{title}</div>
            <ul className="list-disc pl-4">
                {descriptions.map((description: string, index: number) => (
                    <li key={index}>{description}</li>
                ))}
            </ul>
        </div>
    );
};

export const Projects = () => {
    const projects = [
        {
            title: "TUPAD All-In-One System (TAIOS)",
            descriptions: [
                "Supported the processing of 45,000+ beneficiary records across approximately 150 TUPAD projects by developing and maintaining backend functionality for the web-based beneficiary management system.",
                "Improved duplicate identification across inconsistent name formats by implementing name-based detection that checks for potentially matching beneficiaries when first, middle, and last names appear in different positions.",
                "Strengthened beneficiary validation by developing logic to flag names appearing more than once within the same year and identify barangay officials for verification during project processing.",
                "Enabled tracking of beneficiaries assigned Palawan withdrawal codes by implementing Palawan Caravan / Palawan Pera Padala tracking functionality.",
                "Supported document and report generation by contributing to automated creation of reports, contracts, payrolls, and TUPAD IDs with QR codes containing beneficiary details.",
                "Fixed 5 bugs and refined backend functionality to improve data accuracy and streamline beneficiary processing.",
            ],
        },
        {
            title: "iTrack - Capstone Project",
            descriptions: [
                "Contributed to the development of a web-based requirements submission and tracking system for graduate school instructors by collaborating with a four-member team to implement document submission, validation, and electronic-signature-based verification.",
                "Established the initial application foundation by setting up the Laravel project and creating the initial database structure.",
                "Supported account and document management by developing backend functionality for account management, file management, account logging, and submitted-document organization.",
                "Contributed to the user interface and document review process by developing frontend layouts and assisting with the review workflow.",
                "Made the application accessible through GoDaddy hosting by deploying the Laravel-based iTrack application and configuring its production environment.",
            ],
        },
    ];

    return (
        <div id="projects" className="flex flex-col gap-4 w-full min-h-screen justify-center items-center">
            <h1 className="text-2xl font-bold uppercase w-full">
                Technical Projects
            </h1>
            <div className="flex flex-col gap-4 w-full">
                {projects.map((project: any, index: number) => (
                    <Project
                        key={index}
                        title={project.title}
                        descriptions={project.descriptions}
                    />
                ))}
            </div>
        </div>
    );
};
