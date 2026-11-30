export const ExperienceSection = (
    { title, company, period, responsibilities, stack }: { title: string; company: string; period: string; responsibilities: string[]; stack: string[] }
) => {
    return (
        <div className="flex flex-row items-start gap-8 py-12 rounded-lg w-full">
            {/* date */}
            <div className="text-4xl font-semibold text-gray-500 uppercase w-1/4">{period}</div>

            {/* content */}
            <div className="flex flex-col gap-2 items-start border rounded-lg border-gray-300 shadow-lg p-4 w-3/4">
                <h1 className="text-lg font-bold">{title}</h1>
                <p className="text-xs text-gray-500">
                    {company}
                </p>
                <ul className="list-disc pl-4 text-sm text-gray-500 font-thin">
                    {responsibilities.map((resp, index) => (
                        <li key={index}>
                            {resp}
                        </li>
                    ))}
                </ul>

                <div className="flex flex-row items-center gap-2 w-full">
                    {stack.map((tech, index) => (
                        <div key={index} className="text-nowrap px-2 py-1 border border-gray-300 text-xs">
                            {tech}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
