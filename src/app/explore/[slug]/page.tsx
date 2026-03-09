import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, MapPin, Ticket, Sun, ArrowLeft, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CrowdIndicator } from "@/components/crowd-indicator";
import { PlaceCard } from "@/components/place-card";
import { places } from "@/lib/data";

interface PlaceDetailPageProps {
    params: { slug: string };
}

export function generateStaticParams() {
    return places.map((place) => ({ slug: place.slug }));
}

export function generateMetadata({ params }: PlaceDetailPageProps): Metadata {
    const place = places.find((p) => p.slug === params.slug);

    if (!place) {
        return { title: "Place Not Found | CrowdSense" };
    }

    return {
        title: `${place.name} - Patna | CrowdSense`,
        description: place.description,
        openGraph: {
            title: `${place.name} - Patna | CrowdSense`,
            description: place.description,
            images: [place.image],
        },
    };
}

export default function PlaceDetailPage({ params }: PlaceDetailPageProps) {
    const place = places.find((p) => p.slug === params.slug);

    if (!place) {
        notFound();
    }

    // Get nearby places (exclude current, take 3)
    const nearbyPlaces = places.filter((p) => p.id !== place.id).slice(0, 3);

    // Best visiting time chart data (mock)
    const visitingTimeData = [
        { hour: "6AM", level: 15 },
        { hour: "8AM", level: 30 },
        { hour: "10AM", level: 55 },
        { hour: "12PM", level: 80 },
        { hour: "2PM", level: 70 },
        { hour: "4PM", level: 45 },
        { hour: "6PM", level: 60 },
        { hour: "8PM", level: 25 },
    ];

    return (
        <div className="pt-[72px]">
            {/* JSON-LD Structured Data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": place.category === "Food" ? "Restaurant" : place.category === "Hotels" ? "Hotel" : "TouristAttraction",
                        name: place.name,
                        image: place.image,
                        description: place.description,
                        address: {
                            "@type": "PostalAddress",
                            addressLocality: "Patna",
                            addressRegion: "BR",
                            addressCountry: "IN",
                        },
                    }),
                }}
            />
            {/* Hero Image */}
            <div className="relative h-[50vh] min-h-[350px]">
                <Image
                    src={place.image}
                    alt={place.name}
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className="container-app">
                        <Link
                            href="/explore"
                            className="inline-flex items-center gap-1 text-sm text-white/80 hover:text-white mb-4 transition-colors"
                        >
                            <ArrowLeft className="h-4 w-4" /> Back to Explore
                        </Link>
                        <h1 className="text-4xl md:text-5xl font-bold text-white">{place.name}</h1>
                        <div className="flex items-center gap-4 mt-3">
                            <CrowdIndicator level={place.crowdLevel} />
                            <span className="text-white/80 text-sm">{place.category}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="container-app py-12">
                <div className="grid lg:grid-cols-3 gap-10">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-10">
                        {/* Description */}
                        <div>
                            <h2 className="text-section mb-4">About</h2>
                            <p className="text-body text-muted-foreground leading-relaxed">
                                {place.description}
                            </p>
                        </div>

                        {/* Details Grid */}
                        <div className="grid sm:grid-cols-2 gap-4">
                            {[
                                { icon: Clock, label: "Opening Hours", value: place.openingHours },
                                { icon: Ticket, label: "Ticket Price", value: place.ticketPrice },
                                { icon: Sun, label: "Best Time to Visit", value: place.bestVisitTime },
                                { icon: MapPin, label: "Rating", value: `⭐ ${place.rating}/5` },
                            ].map((item) => (
                                <div key={item.label} className="bg-card rounded-xl p-5 shadow-card">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded-lg bg-primary/5 flex items-center justify-center">
                                            <item.icon className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted-foreground">{item.label}</p>
                                            <p className="text-sm font-semibold">{item.value}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Best Visiting Time Graph */}
                        <div>
                            <h2 className="text-section mb-4">Best Visiting Time</h2>
                            <div className="bg-card rounded-2xl p-6 shadow-card">
                                <div className="flex items-end gap-3 h-40">
                                    {visitingTimeData.map((item) => (
                                        <div key={item.hour} className="flex-1 flex flex-col items-center gap-2">
                                            <div
                                                className="w-full rounded-t-lg transition-all"
                                                style={{
                                                    height: `${item.level}%`,
                                                    backgroundColor:
                                                        item.level < 40
                                                            ? "hsl(var(--crowd-low))"
                                                            : item.level < 65
                                                                ? "hsl(var(--crowd-moderate))"
                                                                : "hsl(var(--crowd-high))",
                                                    opacity: 0.8,
                                                }}
                                            />
                                            <span className="text-[10px] text-muted-foreground">{item.hour}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="flex items-center gap-4 mt-4 pt-4 border-t text-xs text-muted-foreground">
                                    <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-crowd-low" /> Low</span>
                                    <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-crowd-moderate" /> Moderate</span>
                                    <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-crowd-high" /> High</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Add to Trip */}
                        <div className="bg-card rounded-2xl p-6 shadow-card sticky top-24">
                            <h3 className="text-card-title mb-2">Add to Your Trip</h3>
                            <p className="text-small text-muted-foreground mb-4">
                                Include {place.name} in your Patna itinerary
                            </p>
                            <Link href="/trips">
                                <Button className="w-full rounded-xl gap-2 btn-press">
                                    <Plus className="h-4 w-4" /> Add to Trip
                                </Button>
                            </Link>
                        </div>

                        {/* Live Crowd Status */}
                        <div className="bg-card rounded-2xl p-6 shadow-card">
                            <h3 className="text-card-title mb-3">Live Crowd Status</h3>
                            <div className="flex items-center gap-3 mb-3">
                                <CrowdIndicator level={place.crowdLevel} />
                            </div>
                            <p className="text-small text-muted-foreground">
                                {place.crowdLevel === "low" && "Great time to visit! Very few tourists right now."}
                                {place.crowdLevel === "moderate" && "Moderate crowd. Expect some waiting time."}
                                {place.crowdLevel === "high" && "Very crowded right now. Consider visiting later."}
                            </p>
                        </div>

                        {/* Booking Integrations */}
                        <div className="bg-card rounded-2xl p-6 shadow-card space-y-4">
                            <div>
                                <h3 className="text-card-title mb-3">Book a Ride</h3>
                                <div className="grid grid-cols-2 gap-2">
                                    <a href={`https://m.uber.com/ul/?action=setPickup&client_id=YOUR_CLIENT_ID&pickup=my_location&dropoff[formatted_address]=${encodeURIComponent(place.name + ', Patna')}`} target="_blank" rel="noopener noreferrer">
                                        <Button variant="outline" className="w-full text-xs h-9 justify-start bg-secondary/50">Uber 🚗</Button>
                                    </a>
                                    <a href={`https://book.olacabs.com/?drop_lat=&drop_lng=&drop_name=${encodeURIComponent(place.name + ', Patna')}`} target="_blank" rel="noopener noreferrer">
                                        <Button variant="outline" className="w-full text-xs h-9 justify-start bg-secondary/50">Ola 🚕</Button>
                                    </a>
                                    <a href={`https://rapido.onelink.me/`} target="_blank" rel="noopener noreferrer" className="col-span-2">
                                        <Button variant="outline" className="w-full text-xs h-9 justify-start bg-secondary/50">Rapido 🏍️</Button>
                                    </a>
                                </div>
                            </div>

                            <hr className="border-border" />

                            <div>
                                {place.category === 'Food' ? (
                                    <>
                                        <h3 className="text-card-title mb-3">Order or Reserve</h3>
                                        <div className="grid grid-cols-2 gap-2">
                                            <a href={`https://www.zomato.com/patna/restaurants?search=${encodeURIComponent(place.name)}`} target="_blank" rel="noopener noreferrer">
                                                <Button variant="outline" className="w-full text-xs h-9 bg-red-50 text-red-600 border-red-100 hover:bg-red-100">Zomato 🍽️</Button>
                                            </a>
                                            <a href={`https://www.swiggy.com/city/patna`} target="_blank" rel="noopener noreferrer">
                                                <Button variant="outline" className="w-full text-xs h-9 bg-orange-50 text-orange-600 border-orange-100 hover:bg-orange-100">Swiggy 🛵</Button>
                                            </a>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <h3 className="text-card-title mb-3">Nearby Stay</h3>
                                        <div className="grid grid-cols-2 gap-2">
                                            <a href={`https://www.booking.com/searchresults.html?ss=${encodeURIComponent('Patna near ' + place.name)}`} target="_blank" rel="noopener noreferrer">
                                                <Button variant="outline" className="w-full text-xs h-9 bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-100">Booking 🏨</Button>
                                            </a>
                                            <a href={`https://www.oyorooms.com/search?location=${encodeURIComponent('Patna')}`} target="_blank" rel="noopener noreferrer">
                                                <Button variant="outline" className="w-full text-xs h-9 bg-red-50 text-red-600 border-red-100 hover:bg-red-100">OYO 🛏️</Button>
                                            </a>
                                            <a href={`https://www.airbnb.co.in/s/Patna--Bihar--India/homes`} target="_blank" rel="noopener noreferrer" className="col-span-2">
                                                <Button variant="outline" className="w-full text-xs h-9 bg-rose-50 text-rose-600 border-rose-100 hover:bg-rose-100">Airbnb 🏡</Button>
                                            </a>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Nearby Places */}
                <div className="mt-16">
                    <h2 className="text-section mb-6">Nearby Places</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        {nearbyPlaces.map((p) => (
                            <PlaceCard
                                key={p.id}
                                name={p.name}
                                image={p.image}
                                category={p.category}
                                crowdLevel={p.crowdLevel}
                                href={`/explore/${p.slug}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
