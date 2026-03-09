import { NextResponse } from "next/server";

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const lat = searchParams.get("lat") || "25.5941"; // Default to Patna
        const lon = searchParams.get("lon") || "85.1376";

        const apiKey = process.env.OPENWEATHER_API_KEY;

        if (!apiKey) {
            // Mock data if no API key is set
            return NextResponse.json({
                success: true,
                data: { temp: 32, condition: "Sunny", humidity: 45, windSpeed: 12 },
                mock: true
            });
        }

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
        );
        const weatherData = await response.json();

        if (!response.ok) {
            throw new Error(weatherData.message || "Failed to fetch weather");
        }

        return NextResponse.json({
            success: true,
            data: {
                temp: Math.round(weatherData.main.temp),
                condition: weatherData.weather[0].main,
                humidity: weatherData.main.humidity,
                windSpeed: Math.round(weatherData.wind.speed * 3.6), // Convert m/s to km/h
            },
        });
    } catch (error: any) {
        console.error("Weather API Route Error:", error);
        return NextResponse.json(
            { success: false, error: "Server Error", details: error.message },
            { status: 500 }
        );
    }
}
