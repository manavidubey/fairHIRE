"use client";

import { MapPin, Briefcase, ChevronRight } from "lucide-react";
import { useState } from "react";
import { ApplyDialog } from "@/components/modules/applications/ApplyDialog";

export function ApplicantJobList({ jobs }: { jobs: any[] }) {
    const [selectedJob, setSelectedJob] = useState<any | null>(null);

    return (
        <div className="grid grid-cols-1 gap-4">
            {jobs.map((job) => (
                <div
                    key={job.id}
                    onClick={() => setSelectedJob(job)}
                    className="group bg-white/[0.03] border border-white/10 rounded-3xl p-6 hover:border-white/20 transition-all cursor-pointer flex justify-between items-center"
                >
                    <div className="space-y-1">
                        <div className="text-xs text-brand-teal font-bold uppercase tracking-widest">{job.org?.name}</div>
                        <h3 className="text-xl font-display font-medium">{job.title}</h3>
                        <div className="flex items-center gap-4 text-xs text-white/30">
                            <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                            <span className="flex items-center gap-1"><Briefcase size={14} /> {job.job_type}</span>
                        </div>
                    </div>
                    <ChevronRight size={20} className="text-white/20 group-hover:text-white transition-all transform group-hover:translate-x-1" />
                </div>
            ))}

            {selectedJob && (
                <ApplyDialog
                    job={selectedJob}
                    onClose={() => setSelectedJob(null)}
                />
            )}
        </div>
    );
}
