import multer from "multer";
import * as fs from "fs"

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb( null , './upload')
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`)
    }
})


export function toDataUri(imgPath) {
    const bitmap = fs.readFileSync(imgPath);
    const base64Image = Buffer.from(bitmap).toString("base64");
    const ext = imgPath.split(".").pop();
    const uri = `data:image/${ext};base64,${base64Image}`;
    return uri;
}



export const upload = multer({storage: storage})