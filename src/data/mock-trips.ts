import { Trip } from "@/types";

export const MOCK_TRIPS: Trip[] = [
  {
    id: "1",
    title: "Doi Luang Chiang Dao Stargazing",
    location: "Chiang Dao, Chiang Mai",
    date: "2024-11-15",
    difficulty: 3,
    members: {
      current: 4,
      max: 8,
    },
    budget: 24000,
    costPerPerson: 3000,
    description: "Experience breathtaking views and challenging trails on this iconic mountain. Perfect for adventure seekers looking to push their limits while enjoying stunning natural beauty.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80",
    images: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&q=80",
      "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&q=80"
    ],
    checklist: ["Tent", "Sleeping Bag", "Headlamp", "First Aid Kit"],
    status: "open",
    category: "Trekking",
  },
  {
    id: "2",
    title: "Khao Chang Phueak Adventure",
    location: "Thong Pha Phum, Kanchanaburi",
    date: "2024-12-05",
    difficulty: 2,
    members: {
      current: 9,
      max: 10,
    },
    budget: 15000,
    costPerPerson: 1500,
    description: "Highlights include the Knife Edge ridge. Need 1 more person to confirm the van booking.",
    image: "https://images.unsplash.com/photo-1506152983158-b4a74a01c721?auto=format&fit=crop&q=80&w=1000",
    checklist: ["Hiking Shoes", "Gloves", "Sunscreen"],
    status: "open",
    category: "Hiking",
  },
  {
    id: "3",
    title: "Phu Kradueng Weekend Chill",
    location: "Phu Kradueng, Loei",
    date: "2024-10-20",
    difficulty: 1,
    members: {
      current: 5,
      max: 5,
    },
    budget: 10000,
    costPerPerson: 2000,
    description: "Relaxing trip, eating Moo Krata on the top. Easy pace.",
    image: "https://images.unsplash.com/photo-1502472584811-0a2f2ca45938?auto=format&fit=crop&q=80&w=1000",
    checklist: ["Cash", "Camera", "Jacket"],
    status: "full",
    category: "Camping",
  },
];
