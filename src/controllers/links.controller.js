import { Link } from "../models/Link.js";
import { customAlphabet } from "nanoid";

const nanoid = customAlphabet("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", 7);


// CREATE LINK
export const createLink = async (req, res) => {
  try {
    let { target_url, code } = req.body;

    // If custom code provided, check if exists
    if (code) {
      const exists = await Link.findOne({ code });
      if (exists)
        return res.status(409).json({ error: "Code already exists" });
    } else {
      // Auto-generate unique code
      let tries = 0;
      let generated;

      do {
        generated = nanoid(); // always valid 7-char alphanumeric
        const exists = await Link.findOne({ code: generated });
        if (!exists) {
          code = generated;
          break;
        }
        tries++;
      } while (tries < 5);

      if (!code) {
        return res
          .status(500)
          .json({ error: "Could not generate unique code" });
      }
    }

    // Create the link
    await Link.create({ code, target_url });

    return res.status(201).json({
      message: "Link created",
      code,
    });
  } catch (err) {
    console.error("Create link error:", err);
    return res.status(500).json({ error: err.message });
  }
};

// LIST LINKS
export const listLinks = async (req, res) => {
  try {
    const links = await Link.find().sort({ createdAt: -1 });
    res.json(links);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET STATS
export const getStats = async (req, res) => {
  try {
    const { code } = req.params;
    const link = await Link.findOne({ code });
    if (!link) return res.status(404).json({ error: "Not found" });
    res.json(link);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE LINK
export const deleteLink = async (req, res) => {
  try {
    const { code } = req.params;
    const removed = await Link.findOneAndDelete({ code });
    if (!removed) return res.status(404).json({ error: "Not found" });
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
