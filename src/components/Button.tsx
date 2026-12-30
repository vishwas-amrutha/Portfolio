import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
    children: ReactNode;
    variant?: "primary" | "secondary" | "outline";
    size?: "sm" | "md" | "lg";
    href?: string;
    className?: string;
    onClick?: () => void;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
}

export function Button({
    children,
    variant = "primary",
    size = "md",
    href,
    className = "",
    onClick,
    type = "button",
    disabled = false,
}: ButtonProps) {
    const baseStyles =
        "inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 active:scale-[.98] focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary:
            "bg-[#171412] text-white hover:bg-[#a66a4d] shadow-[0_8px_24px_rgba(23,20,18,.16)]",
        secondary:
            "bg-secondary text-secondary-foreground hover:bg-accent",
        outline:
            "border border-[#d8c9b8] bg-white/60 text-foreground hover:border-[#171412]",
    };

    const sizes = {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-base",
        lg: "px-7 py-3.5 text-base",
    };

    const combinedStyles = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

    if (href) {
        // Use native anchor for hash links to enable smooth scrolling
        if (href.startsWith("#") || href.startsWith("/#")) {
            return (
                <a href={href} className={combinedStyles}>
                    {children}
                </a>
            );
        }
        // Use native anchor for PDF downloads
        if (href.endsWith(".pdf")) {
            return (
                <a href={href} download className={combinedStyles}>
                    {children}
                </a>
            );
        }
        return (
            <Link href={href} className={combinedStyles}>
                {children}
            </Link>
        );
    }

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={combinedStyles}
        >
            {children}
        </button>
    );
}
