import React, { useState } from "react";
import Camera from "./components/Camera";
import Galeria from "./components/Galeria";
import "./index.css";

const App: React.FC = () => {
  const [atualizar, setAtualizar] = useState(0);

  return (
    <div className="app">
      <header className="header">
        <h1>Galeria PWA</h1>
        <p className="sub">Mobile-first • Tira fotos e salva no histórico</p>
      </header>
      <main className="main">
        <Camera onFotoTirada={() => setAtualizar((prev) => prev + 1)} />
        <Galeria atualizar={atualizar} />
      </main>
    </div>
  );
};

export default App;
