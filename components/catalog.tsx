"use client";

import { useDeferredValue, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { ProductGrid } from "@/components/cards";
import { categories, type Product } from "@/lib/catalog";

const collator = new Intl.Collator("pt-BR");
const normalize = (text: string) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();

export function CatalogLoading() {
  return <div aria-busy="true" className="catalog-loading">
    <p role="status">Carregando joias…</p>
    <div className="product-grid" aria-hidden="true"><div /><div /><div /></div>
  </div>;
}

export function Catalog({ products }: { products: Product[] }) {
  const params = useSearchParams();
  const query = params.get("busca") ?? "";
  const category = categories.find((item) => item === params.get("categoria")) ?? "";
  const orderParam = params.get("ordem");
  const order = orderParam === "az" || orderParam === "za" ? orderParam : "destaques";
  const deferredQuery = useDeferredValue(query);
  const searchInput = useRef<HTMLInputElement>(null);
  const search = normalize(deferredQuery);
  const results = products.filter((item) =>
    (!category || item.category === category) &&
    (!search || normalize(`${item.name} ${item.category} ${item.excerpt} ${item.collection}`).includes(search))
  );

  if (order !== "destaques") {
    results.sort((first, second) => {
      const comparison = collator.compare(first.name, second.name);
      return order === "az" ? comparison : -comparison;
    });
  }

  useEffect(() => {
    const current = new URLSearchParams(window.location.search).get("busca") ?? "";
    const input = searchInput.current;
    if (input && current === query && input.value !== query) input.value = query;
  }, [query]);

  function setParams(patch: Record<string, string>) {
    const url = new URL(window.location.href);
    for (const [key, value] of Object.entries(patch)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    window.history.replaceState(null, "", url);
  }

  const clear = () => setParams({ busca: "", categoria: "", ordem: "" });
  const pending = query !== deferredQuery;

  return <section className="catalog" aria-label="Busca e filtros do catálogo">
    <div id="busca" className="catalog-controls">
      <div className="search-field">
        <Search size={19} strokeWidth={1.5} aria-hidden />
        <label htmlFor="catalog-search" className="sr-only">Buscar joias</label>
        <input id="catalog-search" ref={searchInput} type="search" defaultValue={query} maxLength={90} placeholder="Buscar uma joia"
          onChange={(event) => setParams({ busca: event.target.value })} />
        {query && <button type="button" className="icon-action" aria-label="Limpar busca" onClick={() => setParams({ busca: "" })}><X size={16} aria-hidden /></button>}
      </div>
      <div className="catalog-sort">
        <label htmlFor="catalog-order">Ordenar por</label>
        <select id="catalog-order" value={order} onChange={(event) => setParams({ ordem: event.target.value === "destaques" ? "" : event.target.value })}>
          <option value="destaques">Destaques</option>
          <option value="az">Nome (A–Z)</option>
          <option value="za">Nome (Z–A)</option>
        </select>
      </div>
    </div>
    <div className="filter-row" role="group" aria-label="Filtrar por categoria">
      {["", ...categories].map((item) =>
        <button key={item} type="button" aria-pressed={category === item} onClick={() => setParams({ categoria: item })}>{item || "Todas as joias"}</button>
      )}
    </div>
    <div className="catalog-status">
      <p role="status">{pending ? "Buscando joias…" : `${results.length} ${results.length === 1 ? "joia" : "joias"}`}</p>
      {products.some((item) => item.editorial) && <p className="editorial-note">Seleção editorial · imagens ilustrativas</p>}
    </div>
    <div aria-busy={pending}>
      {results.length > 0 ? <ProductGrid items={results} /> : <div className="catalog-empty">
        <h2>Nenhuma joia encontrada.</h2>
        <p>Tente outro termo ou veja todas as categorias.</p>
        <button className="action action--solid" type="button" onClick={clear}>Limpar filtros <X size={15} aria-hidden /></button>
      </div>}
    </div>
  </section>;
}
