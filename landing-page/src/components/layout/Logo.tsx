"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
    className?: string;
    showText?: boolean;
    size?: number;
}

export function Logo({ className, showText = false, size = 32 }: LogoProps) {
    return (
        <div className={cn("flex items-center gap-3", className)}>
            <div
                className="relative"
                style={{ height: size, aspectRatio: "2555 / 798" }}
            >
                <Image
                    src="/logo.png"
                    alt="FairHire Logo"
                    fill
                    className="object-contain"
                    priority
                />
            </div>
            {showText && (
                <span className="font-display font-semibold text-2xl tracking-tight text-foreground">
                    FairHire
                </span>
            )}
        </div>
    );
}
