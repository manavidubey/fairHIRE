import { createClient } from "@/lib/supabase/server";
import { ApplicantJobList } from "@/components/modules/jobs/ApplicantJobList";
import { ApplicationTracker } from "@/components/modules/applications/ApplicationTracker";

export default async function ApplicantDashboard() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    const { data: applications } = await supabase
        .from("applications")
        .select("*, job:jobs(*, org:organizations(name))")
        .eq("applicant_id", user?.id)
        .order("updated_at", { ascending: false });

    const { data: availableJobs } = await supabase
        .from("jobs")
        .select("*, org:organizations(name)")
        .eq("is_active", true)
        .limit(10);

    return (
        <div className="space-y-12">
            <div>
                <h1 className="text-4xl font-display font-medium tracking-tight">Applicant Dashboard</h1>
                <p className="text-white/40 uppercase text-xs tracking-widest font-semibold mt-2">Track and manage your career pivot</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 space-y-8">
                    <section>
                        <h2 className="text-xl font-display font-medium mb-4">Active Applications</h2>
                        <ApplicationTracker applications={applications || []} />
                    </section>

                    <section>
                        <h2 className="text-xl font-display font-medium mb-4">Recommended for You</h2>
                        <ApplicantJobList jobs={availableJobs || []} />
                    </section>
                </div>

                <div className="space-y-6">
                    <div className="bg-gradient-to-br from-brand-teal/20 to-transparent border border-white/10 rounded-3xl p-8">
                        <h3 className="text-lg font-display font-medium mb-2">Resume Optimization</h3>
                        <p className="text-sm text-white/60 mb-6 leading-relaxed">Our AI found 3 areas to improve your match score for Cloud Architect roles.</p>
                        <button className="w-full py-3 bg-white/5 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all">Review Insights</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
