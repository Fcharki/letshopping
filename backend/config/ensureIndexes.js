import User from "../models/userModel.js";

export const ensureUserIndexes = async () => {
  try {
    const indexes = await User.collection.indexes();
    const phoneIndex = indexes.find((index) => index.name === "phone_1");
    const isPartialStringIndex =
      phoneIndex?.partialFilterExpression?.phone?.$type === "string";

    if (phoneIndex && !isPartialStringIndex) {
      await User.collection.dropIndex("phone_1");
      console.log("Replaced legacy phone index with a partial unique index.");
    }

    await User.createIndexes();
  } catch (error) {
    console.error("User index repair failed:", error.message);
  }
};
