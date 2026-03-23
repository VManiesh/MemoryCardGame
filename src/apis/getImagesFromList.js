// import API_KEY from "../../secret/API_KEY";
const API_KEY = import.meta.env.VITE_API_KEY;
// Now use apiKey in your fetch call
import sampleImage from "../assets/sampleWhite.png";

// eslint-disable-next-line no-unused-vars
async function getAllImagesMock(titleList, setImage) {
  // Mock function to mimic getting images

  const mockIntervalDuration = 1500; // 1500

  for (let title of titleList) {
    await new Promise((resolve) => setTimeout(resolve, mockIntervalDuration));

    setImage((p) => {
      return {
        ...p,
        [title]: sampleImage,
      };
    });
  }
}

async function getAllImages(titleList, setImage) {
  titleList.map(async (title) => {
    const urlLink = `https://api.pexels.com/v1/search?query=${title}&orientation=square&per_page=1`;
    try {
      const response = await fetch(urlLink, {
        headers: {
          Authorization: API_KEY,
        },
      });

      if (!response.ok) {
        console.log(`Error: ${response.status}`);
      }

      const data = await response.json();
      const imageLink = data.photos[0].src.original;

      setImage((p) => {
        return {
          ...p,
          [title]: imageLink,
        };
      });
    } catch (error) {
      console.error("Could not fetch images: ", error);
    }
  });
}

export default getAllImages;
