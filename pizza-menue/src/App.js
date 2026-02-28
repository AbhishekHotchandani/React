import logo from "./logo.svg";
import "./App.css";

function App() {
  console.log("console.log");
  return (
    <>
      <Header />
      <Menu />
      <Footer />
    </>
  );
}

function Header() {
  return (
    <header className="header">
      <h1>Fast React Pizza co</h1>
    </header>
  );
}
function Footer() {
  let openHour = 12;
  let closeHour = 22;
  let currentHour = new Date().getHours();

  let isOpen = currentHour >= openHour && currentHour <= closeHour;

  console.log(currentHour);

  return (
    <footer>
      {isOpen ? (
        <div className="order">
          <p>We are open now</p>
          <button className="btn">Order</button>
        </div>
      ) : (
        <p>We are closed now</p>
      )}
    </footer>
  );
}
function Menu() {
  return (
    <main className="menu">
      <h2>Our Menu</h2>
      <p>
        Authentic Itilian Cusine. 6 creative dishes to choose from all from our
        store oven,all organic ,all delicious
      </p>
      <PizzaList />
    </main>
  );
}

function PizzaList() {
  const pizzaData = [
    {
      name: "Focaccia",
      ingredients: "Bread with italian olive oil and rosemary",
      price: 6,
      photoName: "pizzas/focaccia.jpg",
      soldOut: false,
    },
    {
      name: "Pizza Margherita",
      ingredients: "Tomato and mozarella",
      price: 10,
      photoName: "pizzas/margherita.jpg",
      soldOut: false,
    },
    {
      name: "Pizza Spinaci",
      ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
      price: 12,
      photoName: "pizzas/spinaci.jpg",
      soldOut: false,
    },
    {
      name: "Pizza Funghi",
      ingredients: "Tomato, mozarella, mushrooms, and onion",
      price: 12,
      photoName: "pizzas/funghi.jpg",
      soldOut: false,
    },
    {
      name: "Pizza Salamino",
      ingredients: "Tomato, mozarella, and pepperoni",
      price: 15,
      photoName: "pizzas/salamino.jpg",
      soldOut: true,
    },
    {
      name: "Pizza Prosciutto",
      ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
      price: 18,
      photoName: "pizzas/prosciutto.jpg",
      soldOut: false,
    },
  ];

  return (
    <div>
      {pizzaData.map((elem) => (
        <Pizza pizza={elem} />
      ))}
    </div>
  );
}
function Pizza({ pizza }) {

  return (
    <li className={`pizza ${pizza.soldOut ? " Sold-out" : " "}`}>
      <img src={pizza.photoName} alt="pizza" />
      <div>
        <h3>{pizza.name}</h3>
        <p>{pizza.ingredients}</p>
        <span>{pizza.price}</span>
      </div>
    </li>
  );
}

export default App;
