"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BarChart3, TrendingUp, Filter } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function HiringIntelligence() {
    const containerRef = useRef<HTMLElement>(null);
    const chartRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Content reveal
            gsap.fromTo(
                ".intel-text",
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

            // Abstract Chart Animation
            const bars = gsap.utils.toArray(".chart-bar");
            gsap.fromTo(
                bars,
                { scaleY: 0, transformOrigin: "bottom center" },
                {
                    scaleY: 1,
                    duration: 1,
                    stagger: 0.1,
                    ease: "power4.out",
                    scrollTrigger: {
                        trigger: chartRef.current,
                        start: "top 75%",
                    }
                }
            );

            const line = chartRef.current?.querySelector(".chart-line");
            if (line) {
                gsap.fromTo(line,
                    { strokeDasharray: 500, strokeDashoffset: 500 },
                    {
                        strokeDashoffset: 0,
                        duration: 2,
                        ease: "power3.inOut",
                        scrollTrigger: {
                            trigger: chartRef.current,
                            start: "top 75%"
                        }
                    }
                );
            }

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            id="intelligence"
            ref={containerRef}
            className="relative min-h-screen w-full bg-background dark:bg-black/40 overflow-hidden py-32 flex items-center border-y border-border"
        >
            <div className="container px-8 max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

                {/* Text Side */}
                <div className="max-w-xl">
                    <div className="intel-text mb-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-foreground/5 w-fit">
                        <BarChart3 className="w-4 h-4 text-brand-slate" />
                        <span className="text-xs font-medium uppercase tracking-wider text-muted font-sans cursor-default">
                            Leadership Insights
                        </span>
                    </div>

                    <h2 className="intel-text text-4xl md:text-5xl font-display font-medium tracking-tight mb-6">
                        Data. Not <span className="italic text-brand-slate">Gut Feelings.</span>
                    </h2>

                    <p className="intel-text text-lg text-muted font-sans text-balance mb-8">
                        Access granular pipeline visibility. Measure recruiter performance, identify systemic bottlenecks, and track conversion rates across custom demographic slices.
                    </p>

                    <div className="intel-text space-y-3 mb-10">
                        {[
                            "Real-time pipeline analytics",
                            "Recruiter velocity metrics",
                            "Interviewer calibration tracking",
                            "Time-in-stage bottleneck alerts"
                        ].map((metric, idx) => (
                            <div key={idx} className="flex justify-between items-center py-3 border-b border-border/50 group">
                                <span className="text-foreground font-medium font-sans text-sm group-hover:text-brand-slate transition-colors">{metric}</span>
                                <TrendingUp className="w-4 h-4 text-muted group-hover:text-brand-slate transition-colors" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Visual Analytics Mockup Side */}
                <div className="relative w-full aspect-square md:aspect-[4/3] flex items-center justify-center">

                    {/* Ambient Background */}
                    <div className="absolute inset-0 bg-brand-slate/10 blur-[100px] rounded-full w-2/3 h-2/3 m-auto border border-brand-slate/20"></div>

                    {/* Main Chart Dashboard */}
                    <div ref={chartRef} className="relative w-[90%] h-[80%] glass-panel rounded-3xl border border-white/5 shadow-2xl p-6 flex flex-col z-10 overflow-hidden">

                        {/* Header Filters */}
                        <div className="flex justify-between items-center mb-8">
                            <div className="font-display font-medium">Conversion Variance</div>
                            <div className="flex gap-2">
                                <div className="px-3 py-1.5 rounded-lg border border-border bg-white/5 text-xs text-muted flex items-center gap-2">
                                    <Filter className="w-3 h-3" /> Q3 Engineering
                                </div>
                            </div>
                        </div>

                        {/* Metric Cards */}
                        <div className="grid grid-cols-3 gap-4 mb-8">
                            {['Avg. Time to Hire', 'Offer Acceptance', 'Stage 2 Dropoff'].map((title, i) => (
                                <div key={i} className="bg-background rounded-xl border border-border p-3">
                                    <div className="text-[10px] uppercase text-muted tracking-wider mb-1">{title}</div>
                                    <div className="text-xl font-display font-medium">{i === 0 ? '14d' : i === 1 ? '86%' : '12%'}</div>
                                </div>
                            ))}
                        </div>

                        {/* Animated Bar Chart */}
                        <div className="flex-1 mt-auto flex items-end justify-between gap-2 px-2 pb-2 relative">

                            {/* Background Grid Lines */}
                            <div className="absolute inset-0 flex flex-col justify-between pt-2 pb-8 opacity-20 pointer-events-none">
                                <div className="w-full border-b border-border border-dashed"></div>
                                <div className="w-full border-b border-border border-dashed"></div>
                                <div className="w-full border-b border-border border-dashed"></div>
                            </div>

                            {/* SVG Line Chart Overlay */}
                            <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
                                <path
                                    d="M0,80 Q10,70 20,50 T40,30 T60,60 T80,20 T100,10"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    className="chart-line text-brand-slate dark:text-brand-slate/80"
                                    style={{ "strokeDasharray": "500", "strokeDashoffset": "500" }}
                                />
                            </svg>

                            {/* Bars */}
                            {[0.4, 0.6, 0.3, 0.8, 0.5, 0.9, 0.7].map((height, i) => (
                                <div key={i} className="chart-bar w-full max-w-[40px] rounded-t-sm flex flex-col items-center justify-end" style={{ height: `${height * 100}%` }}>
                                    {/* Gradient Bar */}
                                    <div className="w-full h-full bg-gradient-to-t from-brand-slate/10 to-brand-slate/50 hover:to-brand-slate/80 transition-colors border border-brand-slate/20 rounded-t-sm"></div>
                                    {/* Label */}
                                    <div className="mt-2 text-[10px] text-muted absolute -bottom-6">W{i + 1}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Floating Summary Card */}
                    <div className="absolute -bottom-6 -left-6 lg:left-0 glass-panel p-4 rounded-xl shadow-xl w-64 z-20 border-l-4 border-l-brand-moss">
                        <div className="text-xs font-semibold text-foreground mb-1">Process Optimization</div>
                        <p className="text-[10px] text-muted font-sans leading-relaxed">
                            Time-in-stage for Senior positions has decreased by 24% after implementing async technical screening.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
}
