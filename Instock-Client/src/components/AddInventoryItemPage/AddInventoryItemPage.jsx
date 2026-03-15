import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddInventoryItemPage.scss";

const API_BASE = "http://localhost:5050";

const initialForm = {
  item_name: "",
  description: "",
  category: "",
  warehouse_id: "",
  status: "In stock", // "In stock" | "Out of stock"
  quantity: "", // string for controlled input
};

function isNonEmpty(value) {
  return String(value ?? "").trim().length > 0;
}

export default function AddInventoryItemPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [categories, setCategories] = useState([]);
  const [warehouses, setWarehouses] = useState([]);

  const [touched, setTouched] = useState({});
  const [loadingLists, setLoadingLists] = useState(true);
  const [saving, setSaving] = useState(false);
  const [apiError, setApiError] = useState("");

  // Fetch warehouses + categories (derived from inventories)
  useEffect(() => {
    let alive = true;

    async function load() {
      setLoadingLists(true);
      setApiError("");

      try {
        const [invRes, whRes] = await Promise.all([
          fetch(`${API_BASE}/inventories`),
          fetch(`${API_BASE}/warehouses`),
        ]);

        // Inventories -> unique categories
        if (invRes.ok) {
          const inv = await invRes.json();
          const unique = Array.from(
            new Set((inv || []).map((x) => x?.category).filter(Boolean))
          ).sort((a, b) => String(a).localeCompare(String(b)));
          if (alive) setCategories(unique);
        } else {
          if (alive) setCategories([]);
        }

        // Warehouses list
        if (whRes.ok) {
          const wh = await whRes.json();
          // Expecting: [{ id, warehouse_name, ... }]
          if (alive) setWarehouses(Array.isArray(wh) ? wh : []);
        } else {
          if (alive) setWarehouses([]);
        }
      } catch (e) {
        if (alive) setApiError("Could not load categories/warehouses from the API.");
      } finally {
        if (alive) setLoadingLists(false);
      }
    }

    load();
    return () => {
      alive = false;
    };
  }, []);

  // When status switches to Out of stock, hide quantity and force it to "0"
  useEffect(() => {
    if (form.status === "Out of stock") {
      setForm((prev) => ({ ...prev, quantity: "0" }));
    } else {
      // keep whatever user had before; if it's "0" from out-of-stock, leave it for user to adjust
    }
  }, [form.status]);

  const errors = useMemo(() => {
    const next = {};

    if (!isNonEmpty(form.item_name)) next.item_name = "Item Name is required.";
    if (!isNonEmpty(form.description)) next.description = "Description is required.";
    if (!isNonEmpty(form.category)) next.category = "Category is required.";
    if (!isNonEmpty(form.warehouse_id)) next.warehouse_id = "Warehouse is required.";

    // quantity required only when In stock
    if (form.status === "In stock") {
      if (!isNonEmpty(form.quantity)) {
        next.quantity = "Quantity is required.";
      } else {
        const n = Number(form.quantity);
        if (!Number.isFinite(n) || !Number.isInteger(n)) next.quantity = "Quantity must be an integer.";
        else if (n < 0) next.quantity = "Quantity must be 0 or more.";
      }
    }

    return next;
  }, [form]);

  const isValid = Object.keys(errors).length === 0;

  function markTouched(name) {
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  function onChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function goBack() {
    navigate("/inventory");
  }

  async function onSubmit(e) {
    e.preventDefault();

    // HTML5 validation PLUS custom validation
    // If browser finds invalid required fields, it will block submit.
    if (!isValid) return;

    setSaving(true);
    setApiError("");

    try {
      const payload = {
        item_name: form.item_name.trim(),
        description: form.description.trim(),
        category: form.category,
        warehouse_id: Number(form.warehouse_id),
        quantity: form.status === "Out of stock" ? 0 : Number(form.quantity),
        // status not required by your backend (it derives status from quantity),
        // but keeping UI status logic here per spec.
      };

      const res = await fetch(`${API_BASE}/inventories`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(text || "Failed to save inventory item.");
      }

      const created = await res.json();
      // created.id should exist
      navigate(`/inventory`);
    } catch (err) {
      setApiError(err?.message || "Failed to save inventory item.");
    } finally {
      setSaving(false);
    }
  }

  // ONLY CHANGE: wrap existing markup in an outer "shell" div
  // (Your CSS will center the card when .addInventoryShell is present)
  return (
    <div className="addInventoryShell">
      <div className="add-inventory-page">
        <div className="card">
          <div className="cardHeader">
            <button type="button" className="iconButton" onClick={goBack} aria-label="Back">
              {/* simple left arrow */}
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M15 18l-6-6 6-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <h1 className="title">Add New Inventory Item</h1>
          </div>

          <form className="form" onSubmit={onSubmit} noValidate>
            <div className="formBody">
              <section className="col">
                <h2 className="sectionTitle">Item Details</h2>

                <label className="label">
                  Item Name
                  <input
                    name="item_name"
                    className={`input ${touched.item_name && errors.item_name ? "inputError" : ""}`}
                    value={form.item_name}
                    onChange={onChange}
                    onBlur={() => markTouched("item_name")}
                    required
                    placeholder=""
                  />
                  {touched.item_name && errors.item_name && <div className="error">{errors.item_name}</div>}
                </label>

                <label className="label">
                  Description
                  <textarea
                    name="description"
                    className={`textarea ${touched.description && errors.description ? "inputError" : ""}`}
                    value={form.description}
                    onChange={onChange}
                    onBlur={() => markTouched("description")}
                    required
                    placeholder="Please enter a brief item description..."
                    rows={5}
                  />
                  {touched.description && errors.description && <div className="error">{errors.description}</div>}
                </label>

                <label className="label">
                  Category
                  <select
                    name="category"
                    className={`select ${touched.category && errors.category ? "inputError" : ""}`}
                    value={form.category}
                    onChange={onChange}
                    onBlur={() => markTouched("category")}
                    required
                    disabled={loadingLists}
                  >
                    <option value="">{loadingLists ? "Loading..." : "Please select"}</option>
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  {touched.category && errors.category && <div className="error">{errors.category}</div>}
                </label>
              </section>

              <div className="divider" />

              <section className="col">
                <h2 className="sectionTitle">Item Availability</h2>

                <div className="label">
                  <div className="labelText">Status</div>
                  <div className="radioRow">
                    <label className="radioLabel">
                      <input
                        type="radio"
                        name="status"
                        value="In stock"
                        checked={form.status === "In stock"}
                        onChange={onChange}
                      />
                      In stock
                    </label>

                    <label className="radioLabel">
                      <input
                        type="radio"
                        name="status"
                        value="Out of stock"
                        checked={form.status === "Out of stock"}
                        onChange={onChange}
                      />
                      Out of stock
                    </label>
                  </div>
                </div>

                <label className="label">
                  Warehouse
                  <select
                    name="warehouse_id"
                    className={`select ${touched.warehouse_id && errors.warehouse_id ? "inputError" : ""}`}
                    value={form.warehouse_id}
                    onChange={onChange}
                    onBlur={() => markTouched("warehouse_id")}
                    required
                    disabled={loadingLists}
                  >
                    <option value="">{loadingLists ? "Loading..." : "Please select"}</option>
                    {warehouses.map((w) => (
                      <option key={w.id} value={w.id}>
                        {w.warehouse_name}
                      </option>
                    ))}
                  </select>
                  {touched.warehouse_id && errors.warehouse_id && (
                    <div className="error">{errors.warehouse_id}</div>
                  )}
                </label>

                {form.status === "In stock" && (
                  <label className="label">
                    Quantity
                    <input
                      name="quantity"
                      className={`input ${touched.quantity && errors.quantity ? "inputError" : ""}`}
                      value={form.quantity}
                      onChange={onChange}
                      onBlur={() => markTouched("quantity")}
                      required
                      inputMode="numeric"
                      pattern="^[0-9]+$"
                      placeholder="0"
                    />
                    {touched.quantity && errors.quantity && <div className="error">{errors.quantity}</div>}
                  </label>
                )}
              </section>
            </div>

            <div className="formFooter">
              {apiError && <div className="apiError">{apiError}</div>}

              <div className="actions">
                <button type="button" className="btn btnSecondary" onClick={goBack}>
                  Cancel
                </button>

                <button type="submit" className="btn btnPrimary" disabled={!isValid || saving}>
                  {saving ? "Saving..." : "+ Add Item"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
