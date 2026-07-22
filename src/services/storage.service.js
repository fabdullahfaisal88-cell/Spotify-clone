const ImageKit = require("@imagekit/nodejs");

const imagekit = new ImageKit({
    privateKey: process.env.IMAGE_KIT_PRIVATE_KEY
});

async function uploadFile(fileBase64, fileName = `music-${Date.now()}`) {
    const result = await imagekit.files.upload({
        file: fileBase64,
        fileName: fileName
    });

    return result;
}

module.exports = { uploadFile };
