"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { JobPostForm } from "./JobPostForm";

export function JobPostDialog() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="flex items-center gap-2 px-6 py-3 bg-white text-black font-display font-bold rounded-2xl hover:bg-opacity-90 transition-all"
            >
                <Plus size={20} />
                <span>Post New Role</span>
            </button>

            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
                    <div className="relative w-full max-w-xl bg-[#121417] border border-white/10 rounded-3xl p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-display font-medium">New Job Posting</h2>
                            <button onClick={() => setIsOpen(false)} className="text-white/40 hover:text-white">&times;</button>
                        </div>
                        <JobPostForm onSuccess={() => setIsOpen(false)} />
                    </div>
                </div>
            )}
        </>
    );
}
