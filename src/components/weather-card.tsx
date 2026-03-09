"use client";

import { useEffect, useState } from "react";
import { Cloud, Sun, CloudRain, CloudSnow, Wind, Droplets, Thermometer, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface WeatherCardProps {
    temperature?: number;
    condition?: string;
    humidity?: number;
    windSpeed?: number;
    city?: string;
    className?: string;
}

const weatherIcons: Record<string, React.ReactNode> = {
    sunny: <Sun className="h-10 w-10 text-amber-400" />,
    clouds: <Cloud className="h-10 w-10 text-gray-400" />,
    cloudy: <Cloud className="h-10 w-10 text-gray-400" />,
    rain: <CloudRain className="h-10 w-10 text-blue-400" />,
    rainy: <CloudRain className="h-10 w-10 text-blue-400" />,
    snow: <CloudSnow className="h-10 w-10 text-cyan-300" />,
    snowy: <CloudSnow className="h-10 w-10 text-cyan-300" />,
    clear: <Sun className="h-10 w-10 text-amber-400" />,
};

export function WeatherCard({
    temperature: initialTemp = 28,
    condition: initialCondition = "Sunny",
    humidity: initialHumidity = 65,
    windSpeed: initialWindSpeed = 12,
    city = "Patna",
    className,
}: WeatherCardProps) {
    const [temperature, setTemperature] = useState(initialTemp);
    const [condition, setCondition] = useState(initialCondition);
    const [humidity, setHumidity] = useState(initialHumidity);
    const [windSpeed, setWindSpeed] = useState(initialWindSpeed);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchWeather = async () => {
            try {
                const res = await fetch("/api/weather");
                const json = await res.json();
                if (json.success && json.data) {
                    setTemperature(json.data.temp);
                    setCondition(json.data.condition);
                    setHumidity(json.data.humidity);
                    setWindSpeed(json.data.windSpeed);
                }
            } catch (error) {
                console.error("Failed to fetch weather data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchWeather();
    }, []);

    const icon = weatherIcons[condition.toLowerCase()] || weatherIcons.sunny;

    return (
        <div
            className={cn(
                "rounded-2xl bg-gradient-to-br from-blue-50 to-sky-50 p-5 shadow-card relative",
                className
            )}
        >
            <div className="flex justify-between items-center mb-3">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                    {city} Weather
                </p>
                {loading && <Loader2 className="h-3.5 w-3.5 animate-spin text-muted-foreground" />}
            </div>

            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    {icon}
                    <div>
                        <p className="text-3xl font-bold">{temperature}°C</p>
                        <p className="text-sm text-muted-foreground capitalize">{condition}</p>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-4 text-sm text-muted-foreground border-t border-blue-100 pt-3">
                <span className="inline-flex items-center gap-1">
                    <Droplets className="h-3.5 w-3.5" />
                    {humidity}%
                </span>
                <span className="inline-flex items-center gap-1">
                    <Wind className="h-3.5 w-3.5" />
                    {windSpeed} km/h
                </span>
            </div>
        </div>
    );
}
