import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { Place } from "@/lib/models/Place";
import { Experience } from "@/lib/models/Experience";
import { places, experiences } from "@/lib/data";

export async function GET() {
    try {
        await connectDB();

        // Clear existing data to avoid duplicates on multiple runs
        await Place.deleteMany({});
        await Experience.deleteMany({});

        // Map `lat/lng` into nested location object for Places
        const mappedPlaces = places.map((p) => {
            const { id, lat, lng, ...rest } = p;
            return {
                ...rest,
                location: {
                    lat,
                    lng,
                    address: "Patna, Bihar, India", // Default address
                },
                popularTimes: [], // Blank array for now
            };
        });

        // Map away ID for experiences and add missing fields
        const mappedExperiences = experiences.map((e) => {
            const { id, ...rest } = e;
            const slug = rest.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
            return {
                ...rest,
                slug,
                description: `Experience the best of ${rest.title} provided by ${rest.provider}. Learn and explore with our guided experiences.`,
                category: "Tour" // Default mapping
            };
        })

        const insertedPlaces = await Place.insertMany(mappedPlaces);
        const insertedExp = await Experience.insertMany(mappedExperiences);

        return NextResponse.json({
            success: true,
            message: "Database seeded successfully!",
            placesCount: insertedPlaces.length,
            experiencesCount: insertedExp.length,
        });
    } catch (error: any) {
        console.error("Seed Error:", error);
        return NextResponse.json(
            { success: false, error: "Seed failed", details: error.message },
            { status: 500 }
        );
    }
}
