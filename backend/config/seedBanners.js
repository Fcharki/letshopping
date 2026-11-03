import Banner from "../models/bannersModel.js";

const DAY = 24 * 60 * 60 * 1000;

const DEMO_BANNERS = [
  {
    title: "Seasonal Picks Are Here",
    description: "Fresh finds across fashion, electronics, and home.",
    link: "/category/Fashion",
  },
  {
    title: "Upgrade Your Everyday Tech",
    description: "Headphones, speakers, and accessories worth a look.",
    link: "/category/Electronics",
  },
  {
    title: "Make Home Feel New",
    description: "Comforting essentials and clever finds for every room.",
    link: "/category/Home%20%26%20Kitchen",
  },
];

// Seeds three starter banners the first time the collection is empty.
// Images are intentionally left blank so an admin can upload them later.
export const seedBanners = async () => {
  try {
    const existingCount = await Banner.estimatedDocumentCount();

    if (existingCount > 0) {
      console.log(
        `Banner seeding skipped: ${existingCount} ${
          existingCount === 1 ? "banner" : "banners"
        } already exist.`
      );
      return [];
    }

    const now = new Date();
    const startDate = new Date(now.getTime() - DAY);
    const endDate = new Date(now.getTime() + 30 * DAY);

    const banners = DEMO_BANNERS.map((banner) => ({
      ...banner,
      imageUrl: "",
      startDate,
      endDate,
      active: true,
    }));

    const created = await Banner.insertMany(banners, { ordered: false });
    console.log(`Seeded ${created.length} banners.`);
    return created;
  } catch (error) {
    if (error.code === 11000) {
      console.warn("Banner seeding skipped existing duplicates.");
      return [];
    }
    console.error("Banner seeding failed:", error.message);
    return [];
  }
};
