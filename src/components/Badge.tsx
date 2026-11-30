export const Badge = ({icon, label}: {icon?: React.ReactNode; label: string}) => {
    return (
        <div className="flex flex-row items-center gap-2 border rounded-lg px-2 py-1 text-sm">
            {icon && <div>{icon}</div>}
            <div className="text-nowrap">{label}</div>
        </div>
    );
};
