import React from "react";

function MenuCategories() {
  const menu = [
    {
      category: "Fruits",
      items: ["Apple", "Banana", "Orange"],
    },
    {
      category: "Vegetable",
      items: ["Carrot", "Spinach", ],
    },
  ];

  return (
    <div>
        <h2>Nested categories</h2>
      {menu.map((section, index) => (
        <div key={index}>
          <h3>{section.category}</h3>
          <ul>
            {section.items.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default MenuCategories;