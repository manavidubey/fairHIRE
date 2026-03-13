"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, Bot, ArrowRight, UserCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const applicantFeatures = [
    "End-to-end stage transparency",
    "ATS resume compatibility check",
    "Automated skill gap analysis",
    "Personalized interview prep assistant",
    "RAG-powered candidate support bot"
];

export function ApplicantExperience() {
    const containerRef = useRef<HTMLElement>(null);
    const mockupRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Content reveal
            gsap.fromTo(
                ".applicant-text",
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    stagger: 0.1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 60%",
                    }
                }
            );

            // Mockup parallax float
            gsap.to(mockupRef.current, {
                y: -100,
                ease: "none",
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1,
                }
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="applicant"
            ref={containerRef}
            className="relative min-h-screen w-full bg-background overflow-hidden py-32 flex items-center"
        >
            <div className="container px-8 max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

                {/* Visual Mockup Side */}
                <div ref={mockupRef} className="relative w-full aspect-square md:aspect-[4/3] order-2 lg:order-1 flex items-center justify-center">

                    {/* Background Ambient Glow */}
                    <div className="absolute inset-0 bg-brand-rust/20 blur-[100px] rounded-full w-2/3 h-2/3 m-auto hidden lg:block"></div>

                    {/* Main Applicant Dashboard Layout */}
                    <div className="relative w-[90%] h-[85%] glass-panel rounded-3xl border border-white/5 shadow-2xl p-6 flex flex-col z-10">
                        {/* Nav */}
                        <div className="flex justify-between items-center border-b border-border/50 pb-4 mb-6">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-foreground/10 flex items-center justify-center">
                                    <UserCircle className="w-5 h-5 text-brand-rust" />
                                </div>
                                <div>
                                    <div className="text-sm font-medium font-sans text-foreground">Application Portal</div>
                                    <div className="text-xs text-muted">Frontend Engineer • Stripe</div>
                                </div>
                            </div>
                            <div className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 text-xs font-medium">
                                Technical Screen
                            </div>
                        </div>

                        {/* Timeline Progress */}
                        <div className="flex justify-between items-center px-4 mb-8">
                            <div className="w-6 h-6 rounded-full bg-brand-rust flex items-center justify-center shadow-[0_0_15px_rgba(158,91,75,0.5)]">
                                <CheckCircle2 className="w-3 h-3 text-background" />
                            </div>
                            <div className="flex-1 h-1 bg-brand-rust mx-2 rounded"></div>
                            <div className="w-6 h-6 rounded-full bg-brand-rust flex items-center justify-center shadow-[0_0_15px_rgba(158,91,75,0.5)]">
                                <CheckCircle2 className="w-3 h-3 text-background" />
                            </div>
                            <div className="flex-1 h-1 bg-gradient-to-r from-brand-rust to-muted/20 mx-2 rounded"></div>
                            <div className="w-6 h-6 rounded-full bg-background border-2 border-brand-rust flex items-center justify-center animate-pulse">
                                <div className="w-2 h-2 rounded-full bg-brand-rust"></div>
                            </div>
                            <div className="flex-1 h-1 bg-muted/20 mx-2 rounded"></div>
                            <div className="w-6 h-6 rounded-full bg-background border-2 border-border"></div>
                        </div>

                        {/* AI Assistant Card */}
                        <div className="bg-foreground/5 border border-border rounded-xl p-5 flex gap-4 mt-auto relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-rust/10 filter blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                            <div className="w-10 h-10 rounded-lg bg-background flex items-center justify-center border border-border shrink-0 z-10">
                                <Bot className="w-5 h-5 text-brand-slate" />
                            </div>
                            <div className="z-10">
                                <h4 className="text-sm font-medium text-foreground mb-1">Interview Prep Generated</h4>
                                <p className="text-xs text-muted leading-relaxed font-sans cursor-pointer hover:text-foreground/80 transition-colors">
                                    We've summarized the System Design requirements based on your upcoming technical round. Review suggested materials.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Floating Statistic Component */}
                    <div className="absolute -right-4 lg:-right-10 top-1/4 glass-panel p-4 rounded-xl shadow-xl w-56 z-20">
                        <div className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">Resume Fit Score</div>
                        <div className="flex items-end gap-2">
                            <span className="text-3xl font-display text-brand-rust">87</span>
                            <span className="text-muted text-sm pb-1">/100</span>
                        </div>
                        <div className="h-1.5 w-full bg-foreground/10 rounded-full overflow-hidden mt-3">
                            <div className="h-full bg-brand-rust w-[87%] rounded-r-full"></div>
                        </div>
                    </div>

                </div>

                {/* Text Side */}
                <div className="order-1 lg:order-2 max-w-xl">
                    <div className="applicant-text mb-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-foreground/5 w-fit">
                        <span className="w-2 h-2 rounded-full bg-brand-rust"></span>
                        <span className="text-xs font-medium uppercase tracking-wider text-muted font-sans cursor-default">
                            The Candidate Portal
                        </span>
                    </div>

                    <h2 className="applicant-text text-4xl md:text-5xl font-display font-medium tracking-tight mb-6">
                        Empowering the <span className="italic text-brand-rust">Applicant.</span>
                    </h2>

                    <p className="applicant-text text-lg text-muted font-sans text-balance mb-8">
                        The candidate experience shouldn't end after hitting submit. FairHire provides a personalized portal acting as a placement companion—giving applicants radical transparency into the hiring process.
                    </p>

                    <div className="applicant-text space-y-4 mb-10">
                        {applicantFeatures.map((feat, idx) => (
                            <div key={idx} className="flex items-start gap-3 group">
                                <CheckCircle2 className="w-5 h-5 text-brand-rust shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                                <span className="text-foreground font-sans">{feat}</span>
                            </div>
                        ))}
                    </div>

                    <button className="applicant-text h-12 px-6 rounded-lg border border-border bg-background/50 hover:bg-border/50 text-foreground font-medium transition-colors flex items-center justify-center gap-2 group">
                        Explore Applicant Features
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>

            </div>
        </section>
    );
}
