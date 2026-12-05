import "dotenv/config";
import {v2 as cloudinary} from "cloudinary";
import { randomUUID } from "node:crypto";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true
});

export const uploadImage = (file) => {
    if (!file) {
        return Promise.resolve(null);
    }
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder: process.env.CLOUDINARY_FOLDER,
                resource_type: "image",
                allowed_formats: ["jpg", "jpeg", "png", "webp"],
                public_id: randomUUID(),
                overwrite: false
            },
            (error, result) => {
                if (error) {
                    return reject(error);
                }
                resolve({
                    url: result.secure_url,
                    publicId: result.public_id,
                    format: result.format,
                    bytes: result.bytes
                });
            }
        );
        stream.end(file.buffer);
    });
};

export const deleteImage = async (publicId) => {
    if (!publicId) {
        return;
    }
    try {
        await cloudinary.uploader.destroy(publicId, {resource_type: "image"});
    } catch (error) {
        console.log(error);
    }
};