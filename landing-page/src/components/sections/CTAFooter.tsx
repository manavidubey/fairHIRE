"use client";

import { ArrowRight, Github, Twitter, Linkedin } from "lucide-react";
import { Logo } from "../layout/Logo";

export function CTAFooter() {
    return (
        <div className="relative w-full border-t border-border">

            {/* Final CTA Section */}
            <section className="relative bg-background overflow-hidden py-32 flex flex-col items-center justify-center text-center">
                {/* Glow */}
                <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-moss/10 blur-[100px] rounded-full pointer-events-none"></div>
                <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-brand-teal/10 blur-[120px] rounded-full pointer-events-none"></div>

                <div className="container px-8 max-w-4xl mx-auto relative z-10">
                    <h2 className="text-5xl md:text-6xl lg:text-7xl font-display font-medium tracking-tighter mb-8 leading-[1.1]">
                        Stop settling for <span className="text-muted italic">broken</span> hiring infrastructure.
                    </h2>
                    <p className="text-xl text-muted font-sans text-balance max-w-2xl mx-auto mb-12">
                        Join the companies using FairHire to eliminate bias, accelerate pipelines, and provide candidates with the transparency they deserve.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <button className="h-14 px-8 rounded-xl bg-foreground text-background font-medium text-lg hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 group shadow-xl">
                            Request a Demo
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button className="h-14 px-8 rounded-xl border border-border bg-background/50 hover:bg-white/5 text-foreground font-medium text-lg transition-colors flex items-center justify-center relative overflow-hidden group">
                            <span className="relative z-10">Explore Sandbox</span>
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-background border-t border-border py-16">
                <div className="container px-8 max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-5 gap-12">

                    {/* Logo Column */}
                    <div className="col-span-2 lg:col-span-2 flex flex-col gap-6">
                        <Logo showText={false} size={48} />
                        <p className="text-sm text-muted font-sans text-balance max-w-xs">
                            The next-generation hiring infrastructure optimizing for transparency, fairness, and operational velocity.
                        </p>
                        <div className="flex items-center gap-4 mt-2">
                            <button className="text-muted hover:text-foreground transition-colors"><Twitter className="w-5 h-5" /></button>
                            <button className="text-muted hover:text-foreground transition-colors"><Linkedin className="w-5 h-5" /></button>
                            <button className="text-muted hover:text-foreground transition-colors"><Github className="w-5 h-5" /></button>
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div className="flex flex-col gap-4">
                        <h4 className="font-display font-medium text-foreground">Platform</h4>
                        <a href="#" className="text-sm text-muted font-sans hover:text-brand-slate transition-colors">Applicant Portal</a>
                        <a href="#" className="text-sm text-muted font-sans hover:text-brand-slate transition-colors">Recruiter OS</a>
                        <a href="#" className="text-sm text-muted font-sans hover:text-brand-slate transition-colors">Talent Admin Hub</a>
                        <a href="#" className="text-sm text-muted font-sans hover:text-brand-slate transition-colors">Integrations</a>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h4 className="font-display font-medium text-foreground">Resources</h4>
                        <a href="#" className="text-sm text-muted font-sans hover:text-brand-slate transition-colors">Documentation</a>
                        <a href="#" className="text-sm text-muted font-sans hover:text-brand-slate transition-colors">Blog</a>
                        <a href="#" className="text-sm text-muted font-sans hover:text-brand-slate transition-colors">Case Studies</a>
                        <a href="#" className="text-sm text-muted font-sans hover:text-brand-slate transition-colors">Fair Hiring Guide</a>
                    </div>

                    <div className="flex flex-col gap-4">
                        <h4 className="font-display font-medium text-foreground">Company</h4>
                        <a href="#" className="text-sm text-muted font-sans hover:text-brand-slate transition-colors">About Us</a>
                        <a href="#" className="text-sm text-muted font-sans hover:text-brand-slate transition-colors">Careers</a>
                        <a href="#" className="text-sm text-muted font-sans hover:text-brand-slate transition-colors">Privacy Policy</a>
                        <a href="#" className="text-sm text-muted font-sans hover:text-brand-slate transition-colors">Terms of Service</a>
                    </div>
                </div>

                <div className="container px-8 max-w-7xl mx-auto mt-16 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-muted font-sans text-center sm:text-left">
                        © {new Date().getFullYear()} FairHire Inc. All rights reserved. Not actual AI robots, just solid infrastructure.
                    </p>
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        <span className="text-xs font-mono text-muted uppercase tracking-wider">All systems operational</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}
