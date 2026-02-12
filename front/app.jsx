import { useState } from "react";

function App() {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");
  const [resultado, setResultado] = useState(null);

  const converterCelsius = async () => {
    const res = await fetch(
      `http://localhost:5000/celsius_to_fahrenheit?celsius=${celsius}`
    );
    const data = await res.json();
    setResultado(`${data.celsius} °C = ${data.fahrenheit} °F`);
  };

  const converterFahrenheit = async () => {
    const res = await fetch(
      `http://localhost:5000/fahrenheit_to_celsius?fahrenheit=${fahrenheit}`
    );
    const data = await res.json();
    setResultado(`${data.fahrenheit} °F = ${data.celsius} °C`);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Conversor de Temperatura</h1>

      <div>
        <h2>Celsius para Fahrenheit</h2>
        <input
          type="number"
          value={celsius}
          onChange={(e) => setCelsius(e.target.value)}
          placeholder="Digite Celsius"
        />
        <button onClick={converterCelsius}>Converter</button>
      </div>

      <div style={{ marginTop: "20px" }}>
        <h2>Fahrenheit para Celsius</h2>
        <input
          type="number"
          value={fahrenheit}
          onChange={(e) => setFahrenheit(e.target.value)}
          placeholder="Digite Fahrenheit"
        />
        <button onClick={converterFahrenheit}>Converter</button>
      </div>

      {resultado && (
        <div style={{ marginTop: "30px", fontWeight: "bold" }}>
          Resultado: {resultado}
        </div>
      )}
    </div>
  );
}

export default App;
