// import React from "react";
// import ShoppingList from "./components/ShoppingList";
// import ProductList from "./components/ProductList";
// import MenuCategories from "./components/MenuCategories";
// import BookList from "./components/BookList";
// import AnimalFilter from "./components/AnimalFilter";
// import StudentGroups from "./components/StudentGroups";
// import MessageList from "./components/MessageList";

// function App() {
//   return (
//     <div style={{ padding: "20px", fontFamily: "Arial" }}>
//       <h1>Working with React: Mapping Exercises</h1>
//       <hr />
//       <h2>Exercise 1</h2>
//       <ShoppingList />

//       <h2>Exercise 2</h2>
//       <ProductList />

//       <h2>Exercise 3</h2>
//       <MenuCategories />

//       <h2>Exercise 4</h2>
//       <BookList />

//       <h2>Exercise 5</h2>
//       <AnimalFilter />

//       <h2>Exercise 6</h2>
//       <StudentGroups />

//       <h2>Exercise 7</h2>
//       <MessageList />
//     </div>
//   );
// }

// export default App;

import React, { useState } from "react";
import ShoppingList from "./components/ShoppingList";
import ProductList from "./components/ProductList";
import MenuCategories from "./components/MenuCategories";
import BookList from "./components/BookList";
import AnimalFilter from "./components/AnimalFilter";
import StudentGroups from "./components/StudentGroups";
import MessageList from "./components/MessageList";
import "./App.css";

function App() {
  const [active, setActive] = useState("exercise1");

  const renderComponent = () => {
    switch (active) {
      case "exercise1":
        return <ShoppingList />;
      case "exercise2":
        return <ProductList />;
      case "exercise3":
        return <MenuCategories />;
      case "exercise4":
        return <BookList />;
      case "exercise5":
        return <AnimalFilter />;
      case "exercise6":
        return <StudentGroups />;
      case "exercise7":
        return <MessageList />;
      default:
        return <p>Select an exercise.</p>;
    }
  };

  return (
    <div className="app-container">
      <aside className="sidebar">
        <h2>Exercises</h2>
        <ul>
          <li
            className={active === "exercise1" ? "active" : ""}
            onClick={() => setActive("exercise1")}
          >
            Exercise 1
          </li>
          <li
            className={active === "exercise2" ? "active" : ""}
            onClick={() => setActive("exercise2")}
          >
            Exercise 2
          </li>
          <li
            className={active === "exercise3" ? "active" : ""}
            onClick={() => setActive("exercise3")}
          >
            Exercise 3
          </li>
          <li
            className={active === "exercise4" ? "active" : ""}
            onClick={() => setActive("exercise4")}
          >
            Exercise 4
          </li>
          <li
            className={active === "exercise5" ? "active" : ""}
            onClick={() => setActive("exercise5")}
          >
            Exercise 5
          </li>
          <li
            className={active === "exercise6" ? "active" : ""}
            onClick={() => setActive("exercise6")}
          >
            Exercise 6
          </li>
          <li
            className={active === "exercise7" ? "active" : ""}
            onClick={() => setActive("exercise7")}
          >
            Exercise 7
          </li>
        </ul>
      </aside>

      <main className="content">
        <h1>Working with React: Mapping Exercises</h1>
        <div className="card">{renderComponent()}</div>
      </main>
    </div>
  );
}

export default App;
