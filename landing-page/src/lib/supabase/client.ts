import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
    if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
        const mockRole = document.cookie
            .split("; ")
            .find((row) => row.startsWith("fairhire_mock_role="))
            ?.split("=")[1];

        if (mockRole) {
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
                    signInWithPassword: async () => ({ data: { user: {} }, error: null }),
                },
                from: (table: string) => ({
                    select: () => ({ eq: () => ({ single: async () => ({ data: {}, error: null }) }) }),
                    insert: async () => ({ data: null, error: null }),
                    update: () => ({ eq: async () => ({ data: null, error: null }) }),
                }),
            } as any;
        }
    }

    return createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL || "https://dummy.supabase.co",
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "dummy"
    );
}
