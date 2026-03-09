"use client";

import Image from "next/image";

import { useState } from "react";
import { MapPin, Filter } from "lucide-react";
import Map, { Marker, NavigationControl, Popup } from "react-map-gl/mapbox";
import "mapbox-gl/dist/mapbox-gl.css";
import { SectionHeader } from "@/components/section-header";
import { PlaceCard } from "@/components/place-card";
import { places, Place } from "@/lib/data";
import { cn } from "@/lib/utils";

const filters = ["All", "Historical", "Museums", "Food", "Nature", "Religious"];

export default function MapPage() {
    const [activeFilter, setActiveFilter] = useState("All");
    const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

    const filteredPlaces = activeFilter === "All"
        ? places
        : places.filter(p => p.category === activeFilter);

    return (
        <div className="pt-24 pb-16">
            <div className="container-app">
                <SectionHeader
                    title="Explore the Map"
                    subtitle="Discover attractions, restaurants, hotels, and experiences across Patna"
                />

                {/* Interactive Map */}
                <div className="relative rounded-2xl overflow-hidden h-[500px] mb-8 shadow-card border border-border">
                    <Map
                        mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
                        initialViewState={{
                            longitude: 85.1376,
                            latitude: 25.5941,
                            zoom: 12
                        }}
                        mapStyle="mapbox://styles/mapbox/streets-v12"
                        style={{ width: "100%", height: "100%" }}
                    >
                        <NavigationControl position="top-right" />

                        {filteredPlaces.map((place) => (
                            <Marker
                                key={place.id}
                                longitude={place.lng}
                                latitude={place.lat}
                                anchor="bottom"
                                onClick={(e: any) => {
                                    e.originalEvent.stopPropagation();
                                    setSelectedPlace(place);
                                }}
                            >
                                <div className="cursor-pointer group flex flex-col items-center">
                                    <div className="bg-white rounded-lg shadow-md px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap mb-1 group-hover:-translate-y-1 transition-transform">
                                        <span
                                            className={cn(
                                                "h-2 w-2 rounded-full",
                                                place.crowdLevel === "low" ? "bg-green-500" :
                                                    place.crowdLevel === "moderate" ? "bg-yellow-500" : "bg-red-500"
                                            )}
                                        />
                                        {place.name}
                                    </div>
                                    <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-white" />
                                </div>
                            </Marker>
                        ))}

                        {selectedPlace && (
                            <Popup
                                longitude={selectedPlace.lng}
                                latitude={selectedPlace.lat}
                                anchor="top"
                                onClose={() => setSelectedPlace(null)}
                                closeOnClick={false}
                                className="z-50"
                                maxWidth="300px"
                            >
                                <div className="p-1">
                                    <div className="relative w-full h-32 mb-3">
                                        <Image
                                            src={selectedPlace.image}
                                            alt={selectedPlace.name}
                                            fill
                                            className="object-cover rounded-md"
                                        />
                                    </div>
                                    <h4 className="font-bold text-sm mb-1">{selectedPlace.name}</h4>
                                    <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                                        {selectedPlace.description}
                                    </p>
                                    <a
                                        href={`/explore/${selectedPlace.slug}`}
                                        className="block text-center w-full bg-primary text-primary-foreground py-2 rounded-md text-xs font-medium hover:bg-primary/90 transition-colors"
                                    >
                                        View Details
                                    </a>
                                </div>
                            </Popup>
                        )}
                    </Map>
                </div>

                {/* Filters */}
                <div className="flex items-center gap-2 mb-6">
                    <Filter className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground mr-2">Show:</span>
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={cn(
                                "px-4 py-2 rounded-full text-sm font-medium transition-all btn-press",
                                activeFilter === filter
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-card text-muted-foreground hover:bg-secondary shadow-sm"
                            )}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                {/* Places below map */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
                    {places.map((place) => (
                        <PlaceCard
                            key={place.id}
                            name={place.name}
                            image={place.image}
                            category={place.category}
                            crowdLevel={place.crowdLevel}
                            href={`/explore/${place.slug}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
