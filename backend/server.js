import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/connectDB.js";
import multer from "multer";
import cors from "cors";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import productRoutes from "./routers/product.router.js";
import cartRoutes from "./routers/cart.route.js";
import favoriteRoutes from "./routers/favorite.route.js";
import userRoutes from "./routers/user.route.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors());

const uploadDir = path.join(__dirname, "uploads/products");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir); // Ensure the images are stored in the 'uploads/products' folder
  },
  filename: function (req, file, cb) {
    // Use a timestamp to ensure a unique filename
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage });

app.use(
  "/uploads/products",
  express.static(uploadDir, {
    setHeaders: (res, path) => {
      if (path.endsWith(".svg")) {
        res.set("Content-Type", "image/svg+xml");
      }
    },
  })
);

app.use(express.json());

app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/favorites", favoriteRoutes);
app.use("/api/auth", userRoutes);

app.listen(process.env.PORT, () => {
  connectDB();
});
