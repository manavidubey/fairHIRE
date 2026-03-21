"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
    className?: string;
    showText?: boolean;
    size?: number;
    href?: string;
}

export function Logo({ className, showText = false, size = 32, href }: LogoProps) {
    const content = (
        <div className={cn("flex items-center gap-3", className)}>
            <div
                className="relative"
                style={{ height: size, aspectRatio: "2555 / 798" }}
            >
                <Image
                    src="/logo.png"
                    alt="FairHire Logo"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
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

    if (href) {
        return <Link href={href}>{content}</Link>;
    }

    return content;
}
