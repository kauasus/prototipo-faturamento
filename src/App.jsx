import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  return (
    <>
      <div className="title">
        <h1>Gerador de XML</h1>
      </div>
      <div className="container">
        <div className="container-itens">
          <div>
            <label htmlFor="" id="fatura">
              Nº Fatura:
            </label>
            <input type="number" name="" id="fatura" />
          </div>
          <label htmlFor="">Convênio:</label>
          <label htmlFor="">Descrição:</label>
          <label htmlFor="">Nº Itens:</label>
          <button>Gerar XML</button>
        </div>
      </div>
    </>
  );
}

export default App;
