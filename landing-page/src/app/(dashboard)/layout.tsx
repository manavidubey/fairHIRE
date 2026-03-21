import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { SideNavigation } from "@/components/layout/SideNavigation";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect("/login");
    }

    const { data: profile } = await supabase
        .from("profiles")
        .select("role, onboarded")
        .eq("id", user.id)
        .single();

    if (!profile?.onboarded) {
        redirect("/onboarding");
    }

    return (
        <main className="flex min-h-screen flex-row bg-background">
            <SideNavigation />
            <div className="flex-1 lg:ml-20 p-8">
                {children}
            </div>
        </main>
    );
}
