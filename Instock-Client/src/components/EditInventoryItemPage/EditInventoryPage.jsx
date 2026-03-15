import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./EditInventoryPage.scss";

const toIntOrNull = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};

export default function EditInventoryPage() {
  const navigate = useNavigate();
  const params = useParams();

  const inventoryId = useMemo(() => {
    const fromParam = toIntOrNull(params.id);
    return fromParam ?? 1;
  }, [params.id]);

  const [form, setForm] = useState({
    name: "",
    sku: "",
    quantity: 0,
    location: "",
    notes: "",
  });

  const [originalItem, setOriginalItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        setLoading(true);

        const res = await fetch(
          `http://localhost:5050/inventories/${inventoryId}`,
          { signal: controller.signal }
        );

        if (!res.ok) {
          throw new Error(
            `Failed to load inventory ${inventoryId}: ${res.status}`
          );
        }

        const item = await res.json();
        setOriginalItem(item);

        setForm({
          name: item?.item_name ?? "",
          sku: item?.id != null ? String(item.id) : "",
          quantity: Number(item?.quantity ?? 0),
          location: item?.warehouse ?? "",
          notes: item?.description ?? "",
        });
      } catch (err) {
        if (err?.name !== "AbortError") console.error(err);
      } finally {
        setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, [inventoryId]);

  const onChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: name === "quantity" ? Number(value) : value,
    }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    try {
      if (!originalItem) {
        alert("Item not loaded yet.");
        return;
      }

      const payload = {
        item_name: form.name,
        category: originalItem.category,
        quantity: Number(form.quantity ?? 0),
        description: form.notes,
        warehouse_id: originalItem.warehouse_id,
      };

      const res = await fetch(
        `http://localhost:5050/inventories/${inventoryId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(
          `Failed to update inventory ${inventoryId}: ${res.status} ${text}`
        );
      }

      navigate("/inventory");
    } catch (err) {
      console.error(err);
      alert("Failed to save changes. Check console for details.");
    }
  };

  return (
    <div className="editInventoryShell">
      <div className="edit-inventory-page">
        <div className="edit-card">
          <div className="edit-card-header">
            <h1>Edit Inventory</h1>
            <p className="edit-card-subtitle">
              Editing item ID: <strong>{inventoryId}</strong>
            </p>
          </div>

          <div className="edit-card-body">
            {loading ? (
              <div>Loading item...</div>
            ) : (
              <form className="edit-form" onSubmit={onSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    placeholder="Item name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="sku">SKU</label>
                  <input
                    id="sku"
                    name="sku"
                    value={form.sku}
                    onChange={onChange}
                    placeholder="SKU"
                    disabled
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="quantity">Quantity</label>
                  <input
                    id="quantity"
                    name="quantity"
                    type="number"
                    value={form.quantity}
                    onChange={onChange}
                    min="0"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="location">Location</label>
                  <input
                    id="location"
                    name="location"
                    value={form.location}
                    onChange={onChange}
                    placeholder="Warehouse"
                    disabled
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="notes">Notes</label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={form.notes}
                    onChange={onChange}
                    placeholder="Description"
                    rows={4}
                  />
                </div>

                <div className="form-actions">
                  <button
                    type="button"
                    className="button-secondary"
                    onClick={() => navigate(-1)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="button-primary">
                    Save Changes
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
