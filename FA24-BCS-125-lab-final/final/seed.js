require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

// P = (25 % 5) + 8 = 8 products
const products = [
  {
    "name": "Glutathione Brightening Cream",
    "category": "brightening",
    "price": 1950,
    "image": "/images/glutathione-brightening-cream.png",
    "description": "Indulge in NeutraGlow's Glutathione Brightening Cream, a radiant symphony of skin-loving ingredients. This luxurious moisturizer quenches your skin's thirst and unveils a captivating brightness.",
    "ingredients": "Vitamin C, Glutathione, Niacinamide, Kojic Acid, Alpha Arbutin.",
    "howToUse": "Use once daily at night as the final step of your routine. Cleanse thoroughly, take a pea-sized amount and gently massage onto face and neck until fully absorbed.",
    "stock": 10
  },
  {
    "name": "Instant Brightening Cleanser Gel",
    "category": "brightening",
    "price": 1750,
    "image": "/images/instant-brightening-cleanser-gel.png",
    "description": "A gentle gel cleanser that removes dirt and oil while leaving the skin looking fresh and bright.",
    "ingredients": "Vitamin C, Glutathione, Niacinamide.",
    "howToUse": "Massage onto wet face morning and night, then rinse well with water.",
    "stock": 10
  },
  {
    "name": "20% Vitamin C + Glutathione - Clinical Brightening Serum",
    "category": "brightening",
    "price": 2450,
    "image": "/images/vitamin-c-glutathione-serum.png",
    "description": "A concentrated serum that helps even out skin tone and fade the look of dark spots.",
    "ingredients": "20% Vitamin C, Glutathione.",
    "howToUse": "Apply 3-4 drops on clean skin each morning, then follow with moisturizer and sunscreen.",
    "stock": 10
  },
  {
    "name": "Brightening Day Cream SPF 50",
    "category": "brightening",
    "price": 2750,
    "image": "/images/brightening-day-cream-spf50.png",
    "description": "A light daily moisturizer with SPF 50 that brightens the skin while protecting it from the sun.",
    "ingredients": "Vitamin C, Niacinamide, SPF 50 sun filters.",
    "howToUse": "Apply generously on face and neck as the last step of your morning routine. Reapply every 2-3 hours in the sun.",
    "stock": 10
  },
  {
    "name": "Acne Clearing Face Wash",
    "category": "acne",
    "price": 1750,
    "image": "/images/acne-clearing-face-wash.png",
    "description": "A daily face wash that cleans pores and helps keep acne-prone skin clear.",
    "ingredients": "Salicylic Acid, Niacinamide, Tea Tree.",
    "howToUse": "Massage onto wet face morning and night, then rinse well with water.",
    "stock": 10
  },
  {
    "name": "Acne Clearing Spot Treatment Gel Pen",
    "category": "acne",
    "price": 1950,
    "image": "/images/acne-clearing-spot-treatment-gel-pen.png",
    "description": "An easy-to-use gel pen that targets individual pimples without drying out the rest of your face.",
    "ingredients": "Salicylic Acid, Niacinamide.",
    "howToUse": "Apply a small amount directly on the spot after cleansing, once or twice daily.",
    "stock": 0
  },
  {
    "name": "Acne Clearing Body Wash",
    "category": "acne",
    "price": 1950,
    "image": "/images/acne-clearing-body-wash.png",
    "description": "A body wash made for breakouts on the back, chest and shoulders.",
    "ingredients": "Salicylic Acid, Tea Tree.",
    "howToUse": "Lather on wet skin in the shower, leave for 30 seconds, then rinse.",
    "stock": 2
  },
  {
    "name": "10% Niacinamide Booster",
    "category": "booster",
    "price": 1950,
    "image": "/images/niacinamide-booster.png",
    "description": "A booster serum that helps balance oil and reduce the look of pores and blemishes.",
    "ingredients": "10% Niacinamide.",
    "howToUse": "Apply a few drops on clean skin once or twice daily, before moisturizer.",
    "stock": 10
  }
];

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log(`Seeded ${products.length} products`);
  await mongoose.disconnect();
};

seed().catch((err) => {
  console.error("Seeding failed:", err.message);
  process.exit(1);
});
