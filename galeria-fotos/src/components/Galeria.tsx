import React, { useEffect, useState } from "react";
import type { Foto } from "../utils/armazenamentoFotos";
import { obterFotos, removerFoto } from "../utils/armazenamentoFotos";

interface GaleriaProps {
  atualizar?: number;
}

const Galeria: React.FC<GaleriaProps> = ({ atualizar }) => {
  const [fotos, setFotos] = useState<Foto[]>([]);

  const atualizarFotos = () => setFotos(obterFotos());

  useEffect(() => {
    atualizarFotos();
  }, [atualizar]);

  const handleRemover = (id: string) => {
    removerFoto(id);
    atualizarFotos();
  };

  return (
    <section className="galeria-card">
      <h2>Galeria de Fotos</h2>
      {fotos.length === 0 && <p className="empty">Nenhuma foto tirada ainda.</p>}
      <div className="grid">
        {fotos.map((f) => (
          <div key={f.id} className="foto-item">
            <img src={f.dataUrl} alt="Foto" />
            <div className="foto-actions">
              <button className="btn small" onClick={() => window.open(f.dataUrl, "_blank")}>Abrir</button>
              <button className="btn small outline" onClick={() => handleRemover(f.id)}>Excluir</button>
            </div>
            <div className="small-meta">{new Date(f.data).toLocaleString()}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Galeria;
