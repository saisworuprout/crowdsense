import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/section-header";

const blogPosts = [
    {
        slug: "best-places-in-patna",
        title: "10 Best Places to Visit in Patna",
        excerpt: "Discover the top attractions in Patna — from the iconic Golghar to the serene Buddha Smriti Park. A complete guide for first-time visitors.",
        image: "https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?w=800&h=400&fit=crop",
        date: "March 2026",
        readTime: "5 min read",
        category: "Guide",
    },
    {
        slug: "one-day-itinerary-patna",
        title: "Perfect 1-Day Itinerary for Patna",
        excerpt: "Short on time? Here's the ultimate one-day Patna itinerary covering history, food, and culture — optimized to avoid crowds.",
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&h=400&fit=crop",
        date: "March 2026",
        readTime: "4 min read",
        category: "Itinerary",
    },
    {
        slug: "top-food-spots-patna",
        title: "Top 7 Food Spots You Can't Miss in Patna",
        excerpt: "From the legendary litti-chokha to the best sweets — a foodie's guide to the culinary heart of Bihar.",
        image: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=800&h=400&fit=crop",
        date: "February 2026",
        readTime: "6 min read",
        category: "Food",
    },
    {
        slug: "hidden-gems-bihar",
        title: "Hidden Gems Near Patna You Must Explore",
        excerpt: "Go beyond the tourist trail — discover lesser-known wonders around Patna including Rajgir, Nalanda, and Vaishali.",
        image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=400&fit=crop",
        date: "February 2026",
        readTime: "7 min read",
        category: "Explore",
    },
];

export default function BlogPage() {
    return (
        <div className="pt-24 pb-16">
            <div className="container-app">
                <SectionHeader
                    title="CrowdSense Blog"
                    subtitle="Travel tips, hidden gems, and insider guides for Patna"
                    align="center"
                />

                {/* Featured Post */}
                <Link href={`/blog/${blogPosts[0].slug}`} className="block mb-12">
                    <div className="group relative rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover hover-lift">
                        <div className="relative h-80 md:h-96">
                            <Image
                                src={blogPosts[0].image}
                                alt={blogPosts[0].title}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-8">
                            <span className="text-xs font-bold bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full">
                                {blogPosts[0].category}
                            </span>
                            <h2 className="text-2xl md:text-3xl font-bold text-white mt-3">{blogPosts[0].title}</h2>
                            <p className="text-white/80 text-sm mt-2 max-w-xl">{blogPosts[0].excerpt}</p>
                            <div className="flex items-center gap-4 mt-4 text-white/60 text-xs">
                                <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {blogPosts[0].date}</span>
                                <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {blogPosts[0].readTime}</span>
                            </div>
                        </div>
                    </div>
                </Link>

                {/* Blog Grid */}
                <div className="grid md:grid-cols-3 gap-8 stagger-children">
                    {blogPosts.slice(1).map((post) => (
                        <Link key={post.slug} href={`/blog/${post.slug}`}>
                            <article className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover hover-lift">
                                <div className="relative h-48">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                </div>
                                <div className="p-5">
                                    <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                                        {post.category}
                                    </span>
                                    <h3 className="text-card-title mt-1 group-hover:text-primary transition-colors">{post.title}</h3>
                                    <p className="text-small text-muted-foreground mt-2 line-clamp-2">{post.excerpt}</p>
                                    <div className="flex items-center gap-3 mt-4 text-xs text-muted-foreground">
                                        <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {post.date}</span>
                                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime}</span>
                                    </div>
                                </div>
                            </article>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
