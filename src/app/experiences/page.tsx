import { ExperienceCard } from "@/components/experience-card";
import { SectionHeader } from "@/components/section-header";
import { experiences } from "@/lib/data";

export default function ExperiencesPage() {
    return (
        <div className="pt-24 pb-16">
            <div className="container-app">
                <SectionHeader
                    title="Local Experiences"
                    subtitle="Discover authentic activities and tours in Patna curated by local experts"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children">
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

                {/* Info Section */}
                <div className="mt-16 bg-card rounded-2xl p-8 shadow-card text-center max-w-2xl mx-auto">
                    <h3 className="text-section mb-3">Want to list your experience?</h3>
                    <p className="text-body text-muted-foreground mb-6">
                        Are you a local guide or tour operator in Patna? Partner with CrowdSense to reach more travelers.
                    </p>
                    <a href="mailto:hello@crowdsense.in" className="text-sm font-semibold text-primary hover:underline underline-offset-4">
                        Contact us at hello@crowdsense.in →
                    </a>
                </div>
            </div>
        </div>
    );
}
