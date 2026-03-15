import "./styles.css";

import colorData from "./data/colorData";
import Header from "./components/Header";

export default function App() {

  function ColorCard({ color, index }) {
    return (
      <div className="color-card" style={{ background: color }}>
        <p>
          <span>{index + 1}.</span> {color}
        </p>
      </div>
    );
  }

  const colorCards = colorData.map((color, index) => (
    <ColorCard key={index} color={color} index={index} />
  ));

  return (
    <div className="wrapper">
      <Header />
      {colorCards}
    </div>
  );
}
