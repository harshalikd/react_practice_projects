import { useState } from "react";
import "./App.css";

/* Header Component */
function Header({ title }) {
  return <h1>{title}</h1>;
}

/* Footer Component */
function Footer() {
  return <footer>© 2026 React Practice</footer>;
}

/* Button Component */
function Button({ text, onClick }) {
  return <button onClick={onClick}>{text}</button>;
}

/* Card Component */
function Card({ name, description }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>{description}</p>
    </div>
  );
}

/* Form Component (State Example) */
function Form() {
  const [input, setInput] = useState("");

  return (
    <div>
      <input
        type="text"
        placeholder="Enter name"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <p>You typed: {input}</p>
    </div>
  );
}

/* Main App Component */
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Header title="Single File React Components" />

      <Card
        name="React"
        description="All components are written in a single file"
      />

      <Button
        text="Increase Count"
        onClick={() => setCount(count + 1)}
      />

      <p>Count: {count}</p>

      <Form />

      <Footer />
    </>
  );
}

export default App;
