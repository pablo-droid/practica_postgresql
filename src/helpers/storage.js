import fs from "node:fs/promises";
import path from "node:path";

export const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

export const saveImage = async (file) => {
    if (!file) {
        return null;
    }
    const filename = `${Date.now()}-${file.originalname}`;
    await fs.mkdir(UPLOADS_DIR, { recursive: true });
    await fs.writeFile(path.join(UPLOADS_DIR, filename), file.buffer);
    return filename;
};

export const deleteImage = async (filename) => {
    if (!filename) {
        return;
    }
    try {
        await fs.unlink(path.join(UPLOADS_DIR, filename));
    } catch (error) {
        console.log(error);
    }
};