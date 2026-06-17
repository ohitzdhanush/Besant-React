import React from "react";
import { Link } from "react-router-dom";
import "./index.css";

const ImageCard = ({ image }) => {
  return (
    <div className="image-card">
      <img
        src={image.webformatURL}
        alt={image.tags}
        className="image-card__image"
      />

      <div className="image-card__content">
        <h3>{image.user}</h3>

        <p className="description">
          {image.tags}
        </p>

        <div className="stats">
          <span>❤️ {image.likes}</span>
          <span>👁️ {image.views}</span>
        </div>

        <Link
          to={`/image/${image.id}`}
          state={{ image }}
          className="view-btn"
        >
          View Image
        </Link>
      </div>
    </div>
  );
};

export default ImageCard;