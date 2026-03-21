import { ShieldCheck, BarChart3, Users, Settings } from "lucide-react";

export default function AdminDashboard() {
    return (
        <div className="space-y-10">
            <div>
                <h1 className="text-4xl font-display font-medium tracking-tight">System Control</h1>
                <p className="text-white/40 uppercase text-xs tracking-widest font-semibold mt-2">Organizational Fairness & Platform Oversight</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: "System Status", value: "Operational", icon: ShieldCheck, color: "text-emerald-500" },
                    { label: "Total Users", value: "1,284", icon: Users, color: "text-brand-teal" },
                    { label: "Active Jobs", value: "432", icon: BarChart3, color: "text-amber-500" },
                    { label: "Platform Health", value: "99.9%", icon: Settings, color: "text-white/40" },
                ].map((stat) => (
                    <div key={stat.label} className="bg-white/[0.03] border border-white/10 rounded-3xl p-6">
                        <div className="flex justify-between items-start mb-4">
                            <stat.icon size={20} className={stat.color} />
                        </div>
                        <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold">{stat.label}</p>
                        <p className="text-2xl font-display mt-1">{stat.value}</p>
                    </div>
                ))}
            </div>

            <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-10 text-center">
                <h2 className="text-xl font-display font-medium mb-2">Bias Auditing & Metrics</h2>
                <p className="text-white/40 text-sm max-w-md mx-auto">The administrative oversight module is ready for integration with your matching and anonymization engines.</p>
            </div>
        </div>
    );
}
