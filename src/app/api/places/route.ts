import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { Place } from "@/lib/models/Place";

export async function GET(request: Request) {
    try {
        await connectDB();

        const { searchParams } = new URL(request.url);
        const category = searchParams.get("category");
        const search = searchParams.get("search");

        const query: any = {};
        if (category && category !== "All") {
            query.category = category;
        }
        if (search) {
            query.$or = [
                { name: { $regex: search, $options: "i" } },
                { description: { $regex: search, $options: "i" } },
            ];
        }

        const places = await Place.find(query).sort({ rating: -1 });

        return NextResponse.json({ success: true, count: places.length, data: places });
    } catch (error: any) {
        console.error("Error fetching places:", error);
        return NextResponse.json(
            { success: false, error: "Server Error", details: error.message },
            { status: 500 }
        );
    }
}
