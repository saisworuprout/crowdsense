import Link from "next/link";
import { ArrowRight, Compass, Route, Zap, MapPin, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceCard } from "@/components/place-card";
import { ExperienceCard } from "@/components/experience-card";
import { WeatherCard } from "@/components/weather-card";
import { RouteCard } from "@/components/route-card";
import { SectionHeader } from "@/components/section-header";
import { places, experiences, sampleItinerary } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      {/* =============== HERO SECTION =============== */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-blue-50/30 -z-10" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-100/20 rounded-full blur-3xl -z-10" />

        <div className="container-app">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left — Text */}
            <div className="animate-fade-in">
              <h1 className="text-hero max-w-xl">
                Plan Your Perfect{" "}
                <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  Patna Trip
                </span>{" "}
                in Minutes
              </h1>
              <p className="text-sub text-muted-foreground mt-5 max-w-lg">
                Discover places, understand crowd levels, book services, and generate
                smart itineraries — all in one place.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <Link href="/trips">
                  <Button size="lg" className="rounded-full px-8 btn-press gap-2">
                    Start Planning <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/explore">
                  <Button variant="outline" size="lg" className="rounded-full px-8 btn-press">
                    Explore Places
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right — Floating Cards */}
            <div className="relative hidden lg:block h-[420px]">
              <div className="absolute top-0 right-0 w-72 animate-float" style={{ animationDelay: "0s" }}>
                <WeatherCard
                  temperature={28}
                  condition="Sunny"
                  humidity={65}
                  windSpeed={12}
                />
              </div>
              <div className="absolute bottom-0 left-0 w-72 animate-float" style={{ animationDelay: "1s" }}>
                <RouteCard
                  from="Patna Airport"
                  to="Golghar"
                  distance="7 km"
                  time="20 min"
                  bestTime="Morning"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =============== HOW IT WORKS =============== */}
      <section className="py-20 bg-secondary/30">
        <div className="container-app">
          <SectionHeader
            title="How It Works"
            subtitle="Plan your trip in three simple steps"
            align="center"
          />

          <div className="grid md:grid-cols-3 gap-8 stagger-children">
            {[
              {
                icon: Compass,
                step: "1",
                title: "Choose your dates & interests",
                desc: "Tell us when you're visiting and what you love — history, food, nature, or temples.",
              },
              {
                icon: Zap,
                step: "2",
                title: "Get personalized itinerary",
                desc: "Our smart engine builds a day-by-day plan optimized for crowd levels and travel time.",
              },
              {
                icon: Route,
                step: "3",
                title: "Book and explore with live updates",
                desc: "Book rides, hotels, and experiences. Get real-time crowd data as you explore.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-card rounded-2xl p-8 shadow-card hover:shadow-card-hover hover-lift text-center"
              >
                <div className="h-14 w-14 rounded-2xl bg-primary/5 flex items-center justify-center mx-auto mb-5">
                  <item.icon className="h-7 w-7 text-primary" />
                </div>
                <div className="text-xs font-bold text-muted-foreground mb-2 uppercase tracking-widest">
                  Step {item.step}
                </div>
                <h3 className="text-card-title mb-2">{item.title}</h3>
                <p className="text-small text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =============== POPULAR ATTRACTIONS =============== */}
      <section className="py-20">
        <div className="container-app">
          <div className="flex items-end justify-between mb-8">
            <SectionHeader
              title="Popular Attractions"
              subtitle="Explore the most loved places in Patna"
              className="mb-0"
            />
            <Link
              href="/explore"
              className="hidden md:inline-flex text-sm font-semibold text-primary hover:underline underline-offset-4 items-center gap-1"
            >
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            {places.slice(0, 4).map((place) => (
              <PlaceCard
                key={place.id}
                name={place.name}
                image={place.image}
                category={place.category}
                crowdLevel={place.crowdLevel}
                href={`/explore/${place.slug}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =============== SMART ITINERARY PREVIEW =============== */}
      <section className="py-20 bg-secondary/30">
        <div className="container-app">
          <SectionHeader
            title="Smart Itinerary Preview"
            subtitle="See how CrowdSense builds your perfect trip"
            align="center"
          />

          <div className="max-w-2xl mx-auto bg-card rounded-2xl p-8 shadow-card">
            {sampleItinerary.map((day) => (
              <div key={day.day} className="mb-8 last:mb-0">
                <h3 className="text-card-title mb-4 flex items-center gap-2">
                  <span className="h-8 w-8 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                    {day.day}
                  </span>
                  {day.title}
                </h3>
                <div className="space-y-3 ml-4 border-l-2 border-border pl-6">
                  {day.items.map((item, idx) => (
                    <div key={idx} className="relative">
                      <div className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary/30 border-2 border-primary" />
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                        {item.time}
                      </p>
                      <p className="text-sm font-semibold">{item.place}</p>
                      <p className="text-small text-muted-foreground">{item.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =============== EXPERIENCES =============== */}
      <section className="py-20">
        <div className="container-app">
          <div className="flex items-end justify-between mb-8">
            <SectionHeader
              title="Local Experiences"
              subtitle="Discover authentic Patna activities"
              className="mb-0"
            />
            <Link
              href="/experiences"
              className="hidden md:inline-flex text-sm font-semibold text-primary hover:underline underline-offset-4 items-center gap-1"
            >
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            {experiences.map((exp) => (
              <ExperienceCard
                key={exp.id}
                name={exp.title}
                image={exp.image}
                duration={exp.duration}
                price={exp.price}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =============== CTA SECTION =============== */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container-app text-center">
          <h2 className="text-section text-primary-foreground max-w-md mx-auto">
            Ready to explore Patna like never before?
          </h2>
          <p className="text-sub opacity-70 mt-4 max-w-lg mx-auto">
            Create your free account and start planning your perfect trip today.
          </p>
          <div className="flex justify-center gap-4 mt-8">
            <Link href="/sign-up">
              <Button
                size="lg"
                className="rounded-full px-10 bg-white text-primary hover:bg-white/90 btn-press"
              >
                Get Started Free
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
