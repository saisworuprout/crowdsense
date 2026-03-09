import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { Place } from "@/lib/models/Place";

// Haversine formula for calculating distance between two coordinates
function getDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
    const R = 6371; // Radius of the earth in km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in km
}

export async function POST(request: Request) {
    try {
        await connectDB();
        const body = await request.json();

        const { days = 2, interests = [], groupSize = "Solo" } = body;

        // Fetch places
        let query: any = {};
        if (interests.length > 0) {
            // Match places that fall into user interests, or just pull all to pick best
            query.category = { $in: interests };
        }

        let availablePlaces = await Place.find(query).lean();

        // Fallback if not enough places for the interests
        if (availablePlaces.length < days * 2) {
            const extraPlaces = await Place.find({ _id: { $nin: availablePlaces.map(p => p._id) } }).limit(days * 3).lean();
            availablePlaces = [...availablePlaces, ...extraPlaces];
        }

        // Basic sorting: Highly rated first, then by distance to create clusters
        availablePlaces.sort((a, b) => b.rating - a.rating);

        const itinerary = [];
        const times = ["Morning", "Afternoon", "Evening"];

        let usedPlaceIds = new Set();
        let currentCenter = availablePlaces[0];

        for (let d = 1; d <= days; d++) {
            const dayItems = [];

            // Pick 3 places per day
            for (let t = 0; t < 3; t++) {
                if (availablePlaces.length === 0) break;

                // Find the closest place to the current center that hasn't been used yet
                let bestPlaceIndex = -1;
                let minDistance = Infinity;

                for (let i = 0; i < availablePlaces.length; i++) {
                    const place = availablePlaces[i];
                    if (usedPlaceIds.has(place._id.toString())) continue;

                    let dist = 0;
                    if (currentCenter && currentCenter.location) {
                        dist = getDistance(
                            currentCenter.location.lat,
                            currentCenter.location.lng,
                            place.location.lat,
                            place.location.lng
                        );
                    }

                    // Weight ratings vs distance
                    const score = dist - (place.rating * 2);

                    if (bestPlaceIndex === -1 || score < minDistance) {
                        minDistance = score;
                        bestPlaceIndex = i;
                    }
                }

                if (bestPlaceIndex !== -1) {
                    const selectedPlace = availablePlaces[bestPlaceIndex];
                    usedPlaceIds.add(selectedPlace._id.toString());
                    currentCenter = selectedPlace; // Update center for next pick

                    dayItems.push({
                        time: times[t],
                        place: selectedPlace.name,
                        note: `Enjoy the ${selectedPlace.category.toLowerCase()} vibe. Crowd is typically ${selectedPlace.crowdLevel}.`
                    });
                }
            }

            itinerary.push({
                day: d,
                title: `Day ${d} — ${groupSize} Adventure`,
                items: dayItems
            });
        }

        return NextResponse.json({ success: true, data: itinerary });

    } catch (error: any) {
        console.error("Trip Engine Error:", error);
        return NextResponse.json(
            { success: false, error: "Failed to generate trip", details: error.message },
            { status: 500 }
        );
    }
}
