export default function GeneralSection() {
    return (
        <section>
            <div className="border-b border-border py-3 px-5">
                <h1 className="font-medium">General</h1>
                
            </div>
            <section className="p-5">
                <div className="space-y-3">
                    {["Email Alerts", "System Messages", "Weekly Summary"].map((item) => (
                        <label key={item} className="flex items-center gap-3 text-sm">
                        <input type="checkbox" className="w-3 h-3" />
                        <span>{item}</span>
                        </label>
                    ))}
                </div>
            </section>
        </section>
    )
}