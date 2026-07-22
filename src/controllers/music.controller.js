const Music = require("../models/music.model");
const albumModel = require("../models/album.model");
const { uploadFile } = require("../services/storage.service");

async function createMusic(req, res) {
    const { title } = req.body || {};
    const file = req.file;

    if (!title) {
        return res.status(400).json({ message: "Title is required" });
    }

    if (!file) {
        return res.status(400).json({ message: "File is required" });
    }

    try {
        const fileBase64 = file.buffer.toString('base64');
        const result = await uploadFile(fileBase64, file.originalname);

        const music = await Music.create({
            uri: result.url,
            title: title,
            artist: req.user.id
        });

        res.status(201).json({
            message: "Music created successfully",
            music: {
                id: music._id,
                uri: music.uri,
                title: music.title,
                artist: music.artist
            }
        });
    } catch (error) {
        console.error('Error creating music:', error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}

async function createAlbum(req, res) {
    const { title, musicIds } = req.body || {};

    if (!title) {
        return res.status(400).json({ message: "Title is required" });
    }

    try {
        const album = await albumModel.create({
            title,
            artist: req.user.id,
            music: musicIds,
        });

        res.status(201).json({
            message: "Album Created Successfully",
            album: {
                id: album._id,
                title: album.title,
                artist: album.artist,
                music: album.music,
            }
        });

    } catch (error) {
        console.error('Error creating album:', error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}

async function getAllMusics(req, res) {
    try {
        const musics = await Music.find().limit(2).populate("artist");

        res.status(200).json({
            message: "Music Fetched Successfully",
            musics: musics,
        });
    } catch (error) {
        console.error('Error fetching musics:', error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
}

async function getAllAlbums(req, res) {
    try {
        const albums = await albumModel.find().select("title artist")
            .populate("artist", "username email")
            .populate("music"); // fixed: was "musics", schema field is "music"

        res.status(200).json({
            message: "Album Fetched Successfully",
            albums: albums,
        });
    } catch (error) {
        console.error('Error fetching albums:', error); // added: was missing
        res.status(500).json({ message: "Server error", error: error.message });
    }
}


// async function getAlbumById(req,res){
//     const albumId=req.parms.albumId,

//     const album=await albumModel.findById(albumId).populate("artist","username email")
//     return res.status(200).json({
//         message:"Album Fetched Successfully",
//         album:album
//     })
// }


async function getAlbumById(req, res) {
    const albumId = req.params.albumId;

    const album = await albumModel.findById(albumId).populate("artist", "username email");
    return res.status(200).json({
        message: "Album Fetched Successfully",
        album: album
    });
}

module.exports = { createMusic, createAlbum, getAllMusics, getAllAlbums,getAlbumById };






