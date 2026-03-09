"use client";

import { useState } from "react";
import { Calendar, Heart, Compass, Users, MapPin, Clock, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SectionHeader } from "@/components/section-header";
import { cn } from "@/lib/utils";

const interestOptions = ["Historical", "Food", "Religious", "Nature", "Museums"];

export default function TripsPage() {
    const [step, setStep] = useState(1);
    const [days, setDays] = useState("2");
    const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
    const [budget, setBudget] = useState("medium");
    const [showItinerary, setShowItinerary] = useState(false);
    const [loading, setLoading] = useState(false);
    const [generatedItinerary, setGeneratedItinerary] = useState<any[] | null>(null);

    const toggleInterest = (interest: string) => {
        setSelectedInterests((prev) =>
            prev.includes(interest)
                ? prev.filter((i) => i !== interest)
                : [...prev, interest]
        );
    };

    const generateItinerary = async () => {
        setStep(4);
        setLoading(true);
        setShowItinerary(false);

        try {
            const res = await fetch("/api/generate-trip", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    days: parseInt(days) || 2,
                    interests: selectedInterests,
                    groupSize: "Solo"
                })
            });
            const result = await res.json();
            if (result.success && result.data) {
                setGeneratedItinerary(result.data);
                setShowItinerary(true);
            }
        } catch (error) {
            console.error("Failed to generate trip:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="pt-24 pb-16">
            <div className="container-app">
                <SectionHeader
                    title="Plan Your Trip"
                    subtitle="Tell us your preferences and we'll create the perfect Patna itinerary"
                    align="center"
                />

                {/* Step Indicator */}
                <div className="flex items-center justify-center gap-2 mb-12">
                    {[1, 2, 3].map((s) => (
                        <div key={s} className="flex items-center gap-2">
                            <div
                                className={cn(
                                    "h-9 w-9 rounded-full flex items-center justify-center text-sm font-bold transition-all",
                                    step >= s
                                        ? "bg-primary text-primary-foreground"
                                        : "bg-secondary text-muted-foreground"
                                )}
                            >
                                {s}
                            </div>
                            {s < 3 && (
                                <div className={cn("w-16 h-0.5", step > s ? "bg-primary" : "bg-border")} />
                            )}
                        </div>
                    ))}
                </div>

                {/* Step Content */}
                <div className="max-w-xl mx-auto">
                    {/* Step 1: Dates */}
                    {step === 1 && (
                        <div className="bg-card rounded-2xl p-8 shadow-card animate-fade-in">
                            <div className="flex items-center gap-3 mb-6">
                                <Calendar className="h-6 w-6 text-primary" />
                                <h3 className="text-section">Trip Duration</h3>
                            </div>
                            <label className="text-sm text-muted-foreground mb-2 block">
                                How many days are you visiting?
                            </label>
                            <Input
                                type="number"
                                min="1"
                                max="7"
                                value={days}
                                onChange={(e) => setDays(e.target.value)}
                                className="h-12 rounded-xl text-lg"
                            />
                            <Button
                                onClick={() => setStep(2)}
                                className="w-full mt-6 rounded-xl h-12 btn-press"
                            >
                                Next <ArrowRight className="h-4 w-4 ml-2" />
                            </Button>
                        </div>
                    )}

                    {/* Step 2: Interests */}
                    {step === 2 && (
                        <div className="bg-card rounded-2xl p-8 shadow-card animate-fade-in">
                            <div className="flex items-center gap-3 mb-6">
                                <Heart className="h-6 w-6 text-primary" />
                                <h3 className="text-section">Your Interests</h3>
                            </div>
                            <p className="text-sm text-muted-foreground mb-4">Select what you love</p>
                            <div className="flex flex-wrap gap-3">
                                {interestOptions.map((interest) => (
                                    <button
                                        key={interest}
                                        onClick={() => toggleInterest(interest)}
                                        className={cn(
                                            "px-5 py-2.5 rounded-full text-sm font-medium transition-all btn-press",
                                            selectedInterests.includes(interest)
                                                ? "bg-primary text-primary-foreground"
                                                : "bg-secondary text-muted-foreground hover:bg-secondary/80"
                                        )}
                                    >
                                        {interest}
                                    </button>
                                ))}
                            </div>
                            <div className="flex gap-3 mt-6">
                                <Button variant="outline" onClick={() => setStep(1)} className="flex-1 rounded-xl h-12">
                                    Back
                                </Button>
                                <Button onClick={() => setStep(3)} className="flex-1 rounded-xl h-12 btn-press">
                                    Next <ArrowRight className="h-4 w-4 ml-2" />
                                </Button>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Budget */}
                    {step === 3 && (
                        <div className="bg-card rounded-2xl p-8 shadow-card animate-fade-in">
                            <div className="flex items-center gap-3 mb-6">
                                <Compass className="h-6 w-6 text-primary" />
                                <h3 className="text-section">Travel Style</h3>
                            </div>
                            <div className="grid grid-cols-3 gap-3">
                                {[
                                    { value: "budget", label: "Budget", desc: "Under ₹2000/day" },
                                    { value: "medium", label: "Comfort", desc: "₹2000-5000/day" },
                                    { value: "luxury", label: "Premium", desc: "₹5000+/day" },
                                ].map((option) => (
                                    <button
                                        key={option.value}
                                        onClick={() => setBudget(option.value)}
                                        className={cn(
                                            "p-4 rounded-xl text-center transition-all border-2",
                                            budget === option.value
                                                ? "border-primary bg-primary/5"
                                                : "border-transparent bg-secondary hover:bg-secondary/80"
                                        )}
                                    >
                                        <p className="text-sm font-semibold">{option.label}</p>
                                        <p className="text-xs text-muted-foreground mt-1">{option.desc}</p>
                                    </button>
                                ))}
                            </div>
                            <div className="flex gap-3 mt-6">
                                <Button variant="outline" onClick={() => setStep(2)} className="flex-1 rounded-xl h-12">
                                    Back
                                </Button>
                                <Button onClick={generateItinerary} className="flex-1 rounded-xl h-12 btn-press" disabled={loading}>
                                    Generate Itinerary ✨
                                </Button>
                            </div>
                        </div>
                    )}

                    {/* Step 4: Loading or Generated Itinerary */}
                    {step === 4 && (
                        <div className="animate-fade-in">
                            {loading ? (
                                <div className="bg-card rounded-2xl p-8 shadow-card mb-6 flex flex-col items-center justify-center min-h-[300px]">
                                    <Loader2 className="h-10 w-10 animate-spin text-primary mb-4" />
                                    <h3 className="text-lg font-bold">Building your perfect trip...</h3>
                                    <p className="text-sm text-muted-foreground mt-2">Analyzing distances, crowds, and categories</p>
                                </div>
                            ) : showItinerary && generatedItinerary ? (
                                <>
                                    <div className="bg-card rounded-2xl p-8 shadow-card mb-6">
                                        <div className="flex items-center justify-between mb-6">
                                            <h3 className="text-section">Your Itinerary</h3>
                                            <span className="text-xs bg-crowd-low/10 text-crowd-low font-bold px-3 py-1 rounded-full border border-crowd-low/20">
                                                Smart Generated
                                            </span>
                                        </div>
                                        <p className="text-sm text-muted-foreground mb-6 pb-6 border-b border-border">
                                            {days} days • {selectedInterests.join(", ") || "All interests"} • {budget === "budget" ? "Budget" : budget === "luxury" ? "Premium" : "Comfort"} style
                                        </p>

                                        {generatedItinerary.map((day) => (
                                            <div key={day.day} className="mb-8 last:mb-0">
                                                <h4 className="text-card-title mb-4 flex items-center gap-2">
                                                    <span className="h-8 w-8 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center shadow-md">
                                                        {day.day}
                                                    </span>
                                                    {day.title}
                                                </h4>
                                                <div className="space-y-4 ml-4 border-l-2 border-primary/20 pl-6 py-2">
                                                    {day.items.map((item: any, idx: number) => (
                                                        <div key={idx} className="relative group">
                                                            <div className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-background border-2 border-primary group-hover:bg-primary transition-colors" />
                                                            <div className="flex items-start justify-between bg-secondary/30 p-3 rounded-lg hover:bg-secondary/60 transition-colors">
                                                                <div>
                                                                    <p className="text-xs font-bold text-primary uppercase tracking-wider mb-1">{item.time}</p>
                                                                    <p className="text-sm font-bold text-foreground">{item.place}</p>
                                                                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{item.note}</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex gap-3">
                                        <Button variant="outline" onClick={() => { setStep(1); setShowItinerary(false); }} className="flex-1 rounded-xl h-12">
                                            Start Over
                                        </Button>
                                        <Button className="flex-1 rounded-xl h-12 btn-press shadow-md">
                                            Save to Profile
                                        </Button>
                                    </div>
                                </>
                            ) : null}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
