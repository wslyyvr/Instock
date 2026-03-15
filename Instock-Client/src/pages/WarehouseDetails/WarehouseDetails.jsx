import { useLocation, useParams, useNavigate, Link } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";
import backArrow from "../../assets/images/arrow_back.svg";
import editWhiteIcon from "../../assets/images/edit-white.svg";
import deleteIcon from "../../assets/images/delete.svg";
import editIcon from "../../assets/images/edit.svg";
import cheveron from "../../assets/images/chevron.svg";
import sortDefault from "../../assets/images/sort.svg";
import { api_url } from "../../assets/variables";
import axios from "axios";
import InventoryDeletePopup from "../../components/InventoryDeletePopup/InventoryDeletePopup.jsx";
import "./WarehouseDetails.scss";

const WarehouseDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { warehouse } = location.state || {};
  const { id } = useParams();

  const [inventory, setInventory] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, dir: "asc" });
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    const fetchInventory = async () => {
      try {
        const response = await axios.get(`${api_url}/inventories`);
        const filtered = response.data.filter(
          (item) => String(item.warehouse_id) === String(id)
        );
        setInventory(filtered);
      } catch (error) {
        console.log(error);
      }
    };

    fetchInventory();
  }, [id]);

  const requestSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return { key, dir: prev.dir === "asc" ? "desc" : "asc" };
      }
      return { key, dir: "asc" };
    });
  };

  const sortedInventory = useMemo(() => {
    if (!sortConfig.key) return inventory;

    const dirMult = sortConfig.dir === "asc" ? 1 : -1;

    return [...inventory].sort((a, b) => {
      const getVal = (x) => {
        if (sortConfig.key === "item_name")
          return (x.item_name ?? "").toString().toLowerCase();
        if (sortConfig.key === "category")
          return (x.category ?? "").toString().toLowerCase();
        if (sortConfig.key === "status")
          return (x.status ?? "").toString().toLowerCase();
        if (sortConfig.key === "quantity") return Number(x.quantity ?? 0);
        return "";
      };

      const av = getVal(a);
      const bv = getVal(b);

      if (sortConfig.key === "quantity") {
        if (av < bv) return -1 * dirMult;
        if (av > bv) return 1 * dirMult;
        return 0;
      }

      if (av < bv) return -1 * dirMult;
      if (av > bv) return 1 * dirMult;
      return 0;
    });
  }, [inventory, sortConfig]);

  const handleBackClick = () => {
    navigate(-1);
  };

  const handleEditClick = (event) => {
    event.preventDefault();
    event.stopPropagation();
    navigate(`/warehouses/edit/${id}`, { state: { warehouse } });
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;

    const snapshot = inventory;
    setInventory((prev) => prev.filter((i) => i.id !== deleteTarget.id));

    try {
      await axios.delete(`${api_url}/inventories/${deleteTarget.id}`);
      setDeleteTarget(null);
    } catch (error) {
      console.error("Error deleting inventory item:", error);
      setInventory(snapshot);
      setDeleteTarget(null);
    }
  };

  if (!warehouse) {
    return <div className="warehouse-details-page">Loading...</div>;
  }

  return (
    <div className="warehouse-details-page">
      <div className="tablet-desktop-only">
        <div className="warehouse-details">
          <section className="warehouse-details__header">
            <div className="warehouse-details__header-left">
              <div
                className="warehouse-details__header-left-back"
                onClick={handleBackClick}
              >
                <img src={backArrow} alt="Back" />
              </div>
              <h1 className="warehouse-details__header-left-title">
                {warehouse.warehouse_name}
              </h1>
            </div>
            <div className="warehouse-details__header-right">
              <div
                className="warehouse-details__header-right-edit"
                onClick={handleEditClick}
              >
                <img src={editWhiteIcon} alt="Edit" />
                Edit
              </div>
            </div>
          </section>

          <section className="warehouse-details__details">
            <div className="warehouse-details__details-address">
              <div className="warehouse-details__details-header">
                WAREHOUSE ADDRESS:
              </div>
              <div className="warehouse-details__details-body">
                {warehouse.address}, {warehouse.city}, {warehouse.country}
              </div>
            </div>

            <div className="warehouse-details__details-contactname">
              <div className="warehouse-details__details-header">
                CONTACT NAME:
              </div>
              <div className="warehouse-details__details-body warehouse-details__details-body-name">
                <div>{warehouse.contact_name}
                  </div> 
                  <div>
                    {warehouse.contact_position}
                  </div>
              </div>
            </div>

            <div className="warehouse-details__details-contactinfo">
              <div className="warehouse-details__details-header">
                CONTACT INFORMATION:
              </div>
              <div className="warehouse-details__details-body">
                <div>{warehouse.contact_phone}</div>
                <div>{warehouse.contact_email}</div>
              </div>
            </div>
          </section>

          <section className="warehouse-details__table">
            <div className="warehouse-details__table-header">
              <div className="warehouse-details__table-header-item">
                INVENTORY ITEM
                <img
                  className="warehouse-details__table-header-sort"
                  src={sortDefault}
                  alt=""
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    requestSort("item_name");
                  }}
                  style={{ cursor: "pointer" }}
                />
              </div>
              <div className="warehouse-details__table-header-category">
                CATEGORY
                <img
                  className="warehouse-details__table-header-sort"
                  src={sortDefault}
                  alt=""
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    requestSort("category");
                  }}
                  style={{ cursor: "pointer" }}
                />
              </div>
              <div className="warehouse-details__table-header-status">
                STATUS
                <img
                  className="warehouse-details__table-header-sort"
                  src={sortDefault}
                  alt=""
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    requestSort("status");
                  }}
                  style={{ cursor: "pointer" }}
                />
              </div>
              <div className="warehouse-details__table-header-quantity">
                QUANTITY
                <img
                  className="warehouse-details__table-header-sort"
                  src={sortDefault}
                  alt=""
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    requestSort("quantity");
                  }}
                  style={{ cursor: "pointer" }}
                />
              </div>
              <div className="warehouse-details__table-header-actions">
                ACTIONS
              </div>
            </div>

            {sortedInventory.map((item) => (
              <div className="warehouse-details__table-body" key={item.id}>
                <Link
                  to={`/inventory/${item.id}`}
                  className="warehouse-details__table-body-item"
                >
                  {item.item_name}
                  <img
                    className="warehouse-details__table-body-item-cheveron"
                    src={cheveron}
                    alt=""
                  />
                </Link>
                <div className="warehouse-details__table-body-category">
                  {item.category}
                </div>
                <div className="warehouse-details__table-body-status">
                  <span
                    className={`status-badge ${
                      item.status?.toLowerCase() === "in stock"
                        ? "status--in-stock"
                        : "status--out-of-stock"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <div className="warehouse-details__table-body-quantity">
                  {item.quantity}
                </div>
                <div className="warehouse-details__table-body-actions">
                  <img
                    src={deleteIcon}
                    alt="Delete"
                    style={{ cursor: "pointer" }}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setDeleteTarget(item);
                    }}
                  />
                  <img
                    src={editIcon}
                    alt="Edit"
                    style={{ cursor: "pointer" }}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      navigate(`/inventory/edit/${item.id}`);
                    }}
                  />
                </div>
              </div>
            ))}
          </section>
        </div>
      </div>

      <div className="mobile-only">
        <div className="warehouse-details-mobile">
          <section className="warehouse-details__header">
            <div className="warehouse-details__header-left">
              <div
                className="warehouse-details__header-left-back"
                onClick={handleBackClick}
              >
                <img src={backArrow} alt="Back" />
              </div>
              <h1 className="warehouse-details__header-left-title">
                {warehouse.warehouse_name}
              </h1>
            </div>
            <div className="warehouse-details__header-right">
              <div
                className="warehouse-details__header-right-edit"
                onClick={handleEditClick}
              >
                <img src={editWhiteIcon} alt="Edit" />
              </div>
            </div>
          </section>

          <section className="warehouse-details__details">
            <div className="warehouse-details__details-address">
              <div className="warehouse-details__details-header">
                WAREHOUSE ADDRESS:
              </div>
              <div className="warehouse-details__details-body warehouse-details__details-body-address">
                {warehouse.address}, {warehouse.city}, {warehouse.country}
              </div>
            </div>

            <div className="warehouse-details__second">
              <div className="warehouse-details__details-contactname">
                <div className="warehouse-details__details-header">
                  CONTACT NAME:
                </div>
                <div className="warehouse-details__details-body">
                  <div>{warehouse.contact_name}
                  </div> 
                  <div>
                    {warehouse.contact_position}
                  </div>
                </div>
              </div>

              <div className="warehouse-details__details-contactinfo">
                <div className="warehouse-details__details-header">
                  CONTACT INFORMATION:
                </div>
                <div className="warehouse-details__details-body">
                  <div>{warehouse.contact_phone}</div>
                  <div>{warehouse.contact_email}</div>
                </div>
              </div>
            </div>
          </section>

          {inventory.map((item) => (
            <section className="warehouse-details__table" key={item.id}>
              <div className="warehouse-details__table-left">
                <div className="warehouse-details__table-left-header">
                  INVENTORY ITEM
                </div>

                <Link
                  to={`/inventory/${item.id}`}
                  className="warehouse-details__table-left-item-body"
                  style={{ textDecoration: "none" }}
                >
                  {item.item_name}
                  <img
                    className="warehouse-details__table-left-item-cheveron-body"
                    src={cheveron}
                    alt=""
                  />
                </Link>

                <div className="warehouse-details__table-left-header">
                  CATEGORY
                </div>
                <div className="warehouse-details__table-left-category-body">
                  {item.category}
                </div>

                <div className="warehouse-details__table-left-action-body">
                  <img
                    src={deleteIcon}
                    alt="Delete"
                    style={{ cursor: "pointer" }}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setDeleteTarget(item);
                    }}
                  />
                </div>
              </div>

              <div className="warehouse-details__table-right">
                <div className="warehouse-details__table-right-header">
                  STATUS
                </div>

                <div className="warehouse-details__table-right-status-body">
                  <span
                    className={`status-badge ${
                      item.status?.toLowerCase() === "in stock"
                        ? "status--in-stock"
                        : "status--out-of-stock"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <div className="warehouse-details__table-right-header">
                  QTY
                </div>
                <div className="warehouse-details__table-right-quantity-body">
                  {item.quantity}
                </div>

                <div className="warehouse-details__table-right-action-body">
                  <img
                    src={editIcon}
                    alt="Edit"
                    style={{ cursor: "pointer" }}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      navigate(`/inventory/edit/${item.id}`);
                    }}
                  />
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>

      <InventoryDeletePopup
        inventory={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default WarehouseDetails;