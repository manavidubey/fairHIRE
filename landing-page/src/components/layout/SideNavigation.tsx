"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import {
    Building2, Users, Network, ShieldCheck,
    BarChart4, BrainCircuit, Activity, LineChart,
    LogIn
} from "lucide-react";
import { Logo } from "./Logo";

interface NavItem {
    id: string;
    label: string;
    icon: React.ElementType;
}

const navItems: NavItem[] = [
    { id: "hero", label: "Overview", icon: Building2 },
    { id: "problem", label: "The Problem", icon: Activity },
    { id: "product", label: "Platform", icon: Network },
    { id: "applicant", label: "Applicant Exp", icon: Users },
    { id: "recruiter", label: "Recruiter Exp", icon: Users },
    { id: "fairness", label: "Fair Hiring", icon: ShieldCheck },
    { id: "intelligence", label: "Intelligence", icon: BarChart4 },
    { id: "ai", label: "AI Features", icon: BrainCircuit },
    { id: "differentiators", label: "Why FairHire", icon: LineChart },
];

export function SideNavigation() {
    const [activeSection, setActiveSection] = useState("hero");

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { rootMargin: "-30% 0px -70% 0px" }
        );

        navItems.forEach((item) => {
            const el = document.getElementById(item.id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    const scrollTo = (id: string) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <nav className="fixed left-0 top-0 h-screen w-20 flex flex-col items-center border-r border-white/10 bg-black/40 backdrop-blur-3xl z-40 transition-all duration-500 hover:w-[5.5rem]">
            <div className="py-10 w-full flex justify-center px-2">
                <Logo size={22} className="transition-transform duration-500 hover:rotate-12" />
            </div>

            <div className="flex flex-col gap-8 w-full items-center mt-12">
                {navItems.map((item) => {
                    const isActive = activeSection === item.id;
                    const Icon = item.icon;

                    return (
                        <button
                            key={item.id}
                            onClick={() => scrollTo(item.id)}
                            className="relative group flex items-center justify-center outline-none"
                            aria-label={item.label}
                        >
                            <div
                                className={cn(
                                    "absolute left-0 w-1 rounded-full transition-all duration-500 ease-in-out",
                                    isActive
                                        ? "bg-gradient-to-b from-brand-teal to-brand-moss h-10 opacity-100 shadow-[2px_0_15px_rgba(45,212,191,0.4)]"
                                        : "bg-transparent h-0 opacity-0"
                                )}
                            />
                            <div className={cn(
                                "p-3 rounded-2xl transition-all duration-500 ease-out",
                                isActive ? "bg-white/5 shadow-inner" : "group-hover:bg-white/[0.03]"
                            )}>
                                <Icon
                                    className={cn(
                                        "w-5 h-5 transition-all duration-500 ease-out",
                                        isActive
                                            ? "text-white brightness-125 scale-110 drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]"
                                            : "text-white/40 group-hover:text-white/80 group-hover:scale-110"
                                    )}
                                    strokeWidth={isActive ? 2.5 : 1.5}
                                />
                            </div>

                            {/* Tooltip */}
                            <div className="absolute left-16 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-xl border border-white/10 text-white text-[11px] font-display font-semibold tracking-wider uppercase opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 pointer-events-none whitespace-nowrap z-50 shadow-2xl">
                                {item.label}
                            </div>
                        </button>
                    );
                })}
            </div>

            <div className="mt-auto pb-8">
                <a
                    href="/login"
                    className="relative group flex items-center justify-center outline-none text-white/40 hover:text-white transition-all duration-500"
                    aria-label="Login"
                >
                    <div className="p-3 rounded-2xl hover:bg-white/5 transition-colors duration-500">
                        <LogIn className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </div>
                    <div className="absolute left-16 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-xl border border-white/10 text-white text-[11px] font-display font-semibold tracking-wider uppercase opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 pointer-events-none whitespace-nowrap z-50 shadow-2xl">
                        Gateway
                    </div>
                </a>
            </div>
        </nav>
    );
}
