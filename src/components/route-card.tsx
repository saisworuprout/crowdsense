import { MapPin, Clock, Navigation } from "lucide-react";
import { cn } from "@/lib/utils";

interface RouteCardProps {
    from: string;
    to: string;
    distance: string;
    time: string;
    bestTime?: string;
    className?: string;
}

export function RouteCard({
    from,
    to,
    distance,
    time,
    bestTime,
    className,
}: RouteCardProps) {
    return (
        <div
            className={cn(
                "rounded-2xl bg-card p-5 shadow-card hover:shadow-card-hover hover-lift",
                className
            )}
        >
            <div className="flex items-center gap-3 mb-4">
                <div className="flex flex-col items-center">
                    <div className="h-2.5 w-2.5 rounded-full bg-primary" />
                    <div className="w-px h-8 bg-border" />
                    <div className="h-2.5 w-2.5 rounded-full bg-crowd-low" />
                </div>
                <div className="flex flex-col gap-3">
                    <div>
                        <p className="text-xs text-muted-foreground">From</p>
                        <p className="text-sm font-semibold">{from}</p>
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground">To</p>
                        <p className="text-sm font-semibold">{to}</p>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-4 text-sm text-muted-foreground border-t pt-3">
                <span className="inline-flex items-center gap-1">
                    <Navigation className="h-3.5 w-3.5" />
                    {distance}
                </span>
                <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {time}
                </span>
                {bestTime && (
                    <span className="inline-flex items-center gap-1 text-crowd-low font-medium">
                        <MapPin className="h-3.5 w-3.5" />
                        Best: {bestTime}
                    </span>
                )}
            </div>
        </div>
    );
}
