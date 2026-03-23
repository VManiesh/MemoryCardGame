import sampleImage from "../assets/sampleWhite.png";

async function getAllImagesMock(titleList, setImage) {
  // Mock function to mimic getting images
  for(let title of titleList){
    await new Promise(resolve => setTimeout(resolve, 1500))

    setImage(p => {
      return {
        ...p,
        [title]: sampleImage,
      }
    })
  }
}

export default getAllImagesMock;
