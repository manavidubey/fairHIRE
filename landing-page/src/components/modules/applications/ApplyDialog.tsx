"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Upload, FileText, CheckCircle } from "lucide-react";

export function ApplyDialog({ job, onClose }: { job: any, onClose: () => void }) {
    const supabase = createClient();
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [resumeFile, setResumeFile] = useState<File | null>(null);

    const handleApply = async () => {
        setLoading(true);
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;

        try {
            let resumeUrl = null;

            // 1. Upload Resume to Supabase Storage
            if (resumeFile) {
                const path = `resumes/${user.id}/${Date.now()}-${resumeFile.name}`;
                const { data: uploadData, error: uploadError } = await supabase.storage
                    .from("applications")
                    .upload(path, resumeFile);

                if (uploadError) throw uploadError;
                resumeUrl = path;
            }

            // 2. Submit Application
            await supabase.from("applications").insert({
                job_id: job.id,
                applicant_id: user.id,
                resume_version_url: resumeUrl,
                cover_letter: "Default application from platform"
            });

            setSubmitted(true);
            setTimeout(() => {
                onClose();
            }, 2000);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />
            <div className="relative w-full max-w-lg bg-[#121417] border border-white/10 rounded-3xl p-8 shadow-2xl">
                {!submitted ? (
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-2xl font-display font-medium mb-1">Apply for {job.title}</h2>
                            <p className="text-white/40 text-sm">{job.org?.name} • {job.location}</p>
                        </div>

                        <div className="space-y-4">
                            <label className="text-xs font-bold uppercase tracking-widest text-white/40">Resume (PDF)</label>
                            <label className="w-full h-32 border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-white/[0.02] transition-all">
                                <input
                                    type="file"
                                    className="hidden"
                                    accept=".pdf"
                                    onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                                />
                                {resumeFile ? (
                                    <>
                                        <FileText size={24} className="text-brand-teal" />
                                        <span className="text-sm font-medium">{resumeFile.name}</span>
                                    </>
                                ) : (
                                    <>
                                        <Upload size={24} className="text-white/20" />
                                        <span className="text-sm text-white/40">Drop your resume here</span>
                                    </>
                                )}
                            </label>
                        </div>

                        <div className="flex gap-4">
                            <button
                                onClick={onClose}
                                className="flex-1 py-4 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white/5 transition-all"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleApply}
                                disabled={loading || !resumeFile}
                                className="flex-1 py-4 bg-white text-black font-display font-bold rounded-xl hover:bg-opacity-90 transition-all disabled:opacity-50"
                            >
                                {loading ? "Processing..." : "Submit Application"}
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="py-12 text-center space-y-4">
                        <div className="w-16 h-16 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
                            <CheckCircle size={32} />
                        </div>
                        <h2 className="text-2xl font-display font-medium">Application Sent!</h2>
                        <p className="text-white/40">Good luck! You can track progress in your dashboard.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
