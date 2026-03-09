import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { Place } from "@/lib/models/Place";

export async function GET(
    request: Request,
    { params }: { params: { slug: string } }
) {
    try {
        await connectDB();

        const place = await Place.findOne({ slug: params.slug });

        if (!place) {
            return NextResponse.json(
                { success: false, error: "Place not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({ success: true, data: place });
    } catch (error: any) {
        console.error("Error fetching place by slug:", error);
        return NextResponse.json(
            { success: false, error: "Server Error", details: error.message },
            { status: 500 }
        );
    }
}
