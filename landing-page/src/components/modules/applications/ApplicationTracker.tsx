"use client";

import { CheckCircle2, CircleDashed, ArrowRight } from "lucide-react";

export function ApplicationTracker({ applications }: { applications: any[] }) {
    if (applications.length === 0) {
        return (
            <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-10 text-center">
                <p className="text-white/20">You haven't applied to any roles yet.</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {applications.map((app) => (
                <div key={app.id} className="bg-white/[0.03] border border-white/10 rounded-3xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 group">
                    <div>
                        <h3 className="text-lg font-display font-medium">{app.job?.title}</h3>
                        <p className="text-sm text-white/40">{app.job?.org?.name}</p>
                    </div>

                    <div className="flex items-center gap-8 flex-1 justify-end">
                        <div className="flex flex-col items-end">
                            <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest mb-1">Current Status</span>
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium capitalize text-white">{app.current_stage.replace("_", " ")}</span>
                                <div className="flex items-center gap-1">
                                    {[1, 2, 3, 4, 5].map((s) => (
                                        <div key={s} className={`w-1.5 h-1.5 rounded-full ${s <= 2 ? 'bg-brand-teal' : 'bg-white/10'}`} />
                                    ))}
                                </div>
                            </div>
                        </div>
                        <button className="p-3 bg-white/5 border border-white/10 rounded-2xl group-hover:bg-white text-white group-hover:text-black transition-all">
                            <ArrowRight size={20} />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}
