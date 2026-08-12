import { useMemo, useState } from "react";
import type { InventoryItem } from "../radarTypes";

type Props = {
  inventory: InventoryItem[];
  onAdd: (item: Omit<InventoryItem, "id">) => void;
  onUpdate: (id: string, patch: Partial<Omit<InventoryItem, "id">>) => void;
  onRemove: (id: string) => void;
};

const UNCATEGORIZED = "Sans catégorie";

export function InventoryView({ inventory, onAdd, onUpdate, onRemove }: Props) {
  const [newName, setNewName] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [newQuantity, setNewQuantity] = useState(1);

  const groups = useMemo(() => {
    const byCat = new Map<string, InventoryItem[]>();
    for (const it of inventory) {
      const cat = it.category.trim() || UNCATEGORIZED;
      const list = byCat.get(cat);
      if (list) list.push(it);
      else byCat.set(cat, [it]);
    }
    const sortedCats = Array.from(byCat.keys()).sort((a, b) => {
      if (a === UNCATEGORIZED) return 1;
      if (b === UNCATEGORIZED) return -1;
      return a.localeCompare(b, "fr");
    });
    return sortedCats.map((cat) => ({
      cat,
      items: byCat.get(cat)!.sort((a, b) => a.name.localeCompare(b.name, "fr")),
    }));
  }, [inventory]);

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    const name = newName.trim();
    if (!name) return;
    onAdd({
      name,
      category: newCategory.trim(),
      quantity: Number.isFinite(newQuantity) ? newQuantity : 0,
    });
    setNewName("");
    setNewQuantity(1);
  }

  return (
    <div className="inventory-view">
      <h2>Inventaire courses</h2>

      {groups.length === 0 ? (
        <p className="inventory-empty">
          Aucun produit pour l'instant. Ajoute-en un ci-dessous.
        </p>
      ) : (
        <div className="inventory-groups">
          {groups.map(({ cat, items }) => (
            <section key={cat} className="inventory-group">
              <h3>{cat}</h3>
              <ul className="inventory-list" role="list">
                {items.map((it) => (
                  <li key={it.id} className="inventory-item">
                    <span className="inventory-item-name">{it.name}</span>
                    <div
                      className="inventory-qty"
                      role="group"
                      aria-label={`Quantité de ${it.name}`}
                    >
                      <button
                        type="button"
                        className="inventory-btn"
                        aria-label={`Diminuer ${it.name}`}
                        onClick={() =>
                          onUpdate(it.id, {
                            quantity: Math.max(0, it.quantity - 1),
                          })
                        }
                      >
                        −
                      </button>
                      <input
                        type="number"
                        className="inventory-qty-input"
                        min={0}
                        value={it.quantity}
                        aria-label={`Quantité de ${it.name}`}
                        onChange={(e) => {
                          const n = parseInt(e.target.value, 10);
                          onUpdate(it.id, {
                            quantity: Number.isFinite(n) && n >= 0 ? n : 0,
                          });
                        }}
                      />
                      <button
                        type="button"
                        className="inventory-btn"
                        aria-label={`Augmenter ${it.name}`}
                        onClick={() =>
                          onUpdate(it.id, { quantity: it.quantity + 1 })
                        }
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="inventory-remove"
                      aria-label={`Supprimer ${it.name}`}
                      onClick={() => {
                        if (confirm(`Supprimer "${it.name}" ?`)) onRemove(it.id);
                      }}
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      <form className="inventory-add" onSubmit={handleAdd}>
        <h3>Ajouter un produit</h3>
        <div className="inventory-add-row">
          <input
            type="text"
            placeholder="Nom (ex: lait)"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            aria-label="Nom du produit"
            required
          />
          <input
            type="text"
            placeholder="Catégorie (ex: Frais)"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            aria-label="Catégorie"
            list="inventory-category-suggestions"
          />
          <datalist id="inventory-category-suggestions">
            {groups
              .map((g) => g.cat)
              .filter((c) => c !== UNCATEGORIZED)
              .map((c) => (
                <option key={c} value={c} />
              ))}
          </datalist>
          <input
            type="number"
            min={0}
            value={newQuantity}
            onChange={(e) => setNewQuantity(parseInt(e.target.value, 10))}
            aria-label="Quantité initiale"
            className="inventory-add-qty"
          />
          <button type="submit" className="inventory-add-btn">
            Ajouter
          </button>
        </div>
      </form>
    </div>
  );
}
