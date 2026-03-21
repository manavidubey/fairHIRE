import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { ApplicantOnboardingForm } from "@/components/modules/onboarding/ApplicantForm";
import { RecruiterOnboardingForm } from "@/components/modules/onboarding/RecruiterForm";

export default async function OnboardingPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) redirect("/login");

    const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

    if (profile?.onboarded) {
        redirect(`/dashboard/${profile.role}`);
    }

    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-2xl bg-white/[0.03] border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
                <h1 className="text-3xl font-display font-medium mb-2 tracking-tight">Complete your profile</h1>
                <p className="text-white/40 mb-8 uppercase text-xs tracking-widest font-semibold font-display">
                    Personalizing your {profile?.role} experience
                </p>

                {profile?.role === "applicant" && <ApplicantOnboardingForm />}
                {profile?.role === "recruiter" && <RecruiterOnboardingForm />}
                {/* Admin onboarding is typically minimal or handled via invites */}
            </div>
        </div>
    );
}
