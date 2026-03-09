import Link from "next/link";
import { MapPin, Facebook, Youtube, Twitter } from "lucide-react";

const footerLinks = {
    explore: [
        { label: "Places", href: "/explore" },
        { label: "Experiences", href: "/experiences" },
        { label: "Map", href: "/map" },
        { label: "Blog", href: "/blog" },
    ],
    plan: [
        { label: "Trip Planner", href: "/trips" },
        { label: "Routes", href: "/map" },
        { label: "Weather", href: "/" },
    ],
    support: [
        { label: "About Us", href: "#" },
        { label: "Contact", href: "#" },
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
    ],
};

const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Youtube, href: "#", label: "YouTube" },
];

export function Footer() {
    return (
        <footer className="bg-foreground text-primary-foreground">
            <div className="container-app py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <MapPin className="h-6 w-6" />
                            <span className="text-xl font-bold">
                                Crowd<span className="font-normal opacity-70">Sense</span>
                            </span>
                        </Link>
                        <p className="text-sm opacity-70 leading-relaxed">
                            Your smart trip companion for exploring Patna. Discover places, avoid crowds,
                            and plan the perfect itinerary.
                        </p>
                        <div className="flex items-center gap-3 mt-5">
                            {socialLinks.map(({ icon: Icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    className="h-9 w-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                                >
                                    <Icon className="h-4 w-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Explore */}
                    <div>
                        <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider opacity-50">
                            Explore
                        </h4>
                        <ul className="space-y-2.5">
                            {footerLinks.explore.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Plan */}
                    <div>
                        <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider opacity-50">
                            Plan
                        </h4>
                        <ul className="space-y-2.5">
                            {footerLinks.plan.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="font-semibold text-sm mb-4 uppercase tracking-wider opacity-50">
                            Support
                        </h4>
                        <ul className="space-y-2.5">
                            {footerLinks.support.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs opacity-50">
                        © {new Date().getFullYear()} CrowdSense. All rights reserved.
                    </p>
                    <p className="text-xs opacity-50">
                        Made for Patna 🇮🇳
                    </p>
                </div>
            </div>
        </footer>
    );
}
