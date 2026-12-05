import multer from "multer";

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
    const allowedTypes = ["image/jpg", "image/jpeg", "image/png", "image/webp"];
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error(`${file.mimetype} not allowed. Use jpeg, png, webp instead.`), false);
    }
};

export const upload = multer({
    storage,
    fileFilter,
    limits: {fileSize: 4 * 1024 * 1024}
});