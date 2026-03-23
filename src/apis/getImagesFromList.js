import sampleImage from "../assets/sampleWhite.png";

async function getAllImagesMock(titleList, setImage) {
  // Mock function to mimic getting images

  const mockIntervalDuration = 0; // 1500

  for(let title of titleList){
    await new Promise(resolve => setTimeout(resolve, mockIntervalDuration))

    setImage(p => {
      return {
        ...p,
        [title]: sampleImage,
      }
    })
  }
}

export default getAllImagesMock;
