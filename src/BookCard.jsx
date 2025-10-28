import React from "react";
import "./BookCard.css";

function BookCard({ title, authors, cover, onClick }) {
  return (
    <div className="book-card" onClick={onClick}>
      <div className="book-img-wrap">
        <img src={cover} alt={title} className="book-img" />
      </div>
      <div className="book-info">
        <h3>{title}</h3>
        <p>{authors}</p>
      </div>
    </div>
  );
}

export default BookCard;
