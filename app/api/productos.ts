import { BASE_URL } from "./config";

export type Producto = {
  id: string;
  titulo: string;
  precio: number;
  descripcion: string;
  uri?: string | null;
};

export async function fetchProducts(): Promise<Producto[]> {
  const r = await fetch(`${BASE_URL}/products`);
  return r.json();
}

export async function createProduct(p: Omit<Producto, "id">): Promise<Producto> {
  const r = await fetch(`${BASE_URL}/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(p),
  });
  return r.json();
}
