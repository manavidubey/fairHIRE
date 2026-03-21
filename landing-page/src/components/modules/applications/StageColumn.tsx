"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { FileText, MoreHorizontal } from "lucide-react";

export function StageColumn({ stage, applications }: { stage: string, applications: any[] }) {
    const supabase = createClient();
    const router = useRouter();

    const updateStage = async (appId: string, nextStage: string) => {
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;

        try {
            // 1. Update Application Stage
            await supabase.from("applications").update({
                current_stage: nextStage,
                updated_at: new Date().toISOString()
            }).eq("id", appId);

            // 2. Log History
            await supabase.from("application_stage_history").insert({
                application_id: appId,
                stage: nextStage,
                changed_by: user.id,
                notes: `Moved to ${nextStage}`
            });

            router.refresh();
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="flex-shrink-0 w-80 space-y-4">
            <div className="flex justify-between items-center px-2">
                <h3 className="text-xs font-bold uppercase tracking-widest text-white/40 flex items-center gap-2">
                    {stage.replace("_", " ")}
                    <span className="bg-white/5 border border-white/10 px-2 py-0.5 rounded-full text-[10px]">{applications.length}</span>
                </h3>
            </div>

            <div className="space-y-3 min-h-[500px] bg-white/[0.01] border border-white/5 rounded-3xl p-3">
                {applications.map((app) => (
                    <div key={app.id} className="bg-white/[0.03] border border-white/10 rounded-2xl p-4 hover:border-white/20 transition-all group">
                        <div className="flex justify-between items-start mb-3">
                            <div className="font-display font-medium text-sm">{app.applicant?.full_name}</div>
                            <button className="text-white/20 hover:text-white"><MoreHorizontal size={14} /></button>
                        </div>

                        <div className="text-[10px] text-white/40 mb-4 line-clamp-1">
                            {app.applicant?.applicant_profile?.skills?.join(" • ")}
                        </div>

                        <div className="flex items-center justify-between">
                            <a
                                href={app.resume_version_url ? `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/applications/${app.resume_version_url}` : "#"}
                                target="_blank"
                                className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-tighter text-brand-teal hover:text-white transition-colors"
                            >
                                <FileText size={12} /> View Resume
                            </a>

                            <div className="relative group/select">
                                <select
                                    onChange={(e) => updateStage(app.id, e.target.value)}
                                    value={stage}
                                    className="bg-transparent text-[10px] font-bold uppercase tracking-tighter text-white/40 hover:text-white outline-none cursor-pointer appearance-none text-right"
                                >
                                    {['applied', 'screening', 'shortlisted', 'interview_1', 'interview_2', 'hr_round', 'offer', 'rejected', 'hired'].map(s => (
                                        <option key={s} value={s} className="bg-neutral-900 text-white">{s.replace("_", " ")}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
