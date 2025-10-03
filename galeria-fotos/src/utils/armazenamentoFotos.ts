export interface Foto {
  id: string;
  dataUrl: string;
  data: string;
}

const KEY = "pwa_galeria_fotos_v1";

function gerarId() {
  return "_" + Math.random().toString(36).substr(2, 9);
}

export function obterFotos(): Foto[] {
  const raw = localStorage.getItem(KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as Foto[];
  } catch {
    return [];
  }
}

export function adicionarFoto(dataUrl: string): Foto {
  const fotos = obterFotos();
  const novo: Foto = { id: gerarId(), dataUrl, data: new Date().toISOString() };
  fotos.unshift(novo);
  localStorage.setItem(KEY, JSON.stringify(fotos));
  return novo;
}

export function removerFoto(id: string) {
  const fotos = obterFotos().filter((f) => f.id !== id);
  localStorage.setItem(KEY, JSON.stringify(fotos));
  return fotos;
}
