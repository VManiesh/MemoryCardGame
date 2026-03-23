import "./CardContainer.css";

function Card({ title, imagesList, handleCardClick }) {
  return (
    <div
      onClick={() => {
        handleCardClick(title);
      }}
      className="card"
    >
      <img src={imagesList[title] ?? null} alt={title} />
      <p>{title}</p>
    </div>
  );
}

export default function CardContainer({
  imagesList,
  imageTitles,
  handleCardClick,
}) {
  return (
    <div id="card-container">
      {imageTitles.map((title) => {
        return (
          <Card
            key={title}
            title={title}
            imagesList={imagesList}
            handleCardClick={handleCardClick}
          />
        );
      })}
    </div>
  );
}
