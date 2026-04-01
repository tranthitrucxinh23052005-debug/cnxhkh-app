import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "./config";

export const uploadFile = async (file, folder = "documents") => {
  const storageRef = ref(storage, `${folder}/${Date.now()}-${file.name}`);

  await uploadBytes(storageRef, file);
  return await getDownloadURL(storageRef);
};