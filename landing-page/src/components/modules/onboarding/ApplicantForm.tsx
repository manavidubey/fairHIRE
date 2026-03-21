"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { applicantOnboardingSchema } from "@/lib/types";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function ApplicantOnboardingForm() {
    const supabase = createClient();
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(applicantOnboardingSchema)
    });

    const onSubmit = async (data: any) => {
        setLoading(true);
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) return;

        try {
            // 1. Update Profile
            await supabase.from("profiles").update({
                full_name: data.full_name,
                onboarded: true
            }).eq("id", user.id);

            // 2. Create Applicant Profile
            await supabase.from("applicant_profiles").insert({
                id: user.id,
                bio: data.bio,
                experience_years: data.experience_years,
                skills: data.skills
            });

            router.push("/dashboard/applicant");
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
                <label className="text-sm font-medium text-white/60">Full Name</label>
                <input
                    {...register("full_name")}
                    className="w-full bg-white/[0.05] border border-white/10 rounded-xl py-3 px-4 focus:border-white/20 transition-all outline-none"
                    placeholder="John Doe"
                />
                {errors.full_name && <p className="text-rose-500 text-xs">{errors.full_name.message as string}</p>}
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-white/60">Professional Bio</label>
                <textarea
                    {...register("bio")}
                    className="w-full bg-white/[0.05] border border-white/10 rounded-xl py-3 px-4 focus:border-white/20 transition-all outline-none min-h-[100px]"
                    placeholder="Tell us about your background..."
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-white/60">Years of Experience</label>
                    <input
                        type="number"
                        {...register("experience_years")}
                        className="w-full bg-white/[0.05] border border-white/10 rounded-xl py-3 px-4 focus:border-white/20 transition-all outline-none"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium text-white/60">Skills (Comma separated)</label>
                    <input
                        {...register("skills")}
                        className="w-full bg-white/[0.05] border border-white/10 rounded-xl py-3 px-4 focus:border-white/20 transition-all outline-none"
                        placeholder="React, TypeScript, UI Design"
                    />
                </div>
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-white text-black font-display font-bold rounded-xl hover:bg-opacity-90 transition-all disabled:opacity-50"
            >
                {loading ? "Completing Profile..." : "Complete Onboarding"}
            </button>
        </form>
    );
}
