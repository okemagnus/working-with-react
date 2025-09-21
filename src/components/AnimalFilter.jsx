import React from "react";

function AnimalFilter() {
  const animals = ["Cat", "Dog", "Elephant", "Cow", "Eagle"];
  const filtered = animals.filter((a) => a.startsWith("E"));

  return (
    <div>
        <h2>Filter and render</h2>
        <ul>
      {filtered.map((animal, index) => (
        <li key={index}>{animal}</li>
      ))}
    </ul>
    </div>
  );
}

export default AnimalFilter;
