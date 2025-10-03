import React, { useEffect, useState } from "react";
import { obterHistorico, removerItem } from "../utils/armazenamento";

interface Item {
  id: string;
  valor: string;
  tipo: string;
  data: string;
}

const Historico: React.FC = () => {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    atualizarLista();
    const onStorage = () => atualizarLista();
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const atualizarLista = () => setItems(obterHistorico());

  const handleRemover = (id: string) => {
    removerItem(id);
    atualizarLista();
  };

  return (
    <section className="history-card">
      <h2>Histórico</h2>
      {items.length === 0 ? (
        <p className="empty">Nenhum QR escaneado ainda.</p>
      ) : (
        <ul className="history-list">
          {items.map((it) => (
            <li key={it.id} className="history-item">
              <div className="history-main">
                <div>
                  <div className="small-meta">{new Date(it.data).toLocaleString()}</div>
                  <div className="valor">{it.valor}</div>
                </div>
              </div>
              <div className="history-actions">
                <button className="btn small" onClick={() => navigator.clipboard?.writeText(it.valor)}>Copiar</button>
                <button className="btn small outline" onClick={() => handleRemover(it.id)}>Excluir</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default Historico;
