"use client";

import { Briefcase, Users, MapPin, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import Link from "next/link";

export function JobList({ initialJobs }: { initialJobs: any[] }) {
    return (
        <div className="grid grid-cols-1 gap-4">
            {initialJobs.map((job) => (
                <Link
                    key={job.id}
                    href={`/recruiter/jobs/${job.id}`}
                    className="group bg-white/[0.03] border border-white/10 rounded-3xl p-6 hover:bg-white/[0.05] transition-all cursor-pointer block"
                >
                    <div className="flex justify-between items-start">
                        <div className="space-y-1">
                            <h3 className="text-xl font-display font-medium group-hover:text-white transition-colors">{job.title}</h3>
                            <div className="flex items-center gap-4 text-xs text-white/40 font-semibold uppercase tracking-widest">
                                <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                                <span className="flex items-center gap-1"><Briefcase size={14} /> {job.job_type}</span>
                                <span className="flex items-center gap-1"><Clock size={14} /> {formatDistanceToNow(new Date(job.created_at))} ago</span>
                            </div>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                            <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-white">
                                <Users size={14} className="text-white/40" />
                                <span className="text-sm font-medium">{job.applications?.[0]?.count || 0} Applicants</span>
                            </div>
                            <span className={job.is_active ? "text-[10px] text-emerald-500 font-bold uppercase tracking-wider" : "text-[10px] text-rose-500 font-bold uppercase tracking-wider"}>
                                {job.is_active ? "Active" : "Closed"}
                            </span>
                        </div>
                    </div>
                </Link>
            ))}

            {initialJobs.length === 0 && (
                <div className="py-20 text-center border-2 border-dashed border-white/5 rounded-3xl">
                    <p className="text-white/20 font-display">No active roles published yet.</p>
                </div>
            )}
        </div>
    );
}
