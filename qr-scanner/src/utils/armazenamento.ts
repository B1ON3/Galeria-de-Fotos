export interface Item {
  id: string;
  valor: string;
  tipo: string;
  data: string;
}

const KEY = "pwa_qr_historico_v1";

function gerarId() {
  return "_" + Math.random().toString(36).substr(2, 9);
}

export function obterHistorico(): Item[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Item[];
  } catch (e) {
    console.warn("Erro parse histórico:", e);
    return [];
  }
}

export function adicionarItem({ valor, data, tipo = "qr" }: Omit<Item, "id">): Item {
  const historico = obterHistorico();
  const novo: Item = { id: gerarId(), valor, data: data || new Date().toISOString(), tipo };
  historico.unshift(novo);
  localStorage.setItem(KEY, JSON.stringify(historico));
  window.dispatchEvent(new Event("storage"));
  return novo;
}

export function removerItem(id: string): Item[] {
  const historico = obterHistorico();
  const filtrado = historico.filter((it) => it.id !== id);
  localStorage.setItem(KEY, JSON.stringify(filtrado));
  window.dispatchEvent(new Event("storage"));
  return filtrado;
}

export function limparHistorico() {
  localStorage.removeItem(KEY);
  window.dispatchEvent(new Event("storage"));
}
