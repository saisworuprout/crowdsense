import mongoose, { Schema, Document } from "mongoose";

export interface ITrip extends Document {
    userId: mongoose.Types.ObjectId;
    title: string;
    startDate: Date;
    endDate: Date;
    days: number;
    budget: "budget" | "medium" | "luxury";
    interests: string[];
    itinerary: {
        day: number;
        title: string;
        items: {
            time: string;
            placeId: mongoose.Types.ObjectId;
            note: string;
        }[];
    }[];
}

const TripSchema: Schema = new Schema(
    {
        userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
        title: { type: String, required: true },
        startDate: { type: Date, required: true },
        endDate: { type: Date, required: true },
        days: { type: Number, required: true },
        budget: {
            type: String,
            enum: ["budget", "medium", "luxury"],
            required: true,
        },
        interests: [{ type: String }],
        itinerary: [
            {
                day: { type: Number, required: true },
                title: { type: String, required: true },
                items: [
                    {
                        time: { type: String, required: true },
                        placeId: { type: Schema.Types.ObjectId, ref: "Place", required: true },
                        note: { type: String },
                    },
                ],
            },
        ],
    },
    { timestamps: true }
);

export const Trip = mongoose.models.Trip || mongoose.model<ITrip>("Trip", TripSchema);
