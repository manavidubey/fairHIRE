"use client";

import React, { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { User, Briefcase, ShieldCheck, ArrowRight, Lock, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { Logo } from "../layout/Logo";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

const cards = [
    {
        id: "applicant",
        title: "Applicant",
        subtitle: "The future of inclusive opportunity.",
        icon: User,
        color: "bg-gradient-to-br from-[#1a4b5e]/90 to-[#0d2a35]/95",
        hoverColor: "hover:from-[#1e586e] hover:to-[#0f303d]",
        accent: "text-[#FDE047]",
        description: "Experience bias-free hiring with AI-driven interview feedback and personalized career mapping.",
    },
    {
        id: "recruiter",
        title: "Recruiter",
        subtitle: "Human insight, augmented by data.",
        icon: Briefcase,
        color: "bg-gradient-to-br from-[#305040]/90 to-[#1a2d24]/95",
        hoverColor: "hover:from-[#3a614d] hover:to-[#1f362b]",
        accent: "text-[#FDE047]",
        description: "Scale your recruitment with intelligent matching and high-fidelity candidate transparency.",
    },
    {
        id: "admin",
        title: "Admin / TA",
        subtitle: "The engine of organizational fairness.",
        icon: ShieldCheck,
        color: "bg-gradient-to-br from-[#92400E]/90 to-[#451A03]/95",
        hoverColor: "hover:from-[#a1511a] hover:to-[#5c2505]",
        accent: "text-[#FBBF24]",
        description: "Lead your organization with system-wide bias auditing and workforce leadership analytics.",
    },
];

export function LoginGateway() {
    const [hoveredRole, setHoveredRole] = useState<string | null>(null);
    const [activeRole, setActiveRole] = useState<string | null>(null);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const containerRef = useRef<HTMLDivElement>(null);
    const supabase = createClient();
    const router = useRouter();

    useEffect(() => {
        // Initial entrance animation
        gsap.from(".login-panel", {
            x: 100,
            opacity: 0,
            stagger: 0.1,
            duration: 1,
            ease: "power4.out",
            onComplete: () => {
                gsap.set(".login-panel", { clearProps: "x" });
            }
        });

        // Set random initial positions to avoid hydration mismatch
        gsap.set(".particle", {
            x: () => Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000) - 500,
            y: () => Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000) - 500,
            opacity: () => Math.random() * 0.4 + 0.1,
        });

        // Particle floating animation
        gsap.to(".particle", {
            y: "random(-200, 200)",
            x: "random(-200, 200)",
            opacity: "random(0.1, 0.5)",
            duration: "random(10, 20)",
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            stagger: {
                amount: 5,
                from: "random"
            }
        });
    }, []);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            setError(error.message);
            setLoading(false);
        } else {
            // Middleware will handle the redirect to onboarding or dashboard
            router.refresh();
        }
    };

    const handleDeveloperSkip = async (roleId: string) => {
        setLoading(true);
        setError(null);

        // Resilient Developer Bypass: Set a cookie that our clients will recognize
        // This avoids Supabase rate limits for developers entirely.
        document.cookie = `fairhire_mock_role=${roleId}; path=/; max-age=3600; SameSite=Lax`;

        // Small delay for cookie propagation then refresh
        setTimeout(() => {
            router.refresh();
            // Force push if refresh is too slow
            router.push(`/dashboard/${roleId}`);
        }, 100);
    };

    return (
        <div className="relative min-h-screen w-full bg-black overflow-hidden antialiased" ref={containerRef}>
            {/* Background Transitions */}
            {/* Premium Mesh Gradient Background */}
            <div className="fixed inset-0 -z-10 bg-background overflow-hidden">
                <div
                    className={cn(
                        "absolute -top-[20%] -left-[10%] w-[70%] h-[70%] rounded-full blur-[120px] transition-all duration-1000 opacity-20",
                        hoveredRole === "applicant" || activeRole === "applicant" ? "bg-brand-teal translate-x-10" :
                            hoveredRole === "recruiter" || activeRole === "recruiter" ? "bg-brand-moss -translate-x-10" :
                                hoveredRole === "admin" || activeRole === "admin" ? "bg-brand-rust translate-y-10" :
                                    "bg-brand-teal/50"
                    )}
                />
                <div
                    className={cn(
                        "absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] rounded-full blur-[100px] transition-all duration-1000 opacity-20",
                        hoveredRole === "applicant" || activeRole === "applicant" ? "bg-brand-champagne translate-y-[-20px]" :
                            hoveredRole === "recruiter" || activeRole === "recruiter" ? "bg-brand-slate translate-x-[-30px]" :
                                hoveredRole === "admin" || activeRole === "admin" ? "bg-brand-clay translate-y-[-40px]" :
                                    "bg-brand-moss/50"
                    )}
                />

                {/* Grid Overlay */}
                <div
                    className="absolute inset-0 opacity-[0.03] pointer-events-none"
                    style={{
                        backgroundImage: `linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)`,
                        backgroundSize: '40px 40px',
                        maskImage: 'linear-gradient(180deg, white, rgba(255,255,255,0))'
                    }}
                ></div>
            </div>

            {/* Floating Data Particles */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(6)].map((_, i) => (
                    <div
                        key={i}
                        className="particle absolute w-1 h-1 bg-foreground/10 rounded-full"
                        style={{
                            top: "50%",
                            left: "50%",
                            opacity: 0
                        }}
                    />
                ))}
            </div>

            <div className="absolute top-8 left-8 z-50">
                <Logo size={40} showText={false} className="text-foreground transition-transform hover:scale-105 active:scale-95" href="/" />
            </div>

            {/* Geometric Tri-Fold Guides (Absolute 1/3 Lines) */}
            <div className="absolute inset-0 z-20 pointer-events-none hidden md:block">
                <div className="absolute left-[33.333%] top-0 bottom-0 w-px bg-white/5" />
                <div className="absolute left-[66.666%] top-0 bottom-0 w-px bg-white/5" />
            </div>

            {/* Rigid Precision Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 h-screen w-full relative z-0 overflow-hidden">
                {cards.map((card) => {
                    const isHovered = hoveredRole === card.id;
                    const isActive = activeRole === card.id;
                    const Icon = card.icon;

                    return (
                        <div
                            key={card.id}
                            onMouseEnter={() => setHoveredRole(card.id)}
                            onMouseLeave={() => setHoveredRole(null)}
                            onClick={() => setActiveRole(card.id)}
                            className={cn(
                                "login-panel relative w-full h-full flex flex-col transition-all duration-1000 ease-in-out cursor-pointer overflow-hidden border-b md:border-b-0 border-white/5",
                                card.color,
                                "backdrop-blur-sm",
                                hoveredRole && !isHovered ? "opacity-30 grayscale-[0.5] brightness-50" : "opacity-100",
                                isHovered ? "z-10 brightness-110 saturate-[1.1]" : "z-0",
                                activeRole && !isActive ? "hidden" : "",
                                activeRole === card.id ? "md:col-span-3" : ""
                            )}
                        >
                            {/* Hyper-Radiant Shine Effect */}
                            <div className={cn(
                                "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none",
                                card.id === 'admin'
                                    ? "bg-gradient-to-tr from-transparent via-white/[0.12] to-transparent background-animate"
                                    : "bg-gradient-to-b from-white/[0.08] to-transparent"
                            )} />

                            {/* Internal Radiant Glow */}
                            <div className={cn(
                                "absolute inset-0 transition-opacity duration-1000 pointer-events-none",
                                isHovered ? "opacity-100" : "opacity-0",
                                card.id === 'admin'
                                    ? "bg-[radial-gradient(circle_at_40%_40%,rgba(251,191,36,0.25)_0%,transparent_60%),radial-gradient(circle_at_60%_60%,rgba(245,158,11,0.15)_0%,transparent_50%)]"
                                    : "bg-[radial-gradient(circle_at_40%_40%,rgba(255,255,255,0.05)_0%,transparent_60%)]"
                            )} />
                            {/* Static Content State */}
                            {!isActive ? (
                                <div className="h-full w-full flex flex-col items-center justify-center p-8 text-center gap-6 relative z-10">
                                    <div className={cn(
                                        "p-6 rounded-3xl transition-all duration-500",
                                        isHovered ? "scale-110 bg-white/20 shadow-2xl" : "bg-white/5"
                                    )}>
                                        <Icon size={48} className={card.accent} />
                                    </div>

                                    <div className="space-y-4">
                                        <h2 className={cn(
                                            "text-5xl md:text-7xl font-display font-medium tracking-tightest transition-all duration-700",
                                            isHovered ? "text-white" : "text-white/70"
                                        )}>
                                            {card.title}
                                        </h2>
                                        <p className={cn(
                                            "text-xl font-light max-w-[320px] mx-auto text-balance transition-all duration-700 leading-relaxed uppercase tracking-widest",
                                            isHovered ? "text-white/80" : "text-white/30"
                                        )}>
                                            {card.subtitle}
                                        </p>
                                    </div>

                                    <div className={cn(
                                        "flex items-center gap-3 font-display font-medium tracking-wide transition-all duration-700",
                                        isHovered ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                                    )}>
                                        <span className="text-sm uppercase tracking-[0.2em] font-semibold">Initiate Access</span>
                                        <ArrowRight size={18} className="animate-pulse" />
                                    </div>
                                </div>
                            ) : (
                                /* Active Login Form State */
                                <div className="h-full w-full flex flex-col items-center justify-center p-6 md:p-12 relative z-10 animate-in fade-in slide-in-from-right-10 duration-1000">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setActiveRole(null);
                                        }}
                                        className="absolute top-8 right-8 flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity"
                                    >
                                        <ArrowRight className="rotate-180" size={20} />
                                        <span className="font-display font-medium">Back to Roles</span>
                                    </button>

                                    <div className="max-w-md w-full space-y-12">
                                        <div className="space-y-4 text-center">
                                            <div className="inline-flex p-4 rounded-xl bg-white/10 mx-auto">
                                                <Icon size={32} className={card.accent} />
                                            </div>
                                            <h1 className="text-4xl font-display font-bold tracking-tight">
                                                {card.title} Login
                                            </h1>
                                            <p className="opacity-60 text-lg">
                                                {card.description}
                                            </p>
                                        </div>

                                        {/* Role Switcher */}
                                        <div className="flex p-1.5 bg-white/5 backdrop-blur-md rounded-2xl gap-1.5 border border-white/5">
                                            {cards.map((c) => (
                                                <button
                                                    key={c.id}
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setActiveRole(c.id);
                                                    }}
                                                    className={cn(
                                                        "flex-1 py-3 rounded-xl text-sm font-display font-medium transition-all duration-500",
                                                        activeRole === c.id
                                                            ? cn(c.color, "shadow-2xl scale-[1.02] border border-white/10")
                                                            : "text-white/30 hover:text-white/60 hover:bg-white/5"
                                                    )}
                                                >
                                                    {c.title.split(" ")[0]}
                                                </button>
                                            ))}
                                        </div>

                                        <form className="space-y-6" onSubmit={handleLogin}>
                                            <div className="space-y-4">
                                                <div className="relative group">
                                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30 group-focus-within:opacity-100 transition-opacity" size={20} />
                                                    <input
                                                        type="email"
                                                        value={email}
                                                        onChange={(e) => setEmail(e.target.value)}
                                                        placeholder="Corporate Email"
                                                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:bg-white/[0.07] focus:border-white/20 transition-all outline-none text-white placeholder:text-white/20"
                                                        required
                                                    />
                                                </div>
                                                <div className="relative group">
                                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30 group-focus-within:opacity-100 transition-opacity" size={20} />
                                                    <input
                                                        type="password"
                                                        value={password}
                                                        onChange={(e) => setPassword(e.target.value)}
                                                        placeholder="Password"
                                                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:bg-white/[0.07] focus:border-white/20 transition-all outline-none text-white placeholder:text-white/20"
                                                        required
                                                    />
                                                </div>
                                            </div>

                                            {error && (
                                                <p className="text-rose-500 text-xs font-semibold text-center uppercase tracking-widest">{error}</p>
                                            )}

                                            <button
                                                type="submit"
                                                disabled={loading}
                                                className="w-full py-5 bg-white text-[#1C1E21] font-display font-bold rounded-xl text-lg hover:bg-opacity-95 active:scale-[0.99] transition-all shadow-[0_20px_40px_rgba(0,0,0,0.3)] disabled:opacity-50"
                                            >
                                                {loading ? "Authenticating..." : "Authenticate Access"}
                                            </button>

                                            <div className="flex flex-col gap-4">
                                                <button
                                                    type="button"
                                                    onClick={() => handleDeveloperSkip(card.id)}
                                                    className="w-full py-4 bg-white/5 border border-white/10 text-white/60 font-display font-bold rounded-xl text-sm hover:bg-white/10 hover:text-white transition-all uppercase tracking-widest"
                                                >
                                                    ⚡ Developer Skip: {card.title} Demo
                                                </button>

                                                <div className="flex items-center justify-between text-xs tracking-widest uppercase opacity-40 font-semibold">
                                                    <a href="#" className="hover:text-white transition-colors">Credential Recovery</a>
                                                    <a href="#" className="hover:text-white transition-colors">Grant Request</a>
                                                </div>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            )}

                        </div>
                    );
                })}
            </div>
        </div>
    );
}
