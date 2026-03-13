"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Gauge, Clock, AlertTriangle, ShieldCheck } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function AdminDashboard() {
    const containerRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".admin-text",
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    stagger: 0.1,
                    ease: "power3.out",
                    scrollTrigger: { trigger: containerRef.current, start: "top 60%" }
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section
            id="admin"
            ref={containerRef}
            className="relative w-full bg-background py-32 flex items-center border-t border-border overflow-hidden"
        >
            <div className="container px-8 max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

                {/* Visual Mockup */}
                <div className="relative w-full h-[500px] flex items-center justify-center p-8">
                    <div className="absolute inset-0 bg-brand-champagne/10 blur-[120px] rounded-full"></div>

                    <div className="w-full h-full glass-panel border border-border rounded-2xl p-6 flex flex-col gap-6 shadow-2xl z-10">

                        {/* Nav Header */}
                        <div className="flex justify-between items-center pb-4 border-b border-border">
                            <span className="font-display font-medium text-lg">Organization Hub</span>
                            <div className="px-3 py-1 rounded bg-brand-rust/10 text-brand-rust text-xs font-semibold flex items-center gap-2">
                                <AlertTriangle className="w-3 h-3" /> 2 SLA Breaches
                            </div>
                        </div>

                        {/* Metrics Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 rounded-xl border border-border bg-background flex flex-col gap-2">
                                <Clock className="w-5 h-5 text-brand-slate" />
                                <span className="text-2xl font-display">18.4 <span className="text-sm text-muted">Days</span></span>
                                <span className="text-xs text-muted uppercase tracking-wider">Avg Time-to-Fill</span>
                            </div>
                            <div className="p-4 rounded-xl border border-border bg-background flex flex-col gap-2 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-16 h-16 bg-brand-moss/10 blur-xl"></div>
                                <Gauge className="w-5 h-5 text-brand-moss" />
                                <span className="text-2xl font-display">94<span className="text-sm text-muted">%</span></span>
                                <span className="text-xs text-muted uppercase tracking-wider">Feedback Compliance</span>
                            </div>
                        </div>

                        {/* Flagged Item */}
                        <div className="mt-auto p-4 rounded-xl border border-brand-rust/30 bg-brand-rust/5 flex items-start gap-4">
                            <AlertTriangle className="w-5 h-5 text-brand-rust mt-1 shrink-0" />
                            <div>
                                <h4 className="text-sm font-medium mb-1">Process Bottleneck Detected</h4>
                                <p className="text-xs text-muted leading-relaxed font-sans w-[90%]">
                                    The Mobile Engineering team is averaging 6.4 days to submit interviewer scorecards, breaching the 48-hour SLA policy.
                                </p>
                                <button className="mt-3 text-xs font-medium px-3 py-1.5 rounded bg-brand-rust text-background">Send Reminder</button>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Text Right */}
                <div className="max-w-xl">
                    <div className="admin-text mb-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-foreground/5 w-fit">
                        <ShieldCheck className="w-4 h-4 text-brand-moss" />
                        <span className="text-xs font-medium uppercase tracking-wider text-muted font-sans cursor-default">
                            Talent Architecture
                        </span>
                    </div>

                    <h2 className="admin-text text-4xl md:text-5xl font-display font-medium tracking-tight mb-6">
                        Oversight without <span className="italic text-brand-moss">Micromanagement.</span>
                    </h2>

                    <p className="admin-text text-lg text-muted font-sans text-balance mb-8 hover:text-foreground transition-colors duration-300">
                        Ensure your organization is actually executing on its hiring processes. Track feedback SLA compliance, identify team bottlenecks, and maintain comprehensive audit logs of all hiring decisions automatically.
                    </p>
                </div>

            </div>
        </section>
    );
}
