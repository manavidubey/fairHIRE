"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { jobSchema } from "@/lib/types";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function JobPostForm({ onSuccess }: { onSuccess: () => void }) {
    const supabase = createClient();
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(jobSchema)
    });

    const onSubmit = async (data: any) => {
        setLoading(true);
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) return;

        try {
            // Get recruiter profile to find org_id
            const { data: profile } = await supabase
                .from("recruiter_profiles")
                .select("org_id")
                .eq("id", user.id)
                .single();

            if (!profile?.org_id) throw new Error("No organization found");

            await supabase.from("jobs").insert({
                ...data,
                recruiter_id: user.id,
                org_id: profile.org_id
            });

            onSuccess();
            router.refresh();
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
            <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-widest text-white/40">Job Title</label>
                <input
                    {...register("title")}
                    className="w-full bg-white/[0.05] border border-white/10 rounded-xl py-3 px-4 outline-none focus:border-white/20 transition-all text-sm"
                    placeholder="Senior Full Stack Engineer"
                />
            </div>

            <div className="space-y-1">
                <label className="text-xs font-semibold uppercase tracking-widest text-white/40">Job Description</label>
                <textarea
                    {...register("description")}
                    className="w-full bg-white/[0.05] border border-white/10 rounded-xl py-3 px-4 outline-none focus:border-white/20 transition-all text-sm min-h-[150px]"
                    placeholder="Detail the role, requirements, and mission..."
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase tracking-widest text-white/40">Type</label>
                    <select
                        {...register("job_type")}
                        className="w-full bg-white/[0.05] border border-white/10 rounded-xl py-3 px-4 outline-none focus:border-white/20 transition-all text-sm appearance-none"
                    >
                        <option value="full-time" className="bg-neutral-900">Full-time</option>
                        <option value="part-time" className="bg-neutral-900">Part-time</option>
                        <option value="contract" className="bg-neutral-900">Contract</option>
                        <option value="internship" className="bg-neutral-900">Internship</option>
                    </select>
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-semibold uppercase tracking-widest text-white/40">Location</label>
                    <input
                        {...register("location")}
                        className="w-full bg-white/[0.05] border border-white/10 rounded-xl py-3 px-4 outline-none focus:border-white/20 transition-all text-sm"
                        placeholder="Remote / New York"
                    />
                </div>
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-white text-black font-display font-bold rounded-xl hover:bg-opacity-90 transition-all disabled:opacity-50 mt-4"
            >
                {loading ? "Publishing..." : "Launch Job Posting"}
            </button>
        </form>
    );
}
