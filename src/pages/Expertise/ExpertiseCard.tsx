export const ExpertiseCard = ({ title, description, index }: { title: string; description: string, index: number }) => {
  return (
    <div className="flex flex-col gap-4 p-4 border border-gray-400 h-full min-w-sm">
        {/* <img src="https://placehold.co/300" alt="" /> */}
        <div className="text-xl uppercase font-bold">{title}</div>
        <div className="text-sm font-thin text-justify h-full">{description}</div>
        <div className="text-8xl text-end font-bold text-gray-300">{index.toString().padStart(2, '0')}</div>
    </div>
  )
}
