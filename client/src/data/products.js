import { Headphones, Shirt, ChefHat, Sparkles, Droplet, Puzzle, Watch, ShoppingBag } from "lucide-react";

export const PRODUCTS = [
  {
    title: "Wireless Over-Ear Headphones", brand: "SonicWave", meta: "SonicWave · Black",
    icon: Headphones, bg: "from-violet-100 to-violet-300", rating: 4, reviews: "2.3k",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60",
    price: 1499, mrp: 2499, off: "40% OFF", category: "Electronics",
    highlights: ["40mm dynamic drivers for deep bass", "30-hour battery life on a single charge", "Active noise cancellation", "Foldable design with carry pouch"],
    reviewsList: [
      { name: "Arjun M.", rating: 5, date: "2 weeks ago", comment: "Bass is punchy and battery easily lasts the week.", helpful: 12 },
      { name: "Sneha R.", rating: 4, date: "1 month ago", comment: "Comfortable for long calls, ANC could be a bit stronger.", helpful: 6 },
      { name: "Kabir D.", rating: 4, date: "1 month ago", comment: "Good value at this price, folds up neatly for travel.", helpful: 3 },
    ],
  },
  {
    title: "Cotton Regular-Fit Shirt", brand: "Urban Weave", meta: "Urban Weave · Sky Blue",
    icon: Shirt, bg: "from-sky-100 to-sky-300", rating: 5, reviews: "890",
    image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=500&auto=format&fit=crop&q=60",
    price: 449, mrp: 999, off: "55% OFF", category: "Fashion",
    highlights: ["100% breathable cotton", "Regular fit, true to size", "Machine washable", "Available in 5 colors"],
    reviewsList: [
      { name: "Meera K.", rating: 5, date: "5 days ago", comment: "Fabric feels premium, fit is exactly as shown.", helpful: 9 },
      { name: "Rohit V.", rating: 5, date: "3 weeks ago", comment: "Bought two more after trying this one.", helpful: 4 },
      { name: "Farah S.", rating: 4, date: "1 month ago", comment: "Color is slightly lighter than the photo but still nice.", helpful: 2 },
    ],
  },
  {
    title: "Non-Stick Cookware Set (5pc)", brand: "HomeCraft", meta: "HomeCraft · Induction base",
    icon: ChefHat, bg: "from-orange-100 to-orange-300", rating: 4, reviews: "1.1k",
    image: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=500&auto=format&fit=crop&q=60",
    price: 1299, mrp: 1749, off: "25% OFF", category: "Home",
    highlights: ["Induction and gas compatible", "Scratch-resistant non-stick coating", "Includes lids for all pans", "2-year warranty"],
    reviewsList: [
      { name: "Priya N.", rating: 4, date: "1 week ago", comment: "Handles stay cool, easy to clean after cooking.", helpful: 7 },
      { name: "Vikram S.", rating: 5, date: "2 months ago", comment: "Great starter set, coating has held up well so far.", helpful: 5 },
      { name: "Anjali T.", rating: 3, date: "2 months ago", comment: "One lid doesn't sit perfectly flush, otherwise good.", helpful: 1 },
    ],
  },
  {
    title: "Matte Lipstick Combo (3pc)", brand: "Glow Studio", meta: "Glow Studio · Nude tones",
    icon: Sparkles, bg: "from-pink-100 to-pink-300", rating: 4, reviews: "3.4k",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500&auto=format&fit=crop&q=60",
    price: 399, mrp: 569, off: "30% OFF", category: "Beauty",
    highlights: ["Long-lasting matte finish", "Enriched with vitamin E", "Cruelty-free formula", "3 nude shades included"],
    reviewsList: [
      { name: "Ishita B.", rating: 5, date: "4 days ago", comment: "Doesn't dry out my lips like other mattes.", helpful: 15 },
      { name: "Naina P.", rating: 4, date: "2 weeks ago", comment: "Shades are gorgeous, lasts through lunch easily.", helpful: 8 },
      { name: "Ruhi A.", rating: 4, date: "1 month ago", comment: "Great combo for the price, would buy again.", helpful: 3 },
    ],
  },
  {
    title: "Organic Honey, 500g", brand: "FarmFresh", meta: "FarmFresh · Raw & unfiltered",
    icon: Droplet, bg: "from-amber-100 to-amber-300", rating: 5, reviews: "640",
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=500&auto=format&fit=crop&q=60",
    price: 249, mrp: 299, off: "15% OFF", category: "Grocery",
    highlights: ["100% raw and unfiltered", "No added sugar", "Sourced from Himalayan foothills", "Glass jar packaging"],
    reviewsList: [
      { name: "Deepak J.", rating: 5, date: "1 week ago", comment: "Thick, real honey — you can tell it's unfiltered.", helpful: 6 },
      { name: "Lata M.", rating: 5, date: "3 weeks ago", comment: "Great taste, ordering again for the family.", helpful: 4 },
      { name: "Sameer K.", rating: 4, date: "1 month ago", comment: "Packaging could be sturdier for shipping.", helpful: 1 },
    ],
  },
  {
    title: "Wooden Puzzle Set, Age 3+", brand: "PlayNest", meta: "PlayNest · 48 pieces",
    icon: Puzzle, bg: "from-fuchsia-100 to-fuchsia-300", rating: 4, reviews: "510",
    image: "https://images.unsplash.com/photo-1515488042361-404e9250afef?w=500&auto=format&fit=crop&q=60",
    price: 349, mrp: 699, off: "50% OFF", category: "Toys",
    highlights: ["48 chunky wooden pieces", "Non-toxic, water-based paint", "Encourages fine motor skills", "Ideal for ages 3 and up"],
    reviewsList: [
      { name: "Ritu S.", rating: 5, date: "6 days ago", comment: "Sturdy pieces, my daughter plays with it daily.", helpful: 5 },
      { name: "Karan T.", rating: 4, date: "1 month ago", comment: "Good quality wood, colors are vivid.", helpful: 2 },
      { name: "Pooja R.", rating: 4, date: "2 months ago", comment: "A couple of pieces had rough edges but sanded fine.", helpful: 1 },
    ],
  },
  {
    title: "Smartwatch with HR Monitor", brand: "PulseTech", meta: "PulseTech · 1.6\" display",
    icon: Watch, bg: "from-teal-100 to-teal-300", rating: 4, reviews: "4.7k",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60",
    price: 1999, mrp: 2499, off: "20% OFF", category: "Electronics",
    highlights: ["24/7 heart rate monitoring", "Up to 7-day battery life", "1.6\" AMOLED display", "Water resistant up to 50m"],
    reviewsList: [
      { name: "Aditya R.", rating: 4, date: "3 days ago", comment: "Battery easily lasts the week with notifications on.", helpful: 18 },
      { name: "Nisha G.", rating: 5, date: "2 weeks ago", comment: "Display is crisp, heart rate tracking feels accurate.", helpful: 11 },
      { name: "Manoj P.", rating: 3, date: "1 month ago", comment: "Companion app could use more customization.", helpful: 4 },
    ],
  },
  {
    title: "Structured Tote Bag", brand: "Ella & Co", meta: "Ella & Co · Tan",
    icon: ShoppingBag, bg: "from-rose-100 to-rose-300", rating: 5, reviews: "1.9k",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500&auto=format&fit=crop&q=60",
    price: 899, mrp: 1399, off: "35% OFF", category: "Fashion",
    highlights: ["Vegan leather exterior", "Fits a 14-inch laptop", "Magnetic snap closure", "Interior zip pocket"],
    reviewsList: [
      { name: "Tanvi J.", rating: 5, date: "1 week ago", comment: "Looks far more expensive than it costs.", helpful: 9 },
      { name: "Simran K.", rating: 5, date: "3 weeks ago", comment: "Perfect size for work, laptop fits with room to spare.", helpful: 6 },
      { name: "Alia F.", rating: 4, date: "1 month ago", comment: "Lovely bag, strap could be slightly longer.", helpful: 2 },
    ],
  },
];
