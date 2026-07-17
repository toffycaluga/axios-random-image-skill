const RandomImageCard = ({ image }) => {
  if (!image) {
    return null;
  }

  return (
    <figure className="image-card">
      <img
        className="random-image"
        src={`https://picsum.photos/id/${image.id}/600/500`}
        alt={`Fotografía aleatoria tomada por ${image.author}`}
      />

      <figcaption className="image-author">
        Fotografía de {image.author}
      </figcaption>
    </figure>
  );
};

export default RandomImageCard;