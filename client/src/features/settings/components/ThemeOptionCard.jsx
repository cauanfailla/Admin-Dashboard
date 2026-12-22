export default function ThemeOptionCard({ theme, selected, onSelect }) {
    const isDark = theme.id == "dark";

    return (
        <button onClick={onSelect} className={`relative rounded-xl mr-5  p-3 text-left transition ${selected ? "border-blue-500 bg-blue-500/5 ring-2 ring-blue-500/30" : "border-gray-200 hover:border-gray-300 dark:border-gray-700"}`}>
            <div className={`h-20 w-44  rounded-lg p-2 flex gap-2 ${isDark ? "bg-[#161616]" : "bg-gray-100"}`}>
                <div className={`w-6 rounded-md ${isDark ? "bg-[#252525]" : "bg-white"}`}/>
                <div className="flex-1 space-y-2">
                    <div className={`h-3 w-3/4 rounded ${isDark ? "bg-[#252525]" : "bg-gray-300"}`}/>
                    <div className="flex gap-1">
                        <div className={`h-8 flex-1 rounded ${isDark ? "bg-[#252525]" : "bg-white"}`}/>
                        <div className={`h-8 w-8 rounded ${isDark ? "bg-[#252525]" : "bg-white"}`}/>
                    </div>
                </div>
            </div>
            <div className="mt-3 flex items-center justify-between">
                <span className="text-sm font-medium">
                    {theme.label}
                </span>

                {selected && (
                    <span className="text-xs text-blue-500 font-semibold">Active</span>
                )}
            </div>
        </button>
    )
}