import axios from 'axios';

const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const defaultPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

//* the function that will upload the file it receives from the frontend to cloudinary
export const uploadImageToCloudinary = async (file, preset = defaultPreset) => {
  if (!cloudName) {
    throw new Error('Cloudinary is not configured: set VITE_CLOUDINARY_CLOUD_NAME.');
  }

  if (!preset) {
    throw new Error('Cloudinary upload preset is missing.');
  }

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', preset);

  let attempt = 0;
  const maxAttempts = 3;

  while (attempt < maxAttempts) {
    try {
      const response = await axios.post(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      return response.data;
    } catch (error) {
      attempt++;
      console.error(`Attempt ${attempt} failed:`, error.message);
      if (attempt >= maxAttempts) {
        throw new Error('Image upload failed after multiple attempts.');
      }
    }
  }
};
