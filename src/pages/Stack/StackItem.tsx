export const StackItem = ({ item }: { item: React.ReactNode }) => {
    return (
        <>
            <div className="flex items-center justify-center w-24 h-24 hover:scale-110 transition-all duration-200">
                {item}
            </div>
        </>
    );
};

