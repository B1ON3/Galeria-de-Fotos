import React from "react";
import Scanner from "./components/Scanner";
import Historico from "./components/Historico";
import "./index.css";

const App: React.FC = () => {
  return (
    <div className="app">
      <header className="header">
        <h1>Leitor de Qr Code</h1>
      </header>

      <main className="main">
        <Scanner />
        <Historico />
      </main>

      <footer className="footer">
        <small>Usa câmera do aparelho (dê permissão quando solicitado)</small>
      </footer>
    </div>
  );
};


if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then(() => console.log("Service Worker registrado"))
      .catch((err) => console.warn("SW falhou:", err));
  });
}

export default App;
