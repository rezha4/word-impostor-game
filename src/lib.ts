export function getRandomInt(max: number): number {
  return Math.floor(Math.random() * max) + 1;
}

export const secretWords = [
  // ⚽ Sports
  { first: "Lionel Messi", second: "Cristiano Ronaldo" },
  { first: "Michael Jordan", second: "LeBron James" },
  { first: "LeBron James", second: "Michael Jordan" },
  { first: "Persija Jakarta", second: "Persebaya Surabaya" },

  // 🎤 Music
  { first: "Taylor Swift", second: "Ariana Grande" },
  { first: "Justin Bieber", second: "Shawn Mendes" },
  { first: "Ed Sheeran", second: "Charlie Puth" },
  { first: "Michael Jackson", second: "Bruno Mars" },
  { first: "Raisa", second: "Isyana Sarasvati" },
  { first: "Noah (Band)", second: "Dewa 19" },
  { first: "Blackpink", second: "Twice" },

  // 🎬 Movies / Characters
  { first: "Iron Man", second: "Captain America" },
  { first: "Spider-Man", second: "Batman" },
  { first: "Harry Potter", second: "Lord Voldemort" },
  { first: "Goku (Dragon Ball)", second: "Naruto Uzumaki" },
  { first: "Elsa (Frozen)", second: "Anna (Frozen)" },
  { first: "Optimus Prime", second: "Megatron" },
  { first: "SpongeBob", second: "Patrick Star" },
  { first: "Joker", second: "Harley Quinn" },
  { first: "Fast & Furious", second: "Transformers" },
  { first: "Dilan", second: "Milea" },

  // 📍 Places
  { first: "Bali", second: "Lombok" },
  { first: "Jakarta", second: "Bandung" },
  { first: "Tokyo", second: "Seoul" },
  { first: "New York", second: "Los Angeles" },
  { first: "Paris", second: "London" },
  { first: "Monas", second: "GBK" },
  { first: "Candi Borobudur", second: "Candi Prambanan" },

  // 🍜 Food / Brands
  { first: "Indomie", second: "Mie Sedap" },
  { first: "Teh Botol Sosro", second: "Frestea" },
  { first: "Kopi Kenangan", second: "Janji Jiwa" },
  { first: "McDonald's", second: "KFC" },
  { first: "Bakso", second: "Soto" },
  { first: "Rendang", second: "Sate" },
  { first: "Nasi Goreng", second: "Mie Goreng" },

  // 💻 Tech / Business
  { first: "Elon Musk", second: "Jeff Bezos" },
  { first: "Steve Jobs", second: "Bill Gates" },
  { first: "TikTok", second: "Instagram" },
  { first: "YouTube", second: "Netflix" },
  { first: "Shopee", second: "Tokopedia" },
  { first: "Gojek", second: "Grab" },
  { first: "Traveloka", second: "Tiket.com" },

  // 💫 Icons / Politics / Misc
  { first: "Barack Obama", second: "Donald Trump" },
  { first: "Jackie Chan", second: "Jet Li" },
  { first: "Joko Widodo", second: "Prabowo Subianto" },
  { first: "Najwa Shihab", second: "Mata Najwa" },
  { first: "Atta Halilintar", second: "Raffi Ahmad" },
  { first: "Agnez Mo", second: "BCL (Bunga Citra Lestari)" },
  { first: "Pevita Pearce", second: "Chelsea Islan" },
  { first: "Upin & Ipin", second: "Ehsan (Upin Ipin)" },
  { first: "Tretan Muslim", second: "Coki Pardede" },
];
