import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
    // Resilient Developer Bypass
    const mockRole = request.cookies.get("fairhire_mock_role")?.value;
    if (mockRole && process.env.NODE_ENV === "development") {
        return NextResponse.next({ request });
    }

    let supabaseResponse = NextResponse.next({
        request,
    });

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL || "https://dummy.supabase.co",
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "dummy",
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll();
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value));
                    supabaseResponse = NextResponse.next({
                        request,
                    });
                    cookiesToSet.forEach(({ name, value, options }) =>
                        supabaseResponse.cookies.set(name, value, options)
                    );
                },
            },
        }
    );

    const {
        data: { user },
    } = await supabase.auth.getUser();

    // Protected Route Logic
    const path = request.nextUrl.pathname;

    if (!user && path.startsWith("/dashboard")) {
        const url = request.nextUrl.clone();
        url.pathname = "/login";
        return NextResponse.redirect(url);
    }

    // Role-based redirect logic (if onboarded)
    if (user && path === "/login") {
        const { data: profile } = await supabase
            .from("profiles")
            .select("role, onboarded")
            .eq("id", user.id)
            .single();

        if (profile?.onboarded) {
            const url = request.nextUrl.clone();
            url.pathname = `/dashboard/${profile.role}`;
            return NextResponse.redirect(url);
        } else {
            const url = request.nextUrl.clone();
            url.pathname = "/onboarding";
            return NextResponse.redirect(url);
        }
    }

    return supabaseResponse;
}
