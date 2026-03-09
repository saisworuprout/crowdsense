import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { Experience } from "@/lib/models/Experience";

export async function GET() {
    try {
        await connectDB();

        const experiences = await Experience.find({}).sort({ rating: -1 });

        return NextResponse.json({ success: true, count: experiences.length, data: experiences });
    } catch (error: any) {
        console.error("Error fetching experiences:", error);
        return NextResponse.json(
            { success: false, error: "Server Error", details: error.message },
            { status: 500 }
        );
    }
}
