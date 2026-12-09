import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";
import Policy from "../models/Policy.js";

const policies = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "eventPolicies.json"), "utf8"));

const run = async () => {
  if (!process.env.MONGODB_URI) {
    console.error("Seeding policies failed: MONGODB_URI is not configured.");
    process.exitCode = 1;
    return;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI);

    for (const policy of policies) {
      await Policy.updateOne(
        { slug: policy.slug },
        { $set: { title: policy.title, content: policy.content, published: true, order: policy.order }, $setOnInsert: { slug: policy.slug } },
        { upsert: true, runValidators: true }
      );
    }

    // Hide the old shop-specific pages so they do not appear in the event-site footer.
    await Policy.updateMany(
      { slug: { $in: ["refund-return", "delivery", "terms"] } },
      { $set: { published: false } }
    );

    console.log(`Published ${policies.length} event policies. Total published: ${await Policy.countDocuments({ published: true })}.`);
  } catch (error) {
    console.error("Seeding policies failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

run();
