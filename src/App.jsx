import "./App.css"
import { useState } from "react";

function App() {

  const [nomeCidade, setNomeCidade] = useState("");
  const [cidade, setCidade] = useState(null);
  const [mensagem, setMensagem] = useState("");
    async function geocoding() {
      const resp = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${nomeCidade}`);
      const obj = await resp.json();

      if (!obj.results || obj.results.length === 0){
        setMensagem("Nenhuma Cidade encontrada!");
        setCidade(null);
        return;
      }

      setMensagem("");
      setCidade(obj.results[0]);
      console.log(obj)
    }

  return(
    <div>
      <div className="Titulo">
        <h1>Teste de API com Geocodificação</h1>
      </div>

      <div className="Info">
        <h2>Digite o Nome da Cidade:</h2>
        <input type="text" value={nomeCidade} onChange={(e) => setNomeCidade(e.target.value)} />
        <button onClick={geocoding}>Enviar</button>
      </div>

      <div className="Resultado">
        {mensagem && <p>{mensagem}</p>}
        {cidade && (
          <>
          <p>Cidade: {cidade.name}</p>
          <p>ID: {cidade.id}</p>
          <p>Latitude: {cidade.latitude}</p>
          <p>Longitude: {cidade.longitude}</p>
          <p>Elevação: {cidade.elevation}</p>
          </>
        )}
      </div>

    </div>
  );
}

export default App;