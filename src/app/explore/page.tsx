"use client";

import { useState, useMemo } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { PlaceCard } from "@/components/place-card";
import { SectionHeader } from "@/components/section-header";
import { places } from "@/lib/data";
import { cn } from "@/lib/utils";

const categories = ["All", "Historical", "Religious", "Food", "Nature", "Shopping", "Museums"];
const sortOptions = ["Popularity", "Crowd Level", "Rating"];

export default function ExplorePage() {
    const [search, setSearch] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");
    const [activeSort, setActiveSort] = useState("Popularity");

    const filteredPlaces = useMemo(() => {
        let result = places;

        // Search filter
        if (search) {
            result = result.filter(
                (p) =>
                    p.name.toLowerCase().includes(search.toLowerCase()) ||
                    p.category.toLowerCase().includes(search.toLowerCase()) ||
                    p.description.toLowerCase().includes(search.toLowerCase())
            );
        }

        // Category filter
        if (activeCategory !== "All") {
            result = result.filter((p) => p.category === activeCategory);
        }

        // Sort
        if (activeSort === "Crowd Level") {
            const order = { low: 0, moderate: 1, high: 2 };
            result = [...result].sort((a, b) => order[a.crowdLevel] - order[b.crowdLevel]);
        } else if (activeSort === "Rating") {
            result = [...result].sort((a, b) => b.rating - a.rating);
        }

        return result;
    }, [search, activeCategory, activeSort]);

    return (
        <div className="pt-24 pb-16">
            <div className="container-app">
                {/* Header */}
                <SectionHeader
                    title="Explore Patna"
                    subtitle="Discover amazing places, food, temples, and hidden gems"
                />

                {/* Search & Controls */}
                <div className="flex flex-col md:flex-row gap-4 mb-8">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search places, food, temples, museums..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-10 h-12 rounded-xl bg-card shadow-card border-none"
                        />
                    </div>
                </div>

                {/* Category Chips */}
                <div className="flex flex-wrap gap-2 mb-6">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={cn(
                                "px-4 py-2 rounded-full text-sm font-medium transition-all btn-press",
                                activeCategory === cat
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-card text-muted-foreground hover:bg-secondary shadow-sm"
                            )}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Sort */}
                <div className="flex items-center gap-2 mb-8">
                    <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Sort by:</span>
                    {sortOptions.map((option) => (
                        <button
                            key={option}
                            onClick={() => setActiveSort(option)}
                            className={cn(
                                "text-sm font-medium transition-colors",
                                activeSort === option
                                    ? "text-primary underline underline-offset-4"
                                    : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            {option}
                        </button>
                    ))}
                </div>

                {/* Results */}
                {filteredPlaces.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
                        {filteredPlaces.map((place) => (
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
                ) : (
                    <div className="text-center py-20">
                        <p className="text-lg text-muted-foreground">No places found matching your search.</p>
                        <button
                            onClick={() => { setSearch(""); setActiveCategory("All"); }}
                            className="mt-3 text-sm font-semibold text-primary hover:underline"
                        >
                            Clear filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
