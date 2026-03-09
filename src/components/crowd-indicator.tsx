import { cn } from "@/lib/utils";

type CrowdLevel = "low" | "moderate" | "high";

interface CrowdIndicatorProps {
    level: CrowdLevel;
    showLabel?: boolean;
    className?: string;
}

const config: Record<CrowdLevel, { label: string; color: string; bg: string }> = {
    low: { label: "Low Crowd", color: "bg-crowd-low", bg: "bg-crowd-low/10" },
    moderate: { label: "Moderate", color: "bg-crowd-moderate", bg: "bg-crowd-moderate/10" },
    high: { label: "High Crowd", color: "bg-crowd-high", bg: "bg-crowd-high/10" },
};

export function CrowdIndicator({ level, showLabel = true, className }: CrowdIndicatorProps) {
    const { label, color, bg } = config[level];

    return (
        <div className={cn("inline-flex items-center gap-1.5", className)}>
            <span className={cn("h-2.5 w-2.5 rounded-full", color)} />
            {showLabel && (
                <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full", bg)}>
                    {label}
                </span>
            )}
        </div>
    );
}
