import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createClient() {
    const cookieStore = await cookies();

    // Resilient Developer Bypass
    const mockRole = cookieStore.get("fairhire_mock_role")?.value;
    if (mockRole && process.env.NODE_ENV === "development") {
        // Return a mock object that satisfies the Supabase Client type for basic auth checks
        return {
            auth: {
                getUser: async () => ({
                    data: {
                        user: {
                            id: "00000000-0000-0000-0000-000000000000",
                            email: `demo.${mockRole}@example.com`,
                            user_metadata: { role: mockRole, full_name: `Mock ${mockRole}` }
                        }
                    },
                    error: null
                }),
            },
            from: (table: string) => {
                // Fallback for profiles check in middleware
                if (table === "profiles") {
                    return {
                        select: () => ({
                            eq: () => ({
                                single: async () => ({
                                    data: { role: mockRole, onboarded: true },
                                    error: null
                                })
                            })
                        })
                    }
                }
                // Real Supabase client for other tables if needed, or return empty
                return { select: () => ({ eq: () => ({ single: async () => ({ data: null, error: null }) }) }) }
            }
        } as any;
    }

    return createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL || "https://dummy.supabase.co",
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "dummy",
        {
            cookies: {
                getAll() {
                    return cookieStore.getAll();
                },
                setAll(cookiesToSet) {
                    try {
                        cookiesToSet.forEach(({ name, value, options }) =>
                            cookieStore.set(name, value, options)
                        );
                    } catch {
                        // The `setAll` method was called from a Server Component.
                    }
                },
            },
        }
    );
}
