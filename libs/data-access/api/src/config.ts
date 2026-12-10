export const apiConfig = {
  root: process.env.NEXT_PUBLIC_API_URL || 'https://api.example.com',
  revalidateTag: 'berth-owners',
  imageContentSizes: {
    small: { imageContentSizeWidth: 400, imageContentSizeHeight: 300 },
    medium: { imageContentSizeWidth: 800, imageContentSizeHeight: 600 }
  }
};
