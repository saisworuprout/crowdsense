import { cn } from "@/lib/utils";

interface SectionHeaderProps {
    title: string;
    subtitle?: string;
    className?: string;
    align?: "left" | "center";
}

export function SectionHeader({
    title,
    subtitle,
    className,
    align = "left",
}: SectionHeaderProps) {
    return (
        <div
            className={cn(
                "mb-8",
                align === "center" && "text-center",
                className
            )}
        >
            <h2 className="text-section">{title}</h2>
            {subtitle && (
                <p className="text-sub text-muted-foreground mt-2">{subtitle}</p>
            )}
        </div>
    );
}
