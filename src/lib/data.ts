// Dummy data for development — will be replaced with MongoDB/API data later

export type CrowdLevel = "low" | "moderate" | "high";

export interface Place {
    id: string;
    name: string;
    slug: string;
    category: string;
    image: string;
    crowdLevel: CrowdLevel;
    description: string;
    lat: number;
    lng: number;
    rating: number;
    openingHours: string;
    ticketPrice: string;
    bestVisitTime: string;
}

export interface Experience {
    id: string;
    title: string;
    image: string;
    duration: string;
    price: string;
    provider: string;
}

export const places: Place[] = [
    {
        id: "1",
        name: "Golghar",
        slug: "golghar",
        category: "Historical",
        image: "https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?w=600&h=400&fit=crop",
        crowdLevel: "low",
        description: "A large granary built in 1786 by Captain John Garstin for the British Army. The beehive-shaped structure offers panoramic views of Patna from its summit.",
        lat: 25.6115,
        lng: 85.1376,
        rating: 4.5,
        openingHours: "5:00 AM - 7:00 PM",
        ticketPrice: "₹25",
        bestVisitTime: "Morning",
    },
    {
        id: "2",
        name: "Patna Museum",
        slug: "patna-museum",
        category: "Museums",
        image: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?w=600&h=400&fit=crop",
        crowdLevel: "moderate",
        description: "One of the oldest museums in India, housing an extensive collection of Hindu and Buddhist sculptures, paintings, and artifacts from the Maurya and Gupta periods.",
        lat: 25.6127,
        lng: 85.1190,
        rating: 4.3,
        openingHours: "10:30 AM - 4:30 PM",
        ticketPrice: "₹15",
        bestVisitTime: "Afternoon",
    },
    {
        id: "3",
        name: "Mahavir Mandir",
        slug: "mahavir-mandir",
        category: "Religious",
        image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=600&h=400&fit=crop",
        crowdLevel: "high",
        description: "One of the most revered Hindu temples in North India, dedicated to Lord Hanuman. Located near Patna Junction railway station.",
        lat: 25.6085,
        lng: 85.1406,
        rating: 4.6,
        openingHours: "5:00 AM - 10:00 PM",
        ticketPrice: "Free",
        bestVisitTime: "Early Morning",
    },
    {
        id: "4",
        name: "Buddha Smriti Park",
        slug: "buddha-smriti-park",
        category: "Nature",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
        crowdLevel: "low",
        description: "A serene park dedicated to Lord Buddha, featuring a Patliputra Karuna Stupa, meditation centre, Bodhi tree, and a museum.",
        lat: 25.6119,
        lng: 85.1371,
        rating: 4.2,
        openingHours: "9:00 AM - 6:00 PM",
        ticketPrice: "₹30",
        bestVisitTime: "Evening",
    },
    {
        id: "5",
        name: "Nalanda University",
        slug: "nalanda-university",
        category: "Historical",
        image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&h=400&fit=crop",
        crowdLevel: "low",
        description: "The ancient ruins of Nalanda, one of the world's first residential universities, dating back to the 5th century. A UNESCO World Heritage Site.",
        lat: 25.1357,
        lng: 85.4428,
        rating: 4.8,
        openingHours: "9:00 AM - 5:00 PM",
        ticketPrice: "₹45",
        bestVisitTime: "Morning",
    },
    {
        id: "6",
        name: "Gandhi Maidan",
        slug: "gandhi-maidan",
        category: "Nature",
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&h=400&fit=crop",
        crowdLevel: "moderate",
        description: "A historic ground in the heart of Patna where Mahatma Gandhi held public rallies. Now a popular recreational space with a large statue of Gandhi.",
        lat: 25.6112,
        lng: 85.1302,
        rating: 4.1,
        openingHours: "Open 24 hours",
        ticketPrice: "Free",
        bestVisitTime: "Evening",
    },
    {
        id: "7",
        name: "Rajgir",
        slug: "rajgir",
        category: "Historical",
        image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=400&fit=crop",
        crowdLevel: "moderate",
        description: "An ancient city surrounded by hills, known for its hot springs, Jain and Buddhist temples, and the Gridhrakuta Peak.",
        lat: 25.0280,
        lng: 85.4230,
        rating: 4.4,
        openingHours: "6:00 AM - 6:00 PM",
        ticketPrice: "₹30",
        bestVisitTime: "Morning",
    },
];

export const experiences: Experience[] = [
    {
        id: "1",
        title: "Authentic Bihari Food Walk",
        image: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=600&h=400&fit=crop",
        duration: "3 Hours",
        price: "₹799",
        provider: "Patna Food Tours",
    },
    {
        id: "2",
        title: "Heritage Temple Tour",
        image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&h=400&fit=crop",
        duration: "4 Hours",
        price: "₹599",
        provider: "Bihar Heritage Walks",
    },
    {
        id: "3",
        title: "Local Guide Services",
        image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=400&fit=crop",
        duration: "Full Day",
        price: "₹1,499",
        provider: "Patna Explorers",
    },
    {
        id: "4",
        title: "Evening Market Tour",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=400&fit=crop",
        duration: "2 Hours",
        price: "₹499",
        provider: "Street Culture Bihar",
    },
];

export const sampleItinerary = [
    {
        day: 1,
        title: "Day 1 — Historical Patna",
        items: [
            { time: "Morning", place: "Golghar", note: "Climb to the top for city views" },
            { time: "Afternoon", place: "Patna Museum", note: "Explore Mauryan artifacts" },
            { time: "Evening", place: "Gandhi Maidan", note: "Sunset walk" },
        ],
    },
    {
        day: 2,
        title: "Day 2 — Spiritual & Nature",
        items: [
            { time: "Morning", place: "Mahavir Mandir", note: "Peaceful morning darshan" },
            { time: "Afternoon", place: "Buddha Smriti Park", note: "Meditation & museum" },
            { time: "Evening", place: "Local Market", note: "Street food tasting" },
        ],
    },
];
