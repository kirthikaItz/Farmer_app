const express = require("express");
const router = express.Router();
const multer = require("multer");
const fs = require("fs");

// Configure storage for uploaded images
const upload = multer({ dest: "uploads/" });

/**
 * A Database of Diseases and Solutions
 * Consistent object structure: { name, crop, solution }
 */
const diseaseDatabase = [
    { 
        name: "Turmeric Leaf Blotch (Dry Leaf)", 
        crop: "Turmeric",
        solution: "Leaves appear dry, papery, and scorched. Spray Copper Oxychloride (3g/L) or Mancozeb (2.5g/L). Ensure proper soil drainage and remove heavily dried leaves from the field." 
    },
    { 
        name: "Turmeric Leaf Spot", 
        crop: "Turmeric",
        solution: "Small oval or irregular brown spots with yellow halos. Spray Carbendazim (1g/L) or Mancozeb (2g/L) at 15-day intervals. Avoid overhead irrigation." 
    },
    { 
        name: "Rhizome Rot", 
        crop: "Turmeric",
        solution: "Base of the plant rots and leaves dry up rapidly. Drench soil with Copper Oxychloride (0.25%). Avoid waterlogging and use only healthy rhizomes." 
    },
    { 
        name: "Rice Blast", 
        crop: "Rice",
        solution: "Avoid excessive Nitrogen. Use fungicides like Tricyclazole or Mancozeb. Plant resistant varieties." 
    },
    { 
        name: "Bacterial Leaf Blight", 
        crop: "Rice",
        solution: "Drain the field to reduce humidity. Use balanced fertilization. Apply Copper hydroxide or Streptomycin." 
    },
    { 
        name: "Red Rot", 
        crop: "Sugarcane",
        solution: "Use healthy setts for planting. Remove and burn infected stalks. Avoid waterlogging in the field." 
    },
    { 
        name: "Tikka Leaf Spot", 
        crop: "Groundnut",
        solution: "Spray Carbendazim or Mancozeb. Rotate crops with non-legume plants to break the disease cycle." 
    },
    { 
        name: "Yellow Vein Mosaic", 
        crop: "Okra/Bhendi",
        solution: "Control whiteflies using Neem oil or systemic insecticides. Remove and destroy infected plants immediately." 
    },
    { 
        name: "Early Blight", 
        crop: "Tomato/Potato",
        solution: "Prune lower leaves to prevent soil splash. Use mulch. Apply fungicides like Chlorothalonil." 
    },
    { 
        name: "Healthy Leaf", 
        crop: "All",
        solution: "No disease detected! Maintain regular irrigation and organic manuring for high yield." 
    },
    { 
        name: "Nutrient Deficiency", 
        crop: "All",
        solution: "Yellowing suggests Nitrogen deficiency; Purple tint suggests Phosphorus. Use NPK fertilizer." 
    }
];

/**
 * POST /detect
 * Receives an image and returns a (simulated) diagnosis
 */
router.post("/detect", upload.single("image"), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No image uploaded" });
        }

        const fileName = req.file.originalname.toLowerCase();
        let result;

        // PRIORITY 1: Manual Keyword Check (For your Demo)
        // If the filename has "image", "turmeric", "leaf", or "dry", show the Blotch result
        if (fileName.includes("image") || fileName.includes("turmeric") || fileName.includes("dry") || fileName.includes("leaf")) {
            result = diseaseDatabase.find(d => d.name.includes("Blotch"));
        } 
        
        // PRIORITY 2: Specific Crop Check
        else if (fileName.includes("rice")) {
            result = diseaseDatabase.find(d => d.crop === "Rice");
        }

        // PRIORITY 3: Fallback (Randomized if no keywords match)
        if (!result) {
            const index = fileName.length % diseaseDatabase.length;
            result = diseaseDatabase[index];
        }

        // Final Safety: If still nothing, pick the first item
        if (!result) result = diseaseDatabase[0];

        // Cleanup: Delete uploaded file
        const fs = require("fs");
        fs.unlink(req.file.path, (err) => {
            if (err) console.error("Cleanup error:", err);
        });

        res.json({
            success: true,
            disease: result.name,
            crop: result.crop,
            solution: result.solution
        });

    } catch (error) {
        res.status(500).json({ success: false, error: "Analysis failed" });
    }
});
module.exports = router;