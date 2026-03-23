import "./CardContainer.css";

function Card({ title, imagesList }) {
  return (
    <div className="card">
      <img src={imagesList[title] ?? null} alt={title} />
      <p>{title}</p>
    </div>
  );
}

export default function CardContainer({ imagesList, imageTitles }) {
  return (
    <div id="card-container">
      {
        imageTitles.map(title => {
          return <Card key={title} title={title} imagesList={imagesList} />
        })
      }
    </div>
  );
}
