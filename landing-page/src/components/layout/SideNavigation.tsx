"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import {
    Building2, Users, Network, ShieldCheck,
    BarChart4, BrainCircuit, Activity, LineChart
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
        <nav className="fixed left-0 top-0 h-screen w-20 flex flex-col items-center border-r border-border bg-background/80 backdrop-blur-md z-40">
            <div className="py-8 w-full flex justify-center px-2">
                <Logo size={18} />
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
                                    "absolute left-0 w-1 rounded-r-md transition-all duration-300 ease-out",
                                    isActive ? "bg-brand-teal h-8 opacity-100 shadow-[0_0_12px_rgba(45,212,191,0.6)]" : "bg-transparent h-4 opacity-0"
                                )}
                            />
                            <Icon
                                className={cn(
                                    "w-5 h-5 transition-all duration-300 ease-out",
                                    isActive
                                        ? "text-foreground scale-110"
                                        : "text-muted hover:text-foreground/80 hover:scale-105"
                                )}
                            />

                            {/* Tooltip */}
                            <div className="absolute left-14 px-3 py-1.5 rounded-md bg-foreground text-background text-xs font-medium opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none whitespace-nowrap z-50">
                                {item.label}
                            </div>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
}
