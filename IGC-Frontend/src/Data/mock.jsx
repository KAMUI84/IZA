export const products = Array.from({ length: 16 }).map((_, i) => {
  const id = i + 1;
  return {
    id,
    name: `Premium Product ${id}`,
    price: (id * 2500) + 499,
    tag: id % 3 === 0 ? "Top" : id % 3 === 1 ? "New" : "Deal",
    category: ["Electronics", "Fashion", "Home", "Beauty"][id % 4],
    seller: ["Kigali Mart", "Rwanda Styles", "Africa Tech", "HomePro"][id % 4],
    rating: (3.8 + (id % 12) * 0.1).toFixed(1),
    images: [1, 2, 3].map(n => `https://picsum.photos/seed/iwacu-${id}-${n}/900/600`)
  };
});

export const aiSuggestions = [
  "wireless earbuds",
  "smart watch",
  "men’s sneakers",
  "home décor",
  "kitchen tools",
  "gaming mouse",
  "laptop bag",
  "perfume",
];

export const trendingSearches = ["iPhone cases", "Bluetooth speaker", "Air fryer", "Hoodies"];
