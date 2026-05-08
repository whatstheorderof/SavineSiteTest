export type ContentPackagePlan = {
  name: string
  features: string[]
  price: string
}

export type ContentPackageCategory = {
  title: string
  description: string
  plans: ContentPackagePlan[]
}

export const contentPackagesData: ContentPackageCategory[] = [
  {
    title: "Videography Packages",
    description:
      "High-impact video content crafted in 4K to capture atmosphere, detail, and emotion.",
    plans: [
      {
        name: "Standard",
        features: [
          "2 reels",
          "4K resolution",
          "20–30 seconds each",
          "3–5 day turnaround",
        ],
        price: "£1,093",
      },
      {
        name: "Premium",
        features: [
          "6 reels",
          "4K resolution",
          "20–30 seconds each",
          "3–5 day turnaround",
        ],
        price: "£1,898",
      },
      {
        name: "Deluxe",
        features: [
          "12 reels",
          "4K resolution",
          "20–30 seconds each",
          "3–5 day turnaround",
        ],
        price: "£3,163",
      },
    ],
  },
  {
    title: "Photography Packages",
    description:
      "Editorial photography sessions designed to tell your story with depth and elegance.",
    plans: [
      {
        name: "Standard",
        features: [
          "2 hour session",
          "Minimum 30 images",
          "2–4 day turnaround",
        ],
        price: "£460",
      },
      {
        name: "Premium",
        features: [
          "4 hour session",
          "Minimum 50 images",
          "3–5 day turnaround",
        ],
        price: "£748",
      },
    ],
  },
  {
    title: "Organic Reels Packages",
    description:
      "Trend-aware iPhone reels that keep your brand visible, vibrant, and timely.",
    plans: [
      {
        name: "Standard",
        features: [
          "8 iPhone reels",
          "4K resolution",
          "Trendy ideas & creative direction",
          "Edited and delivered within 2–3 days",
        ],
        price: "£920",
      },
      {
        name: "Premium",
        features: [
          "12 iPhone reels",
          "4K resolution",
          "Trendy ideas & creative direction",
          "Edited and delivered within 2–3 days",
        ],
        price: "£1,265",
      },
      {
        name: "Deluxe",
        features: [
          "20 iPhone reels",
          "4K resolution",
          "Trendy ideas & creative direction",
          "Edited and delivered within 5–7 days",
        ],
        price: "£2,300",
      },
    ],
  },
]
