import "./App.css";
import { Counter } from "./components/Counter.jsx";

function App() {
  return (
    <div>
      <header>
        <h1>カウンターアプリケーション</h1>
      </header>
      <main>
        <Counter />
      </main>
    </div>
  );
}

export default App;
