import React from "react";

function ShoppingList() {
  const shoppingList = ["Milk", "Bread", "Eggs", "Cheese", "Butter"];

  return (
    <div>
      <h2>Basic list with conditional styling</h2>
    <ul>
      {shoppingList.map((item, index) => (
        <li
          key={index}
          style={{
            textDecoration: item === "Eggs" ? "line-through" : "none",
          }}
        >
          {item}
        </li>
      ))}
    </ul>
    </div>
  );
}

export default ShoppingList;
