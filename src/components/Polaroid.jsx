// src/components/Polaroid.jsx
import React from "react";

export default function Polaroid({ name, photo }) {
  return (
    <figure className="polaroid">
      <span className="tape" aria-hidden="true" />
      <img src={photo} alt={`Portrait of ${name}`} />
      <figcaption className="name-tag">{name}</figcaption>
    </figure>
  );
}
