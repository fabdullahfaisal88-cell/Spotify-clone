const express = require("express");
const multer = require("multer");
const musicController = require("../controllers/music.controller");
const authMiddlewar=require("../middlewares/auth.middleware")

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 10 * 1024 * 1024 // 10MB limit
    }
});

const router = express.Router();

router.post("/upload", authMiddlewar.authArtist, upload.single("file"), musicController.createMusic);
router.post("/album",authMiddlewar.authArtist, musicController.createAlbum);
router.get("/", authMiddlewar.authUser,musicController.getAllMusics);
router.get("/albums",authMiddlewar.authUser,musicController.getAllAlbums);
router.get("/albums/:albumId",authMiddlewar.authUser,musicController.getAlbumById)

module.exports = router;