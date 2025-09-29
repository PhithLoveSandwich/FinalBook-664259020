import React from "react";

const Card = ({
  coverImage,
  title,
  category,
  itemType = "BOOK", // default value
}) => {
  return (
    <div className="card bg-base-100 w-96 shadow-sm">
      <figure>
        <img
          src={coverImage || "/default-cover.jpg"}
          alt={title || "No title"}
          className="object-cover h-60 w-full"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">
          {title || "Untitled"}
          <div className="badge badge-secondary">{itemType}</div>
        </h2>
        <p>{category || "No category"}</p>
      </div>
    </div>
  );
};

export default Card;
