const mongoose = require("mongoose");
const config = require("config");
const Product = require("./models/Product");

const products = [
  {
    name: "Glutathione Brightening Cream",
    category: "brightening",
    price: 1950,
    image: "/images/glutathione-brightening-cream.png",
    largeImage: "/images/glutathione-brightening-cream-large.png",
    description: "Indulge in NeutraGlow's Glutathione Brightening Cream, a radiant symphony of skin-loving ingredients. This luxurious moisturizer quenches your skin's thirst and unveils a captivating brightness.",
    ingredients: "Vitamin C, Glutathione, Niacinamide, Kojic Acid, Alpha Arbutin.",
    howToUse: "Use once daily at night as the final step of your routine. Cleanse thoroughly, take a pea-sized amount and gently massage onto face and neck until fully absorbed."
  },
  {
    name: "Instant Brightening Cleanser Gel",
    category: "brightening",
    price: 1750,
    image: "/images/instant-brightening-cleanser-gel.png",
    description: "A gentle gel cleanser that removes dirt and oil while leaving the skin looking fresh and bright.",
    ingredients: "Vitamin C, Glutathione, Niacinamide.",
    howToUse: "Massage onto wet face morning and night, then rinse well with water."
  },
  {
    name: "20% Vitamin C + Glutathione - Clinical Brightening Serum",
    category: "brightening",
    price: 2450,
    image: "/images/vitamin-c-glutathione-serum.png",
    description: "A concentrated serum that helps even out skin tone and fade the look of dark spots.",
    ingredients: "20% Vitamin C, Glutathione.",
    howToUse: "Apply 3-4 drops on clean skin each morning, then follow with moisturizer and sunscreen."
  },
  {
    name: "Brightening Day Cream SPF 50",
    category: "brightening",
    price: 2750,
    image: "/images/brightening-day-cream-spf50.png",
    description: "A light daily moisturizer with SPF 50 that brightens the skin while protecting it from the sun.",
    ingredients: "Vitamin C, Niacinamide, SPF 50 sun filters.",
    howToUse: "Apply generously on face and neck as the last step of your morning routine. Reapply every 2-3 hours in the sun."
  },
  {
    name: "Acne Clearing Face Wash",
    category: "acne",
    price: 1750,
    image: "/images/acne-clearing-face-wash.png",
    description: "A daily face wash that cleans pores and helps keep acne-prone skin clear.",
    ingredients: "Salicylic Acid, Niacinamide, Tea Tree.",
    howToUse: "Massage onto wet face morning and night, then rinse well with water."
  },
  {
    name: "Acne Clearing Spot Treatment Gel Pen",
    category: "acne",
    price: 1950,
    image: "/images/acne-clearing-spot-treatment-gel-pen.png",
    description: "An easy-to-use gel pen that targets individual pimples without drying out the rest of your face.",
    ingredients: "Salicylic Acid, Niacinamide.",
    howToUse: "Apply a small amount directly on the spot after cleansing, once or twice daily."
  },
  {
    name: "Acne Clearing Body Wash",
    category: "acne",
    price: 1950,
    image: "/images/acne-clearing-body-wash.png",
    description: "A body wash made for breakouts on the back, chest and shoulders.",
    ingredients: "Salicylic Acid, Tea Tree.",
    howToUse: "Lather on wet skin in the shower, leave for 30 seconds, then rinse."
  },
  {
    name: "10% Niacinamide Booster",
    category: "acne",
    price: 1950,
    image: "/images/niacinamide-booster.png",
    description: "A booster serum that helps balance oil and reduce the look of pores and blemishes.",
    ingredients: "10% Niacinamide.",
    howToUse: "Apply a few drops on clean skin once or twice daily, before moisturizer."
  }
];

const seed = async () => {
  const mongoURI = config.get("mongoURI");

  if (!mongoURI.includes("localhost") && !mongoURI.includes("127.0.0.1")) {
    console.error("Refusing to seed: the database is not local");
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoURI);
    await Product.deleteMany({});
    const added = await Product.insertMany(products);
    console.info(`${added.length} products added`);
  } catch (err) {
    console.error("Seeding failed:", err.message);
  }

  await mongoose.disconnect();
};

seed();
