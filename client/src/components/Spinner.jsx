export default function Spinner() {
    return (
        <div className="flex-1 min-h-[300px] flex flex-col items-center justify-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-t-[#0477bf]" />
        </div>
    )
}