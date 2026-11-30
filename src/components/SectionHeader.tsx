export const SectionHeader = ({
    title,
    subtitle,
    description,
}: {
    title: string;
    subtitle: string;
    description: string;
}) => {
    return (
        <div className="flex flex-row items-end w-full gap-4 justify-between">
            {/* left */}
            <div className="flex flex-col gap-2 items-start w-full">
                {/* top */}
                <div className="flex flex-row gap-2 items-center">
                    <div className="border w-12.5 border-black"></div>
                    <p className="text-xs text-nowrap text-black uppercase">
                        {title}
                    </p>
                </div>

                {/* bottom */}
                <div className="text-6xl uppercase text-black">{subtitle}</div>
            </div>

            {/* right */}
            <p className="text-lg font-thin text-gray-500 text-right w-full">
                {description}
            </p>
        </div>
    );
};
