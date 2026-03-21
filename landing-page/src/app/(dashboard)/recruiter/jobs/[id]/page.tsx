import { createClient } from "@/lib/supabase/server";
import { StageColumn } from "@/components/modules/applications/StageColumn";

export default async function JobApplicationsPage({ params }: { params: { id: string } }) {
    const supabase = await createClient();
    const { id: jobId } = await params;

    const { data: job } = await supabase
        .from("jobs")
        .select("*, org:organizations(name)")
        .eq("id", jobId)
        .single();

    const { data: applications } = await supabase
        .from("applications")
        .select("*, applicant:profiles!applicant_id(*, applicant_profile:applicant_profiles(*))")
        .eq("job_id", jobId);

    const stages = [
        'applied', 'screening', 'shortlisted', 'interview_1',
        'interview_2', 'hr_round', 'offer', 'rejected', 'hired'
    ];

    return (
        <div className="space-y-10">
            <div>
                <h1 className="text-3xl font-display font-medium tracking-tight">Managing: {job?.title}</h1>
                <p className="text-white/40 uppercase text-xs tracking-widest font-semibold mt-2">{job?.org?.name} • Pipeline Overview</p>
            </div>

            <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide">
                {stages.map((stage) => (
                    <StageColumn
                        key={stage}
                        stage={stage}
                        applications={applications?.filter((a: any) => a.current_stage === stage) || []}
                    />
                ))}
            </div>
        </div>
    );
}
