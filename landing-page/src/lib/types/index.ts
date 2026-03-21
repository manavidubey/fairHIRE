import { z } from "zod";

export type UserRole = "applicant" | "recruiter" | "admin";

export interface Profile {
    id: string;
    full_name: string | null;
    avatar_url: string | null;
    role: UserRole | null;
    onboarded: boolean;
    created_at: string;
}

export const applicantOnboardingSchema = z.object({
    full_name: z.string().min(2, "Name must be at least 2 characters"),
    bio: z.string().optional(),
    experience_years: z.coerce.number().min(0),
    skills: z.string().transform((val) => val.split(",").map((s) => s.trim())),
});

export const recruiterOnboardingSchema = z.object({
    full_name: z.string().min(2, "Name must be at least 2 characters"),
    org_id: z.string().uuid("Please select an organization"),
    designation: z.string().min(2, "Designation is required"),
});

export const jobSchema = z.object({
    title: z.string().min(2, "Title is required"),
    description: z.string().min(10, "Description is too short"),
    location: z.string().optional(),
    salary_range: z.string().optional(),
    job_type: z.enum(["full-time", "part-time", "contract", "internship"]),
});
