import Image from "next/image";
import Link from "next/link";
import { CrowdIndicator } from "./crowd-indicator";
import { cn } from "@/lib/utils";

type CrowdLevel = "low" | "moderate" | "high";

interface PlaceCardProps {
    name: string;
    image: string;
    category: string;
    crowdLevel: CrowdLevel;
    className?: string;
    href?: string;
}

export function PlaceCard({
    name,
    image,
    category,
    crowdLevel,
    className,
    href,
}: PlaceCardProps) {
    const content = (
        <div
            className={cn(
                "group relative overflow-hidden rounded-2xl bg-card shadow-card hover:shadow-card-hover hover-lift cursor-pointer h-full",
                className
            )}
        >
            {/* Image */}
            <div className="relative h-48 w-full overflow-hidden">
                <Image
                    src={image}
                    alt={name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-3 right-3">
                    <CrowdIndicator level={crowdLevel} />
                </div>
            </div>

            {/* Content */}
            <div className="p-4">
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                    {category}
                </span>
                <h3 className="text-card-title mt-1">{name}</h3>
                <button className="mt-3 text-sm font-semibold text-primary group-hover:underline underline-offset-4 transition-all">
                    Explore →
                </button>
            </div>
        </div>
    );

    if (href) {
        return (
            <Link href={href} className="block h-full">
                {content}
            </Link>
        );
    }

    return content;
}
