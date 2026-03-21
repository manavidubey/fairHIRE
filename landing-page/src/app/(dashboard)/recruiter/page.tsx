import { createClient } from "@/lib/supabase/server";
import { JobPostDialog } from "@/components/modules/jobs/JobPostDialog";
import { JobList } from "@/components/modules/jobs/JobList";

export default async function RecruiterDashboard() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    const { data: jobs } = await supabase
        .from("jobs")
        .select("*, applications(count)")
        .eq("recruiter_id", user?.id)
        .order("created_at", { ascending: false });

    return (
        <div className="space-y-10">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-4xl font-display font-medium tracking-tight">Recruitment HQ</h1>
                    <p className="text-white/40 uppercase text-xs tracking-widest font-semibold mt-2">Manage your active talent pipelines</p>
                </div>
                <JobPostDialog />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-6">
                    <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Active Roles</p>
                    <p className="text-3xl font-display">{jobs?.length || 0}</p>
                </div>
                <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-6">
                    <p className="text-white/40 text-xs uppercase tracking-widest mb-1">Total Applicants</p>
                    <p className="text-3xl font-display">
                        {jobs?.reduce((acc: number, job: any) => acc + (job.applications?.[0]?.count || 0), 0) || 0}
                    </p>
                </div>
            </div>

            <div className="space-y-4">
                <h2 className="text-xl font-display font-medium">Your Postings</h2>
                <JobList initialJobs={jobs || []} />
            </div>
        </div>
    );
}
