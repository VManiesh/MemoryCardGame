import "./CardContainer.css";
import sampleImg from "../assets/sampleWhite.png";

function Card({ title, img }) {
  return (
    <div className="card">
      <img src={img} alt="sample" />
      <p>{title}</p>
    </div>
  );
}

export default function CardContainer() {
  return (
    <div id="card-container">
      <Card img={sampleImg} title="Sample image" />
      <Card img={sampleImg} title="Sample image" />
      <Card img={sampleImg} title="Sample image" />
      <Card img={sampleImg} title="Sample image" />
    </div>
  );
}
