"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, Sparkles, ShieldCheck, Users, UserCheck, BarChart2, LogIn } from "lucide-react";

export function Hero() {
    const containerRef = useRef<HTMLElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const visualRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Entrance animation
            gsap.fromTo(
                ".hero-text",
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power3.out", delay: 0.2 }
            );

            gsap.fromTo(
                ".hero-visual",
                { y: 80, opacity: 0, rotateX: 10 },
                { y: 0, opacity: 1, rotateX: 0, duration: 1.2, ease: "power3.out", delay: 0.6 }
            );

            gsap.fromTo(
                ".login-btn-unique",
                { y: -20, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 1 }
            );

            // Abstract background parallax
            gsap.to(".bg-shape-1", {
                y: -100,
                x: 50,
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: 1,
                }
            });

            gsap.to(".bg-shape-2", {
                y: -200,
                x: -50,
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top top",
                    end: "bottom top",
                    scrub: 1.5,
                }
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="hero"
            ref={containerRef}
            className="relative min-h-screen w-full flex items-center justify-center pt-20 overflow-hidden"
        >
            {/* Unique Top Right Login Button */}
            <div className="login-btn-unique absolute top-8 right-8 z-50">
                <a
                    href="/login"
                    className="flex items-center gap-3 px-6 py-2.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl group hover:bg-white/10 transition-all duration-500 hover:border-brand-teal/50 hover:shadow-[0_0_20px_rgba(45,212,191,0.15)] overflow-hidden relative"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-brand-teal/10 via-brand-moss/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    <span className="text-sm font-display font-semibold tracking-wide text-foreground relative z-10">Login</span>
                    <div className="p-1.5 rounded-full bg-foreground/5 text-foreground group-hover:bg-brand-teal group-hover:text-brand-ivory transition-colors duration-500 relative z-10">
                        <LogIn size={14} className="group-hover:translate-x-0.5 transition-transform" />
                    </div>
                </a>
            </div>

            {/* Abstract Background Shapes */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 bg-background">
                <div className="bg-shape-1 absolute top-20 left-[10%] w-[500px] h-[500px] rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] bg-brand-teal/20 dark:bg-brand-teal/10 opacity-60"></div>
                <div className="bg-shape-2 absolute top-40 right-[10%] w-[600px] h-[600px] rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[120px] bg-brand-clay/20 dark:bg-brand-clay/10 opacity-50"></div>
            </div>

            <div className="container px-8 z-10 mx-auto grid lg:grid-cols-2 gap-16 items-center">

                {/* Left: Copy */}
                <div ref={textRef} className="flex flex-col gap-8 max-w-2xl">
                    <div className="hero-text inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-background/50 backdrop-blur-sm w-fit">
                        <Sparkles className="w-4 h-4 text-brand-teal dark:text-brand-champagne" />
                        <span className="text-xs font-medium uppercase tracking-wider text-muted font-sans">
                            The Next-Generation Hiring Infrastructure
                        </span>
                    </div>

                    <h1 className="hero-text text-5xl sm:text-6xl md:text-7xl font-display font-medium tracking-tighter leading-[1.1] text-balance">
                        Building <span className="gradient-text">transparent, fair,</span> and intelligent hiring systems.
                    </h1>

                    <p className="hero-text text-lg sm:text-xl text-muted font-sans max-w-xl text-balance">
                        FairHire is the two-way ATS platform designed for applicants, recruiters, and talent acquisition teams to eliminate bias and accelerate the best matches.
                    </p>

                    <div className="hero-text flex flex-col sm:flex-row gap-4 mt-4">
                        <button className="h-12 px-6 rounded-lg bg-foreground text-background font-medium hover:scale-[1.02] transition-transform flex items-center justify-center gap-2">
                            Explore Workflows
                            <ArrowRight className="w-4 h-4" />
                        </button>
                        <button className="h-12 px-6 rounded-lg border border-border bg-background/50 hover:bg-border/50 text-foreground font-medium transition-colors flex items-center justify-center">
                            Request Demo
                        </button>
                    </div>
                </div>

                {/* Right: Visual Dashboard Mockup */}
                <div ref={visualRef} className="hero-visual relative w-full aspect-square md:aspect-[4/3] lg:aspect-square flex items-center justify-center perspective-1000">
                    {/* Main Glass Dashboard */}
                    <div className="glass-panel w-full max-w-lg h-[80%] rounded-2xl shadow-2xl overflow-hidden flex flex-col relative rotate-y-[-10deg] rotate-x-[5deg] origin-center">

                        {/* Fake Dashboard Header */}
                        <div className="h-12 border-b border-white/5 flex items-center px-4 gap-2 bg-black/10">
                            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                            <div className="ml-4 h-4 bg-white/10 w-32 rounded-md"></div>
                        </div>

                        {/* Fake Dashboard Content */}
                        <div className="flex-1 p-6 flex flex-col gap-6">
                            {/* Profile / Header */}
                            <div className="flex gap-4 items-center">
                                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-brand-teal to-brand-slate shadow-[0_0_20px_rgba(45,212,191,0.2)] flex items-center justify-center border border-white/10">
                                    <Users className="w-8 h-8 text-brand-ivory/90" />
                                </div>
                                <div className="flex-1 flex flex-col justify-center gap-3">
                                    <div className="h-4 w-1/3 bg-brand-ivory/60 rounded-md"></div>
                                    <div className="h-3 w-1/4 bg-brand-teal/50 rounded-md"></div>
                                </div>
                            </div>

                            {/* KPI Cards */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="h-24 rounded-xl border border-brand-moss/20 bg-brand-moss/5 p-4 flex flex-col justify-between relative overflow-hidden">
                                    <div className="absolute -top-4 -right-4 w-16 h-16 bg-brand-moss/20 blur-xl rounded-full"></div>
                                    <div className="h-3 w-12 bg-brand-moss/50 rounded-md z-10"></div>
                                    <div className="flex items-end justify-between z-10">
                                        <div className="h-8 w-20 bg-brand-moss/80 rounded-md"></div>
                                        <UserCheck className="w-5 h-5 text-brand-moss opacity-80" />
                                    </div>
                                </div>
                                <div className="h-24 rounded-xl border border-brand-rust/20 bg-brand-rust/5 p-4 flex flex-col justify-between relative overflow-hidden">
                                    <div className="absolute -top-4 -right-4 w-16 h-16 bg-brand-rust/20 blur-xl rounded-full"></div>
                                    <div className="h-3 w-16 bg-brand-rust/50 rounded-md z-10"></div>
                                    <div className="flex items-end justify-between z-10">
                                        <div className="h-8 w-16 bg-brand-rust/80 rounded-md"></div>
                                        <BarChart2 className="w-5 h-5 text-brand-rust opacity-80" />
                                    </div>
                                </div>
                            </div>

                            {/* List items */}
                            <div className="flex flex-col gap-3 mt-auto">
                                <div className="h-10 w-full bg-white/5 rounded-lg border border-white/10 flex items-center px-4 gap-3 hover:bg-white/10 transition-colors">
                                    <div className="w-2.5 h-2.5 rounded-full bg-brand-teal animate-pulse shadow-[0_0_8px_rgba(45,212,191,0.6)]"></div>
                                    <div className="h-2.5 w-1/2 bg-white/30 rounded-full"></div>
                                    <div className="h-2.5 w-10 bg-brand-teal/60 rounded-full ml-auto"></div>
                                </div>
                                <div className="h-10 w-full bg-white/5 rounded-lg border border-white/10 flex items-center px-4 gap-3 hover:bg-white/10 transition-colors">
                                    <div className="w-2.5 h-2.5 rounded-full bg-brand-champagne shadow-[0_0_8px_rgba(243,234,211,0.4)]"></div>
                                    <div className="h-2.5 w-2/3 bg-white/30 rounded-full"></div>
                                    <div className="h-2.5 w-10 bg-brand-champagne/60 rounded-full ml-auto"></div>
                                </div>
                                <div className="h-10 w-full bg-white/5 rounded-lg border border-white/10 flex items-center px-4 gap-3 hover:bg-white/10 transition-colors">
                                    <div className="w-2.5 h-2.5 rounded-full bg-brand-slate shadow-[0_0_8px_rgba(100,116,139,0.4)]"></div>
                                    <div className="h-2.5 w-1/3 bg-white/30 rounded-full"></div>
                                    <div className="h-2.5 w-10 bg-brand-slate/60 rounded-full ml-auto"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Floating elements */}
                    <div className="absolute top-[10%] right-[5%] glass-panel p-4 rounded-xl shadow-xl w-48 -translate-z-12 transform translate-x-4 animate-pulse duration-3000">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-brand-moss/40 flex items-center justify-center">
                                <ShieldCheck className="w-4 h-4 text-brand-moss" />
                            </div>
                            <div>
                                <div className="h-3 w-16 bg-foreground/20 rounded mb-1"></div>
                                <div className="h-2 w-12 bg-muted/40 rounded"></div>
                            </div>
                        </div>
                    </div>

                    <div className="absolute bottom-[15%] left-0 glass-panel p-4 rounded-xl shadow-xl w-56 translate-z-12 transform -translate-x-8">
                        <div className="h-2 w-full bg-gradient-to-r from-brand-rust to-brand-slate rounded-full overflow-hidden mb-3">
                            <div className="h-full bg-white/40 w-[85%]"></div>
                        </div>
                        <div className="h-3 w-32 bg-foreground/20 rounded mb-1"></div>
                        <div className="h-2 w-20 bg-muted/40 rounded"></div>
                    </div>

                </div>
            </div>
        </section>
    );
}
