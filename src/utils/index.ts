import axios from "axios";
import { auth } from "../firebase/firebase.config";
import type { SaveUserPayload } from "../types";

/** Uploads an image to Cloudinary and returns its public URL */
export const imageUploadCloudinary = async (imageData: File): Promise<string> => {
  const formData = new FormData();
  formData.append("file", imageData);
  formData.append(
    "upload_preset",
    import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET
  );

  const { data } = await axios.post<{ secure_url: string }>(
    `https://api.cloudinary.com/v1_1/${
      import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
    }/image/upload`,
    formData
  );
  return data.secure_url;
};

// save or update user in db
// Sends the signed-in user's Firebase ID token, so the server can check
// that the email really belongs to the person who just logged in.

export const saveOrUpdateUser = async (userData: SaveUserPayload) => {
  const token = await auth.currentUser?.getIdToken();
  const { data } = await axios.post(
    `${import.meta.env.VITE_API_URL}/users`,
    userData,
    token ? { headers: { Authorization: `Bearer ${token}` } } : undefined
  );
  return data;
};
