"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { recruiterOnboardingSchema } from "@/lib/types";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export function RecruiterOnboardingForm() {
    const supabase = createClient();
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [orgs, setOrgs] = useState<any[]>([]);

    useEffect(() => {
        const fetchOrgs = async () => {
            const { data } = await supabase.from("organizations").select("id, name");
            if (data) setOrgs(data);
        };
        fetchOrgs();
    }, [supabase]);

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(recruiterOnboardingSchema)
    });

    const onSubmit = async (data: any) => {
        setLoading(true);
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) return;

        try {
            await supabase.from("profiles").update({
                full_name: data.full_name,
                onboarded: true
            }).eq("id", user.id);

            await supabase.from("recruiter_profiles").insert({
                id: user.id,
                org_id: data.org_id,
                designation: data.designation
            });

            router.push("/dashboard/recruiter");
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
                    placeholder="Jane Smith"
                />
                {errors.full_name && <p className="text-rose-500 text-xs">{errors.full_name.message as string}</p>}
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-white/60">Organization</label>
                <select
                    {...register("org_id")}
                    className="w-full bg-white/[0.05] border border-white/10 rounded-xl py-3 px-4 focus:border-white/20 transition-all outline-none appearance-none"
                >
                    <option value="" className="bg-neutral-900">Select an organization</option>
                    {orgs.map(org => (
                        <option key={org.id} value={org.id} className="bg-neutral-900">{org.name}</option>
                    ))}
                </select>
                {errors.org_id && <p className="text-rose-500 text-xs">{errors.org_id.message as string}</p>}
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-white/60">Designation / Role in Company</label>
                <input
                    {...register("designation")}
                    className="w-full bg-white/[0.05] border border-white/10 rounded-xl py-3 px-4 focus:border-white/20 transition-all outline-none"
                    placeholder="Talent Acquisition Lead"
                />
                {errors.designation && <p className="text-rose-500 text-xs">{errors.designation.message as string}</p>}
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-white text-black font-display font-bold rounded-xl hover:bg-opacity-90 transition-all disabled:opacity-50"
            >
                {loading ? "Joining Organization..." : "Complete Onboarding"}
            </button>
        </form>
    );
}
