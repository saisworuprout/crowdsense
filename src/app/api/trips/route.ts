import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import connectDB from "@/lib/mongodb";
import { Trip } from "@/lib/models/Trip";
import { User } from "@/lib/models/User";

// GET user's trips
export async function GET() {
    try {
        const { userId: clerkId } = await auth();
        if (!clerkId) {
            return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
        }

        await connectDB();
        const user = await User.findOne({ clerkId });
        if (!user) {
            return NextResponse.json({ success: false, error: "User profile not found in DB" }, { status: 404 });
        }

        const trips = await Trip.find({ userId: user._id }).sort({ createdAt: -1 });

        return NextResponse.json({ success: true, count: trips.length, data: trips });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: "Server Error" }, { status: 500 });
    }
}

// POST create a new trip
export async function POST(request: Request) {
    try {
        const { userId: clerkId } = await auth();
        if (!clerkId) {
            return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
        }

        await connectDB();
        const user = await User.findOne({ clerkId });
        if (!user) {
            return NextResponse.json({ success: false, error: "User profile not found in DB" }, { status: 404 });
        }

        const body = await request.json();

        // In a real app we would validate 'body' with Zod here
        const trip = await Trip.create({
            ...body,
            userId: user._id,
        });

        return NextResponse.json({ success: true, data: trip }, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: "Server Error", details: error.message }, { status: 500 });
    }
}
