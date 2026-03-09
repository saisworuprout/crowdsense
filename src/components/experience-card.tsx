import Image from "next/image";
import { Clock, Ticket } from "lucide-react";
import { cn } from "@/lib/utils";

interface ExperienceCardProps {
    name: string;
    image: string;
    duration: string;
    price: string;
    className?: string;
}

export function ExperienceCard({
    name,
    image,
    duration,
    price,
    className,
}: ExperienceCardProps) {
    return (
        <div
            className={cn(
                "group overflow-hidden rounded-2xl bg-card shadow-card hover:shadow-card-hover hover-lift cursor-pointer",
                className
            )}
        >
            <div className="relative h-44 w-full overflow-hidden">
                <Image
                    src={image}
                    alt={name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
            </div>
            <div className="p-4">
                <h3 className="text-card-title">{name}</h3>
                <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {duration}
                    </span>
                    <span className="inline-flex items-center gap-1">
                        <Ticket className="h-3.5 w-3.5" />
                        {price}
                    </span>
                </div>
            </div>
        </div>
    );
}
