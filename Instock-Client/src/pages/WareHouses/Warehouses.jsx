import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Warehouses.scss";
import { api_url } from "../../assets/variables";

import deleteIcon from "../../assets/images/delete.svg";
import editIcon from "../../assets/images/edit.svg";
import cheveron from "../../assets/images/chevron.svg";
import sortDefault from "../../assets/images/sort.svg";
import WarehousesDeletePopup from "../../components//WarehousesDeletePopup/WarehousesDeletePopup.jsx";
import searchIcon from "../../assets/images/search.svg";

const Warehouses = () => {
  const [warehouses, setWarehouses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, dir: "asc" });
  const navigate = useNavigate();

 
   const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    const fetchWarehouses = async () => {
      try {
        const response = await axios.get(`${api_url}/warehouses`);
        setWarehouses(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchWarehouses();
  }, []);

  const requestSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return { key, dir: prev.dir === "asc" ? "desc" : "asc" };
      }
      return { key, dir: "asc" };
    });
  };

  const filteredWarehouses = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return warehouses;

    return warehouses.filter((warehouse) => {
      const searchableText = [
        warehouse.warehouse_name,
        warehouse.address,
        warehouse.city,
        warehouse.country,
        warehouse.contact_name,
        warehouse.contact_phone,
        warehouse.contact_email,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(query);
    });
  }, [warehouses, searchTerm]);

  const sortedWarehouses = useMemo(() => {
    if (!sortConfig.key) return filteredWarehouses;

    const dirMult = sortConfig.dir === "asc" ? 1 : -1;

    const getVal = (w) => {
      if (sortConfig.key === "warehouse_name")
        return (w.warehouse_name ?? "").toString().toLowerCase();
      if (sortConfig.key === "address")
        return `${w.address ?? ""} ${w.city ?? ""} ${w.country ?? ""}`
          .trim()
          .toLowerCase();
      if (sortConfig.key === "contact_name")
        return (w.contact_name ?? "").toString().toLowerCase();
      if (sortConfig.key === "contact_information")
        return `${w.contact_phone ?? ""} ${w.contact_email ?? ""}`
          .trim()
          .toLowerCase();
      return "";
    };

    return [...filteredWarehouses].sort((a, b) => {
      const av = getVal(a);
      const bv = getVal(b);
      if (av < bv) return -1 * dirMult;
      if (av > bv) return 1 * dirMult;
      return 0;
    });
  }, [filteredWarehouses, sortConfig]);

  const handleAddWarehouse = () => {
    navigate("/warehouses/add");
  };

  const handleRowClick = (warehouse) => {
    navigate(`/warehousedetails/${warehouse.id}`, { state: { warehouse } });
  };

  const handleDeleteClick = (event, warehouse) => {
    event.preventDefault();
    event.stopPropagation();
      
    setDeleteTarget(warehouse); 
  };

   
  const handleConfirmDelete = async () => {
  if (!deleteTarget) return;


  setWarehouses(prev =>
    prev.filter(w => w.id !== deleteTarget.id)
  );

  try {
   
    await axios.delete(`${api_url}/warehouses/${deleteTarget.id}`);
  } catch (err) {
    console.error("Warehouse delete failed:", err);
    
    setWarehouses(prev => [...prev, deleteTarget]);
  }

  // close popup
  setDeleteTarget(null);
};








  const handleEditClick = (event, id) => {
    event.preventDefault();
    event.stopPropagation();
    navigate(`/warehouses/edit/${id}`);
  };

  return (
    <div className="warehouse-list">
      <section className="warehouse-list__header">
        <div className="warehouse-list__title">
          <h1>Warehouses</h1>
        </div>
        <div className="warehouse-list__actions">
          <div className="warehouse-list__search">
            <input
            type="text"
            placeholder="Search..."
            className="warehouse-list__search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <img className="warehouse-list__search-icon" src={searchIcon}/>
          </div>
          <button className="warehouse-list__add-btn" onClick={handleAddWarehouse}>
            + Add New Warehouse
          </button>
        </div>
      </section>

      <section className="warehouse-list__body mobile-toggle-off tablet-desktop-on">
        <div className="warehouse-list__table">
          <div className="warehouse-list__row-header">
            <span className="warehouse__warehouse">
              WAREHOUSE{" "}
              <img
                className="warehouse__sort"
                src={sortDefault}
                alt=""
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  requestSort("warehouse_name");
                }}
                style={{ cursor: "pointer" }}
              />
            </span>

            <span className="warehouse__address">
              ADDRESS{" "}
              <img
                className="warehouse__sort"
                src={sortDefault}
                alt=""
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  requestSort("address");
                }}
                style={{ cursor: "pointer" }}
              />
            </span>

            <span className="warehouse__contact-name">
              CONTACT NAME{" "}
              <img
                className="warehouse__sort"
                src={sortDefault}
                alt=""
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  requestSort("contact_name");
                }}
                style={{ cursor: "pointer" }}
              />
            </span>

            <span className="warehouse__contact-information">
              CONTACT INFORMATION{" "}
              <img
                className="warehouse__sort"
                src={sortDefault}
                alt=""
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  requestSort("contact_information");
                }}
                style={{ cursor: "pointer" }}
              />
            </span>

            <span className="warehouse__action">ACTIONS</span>
          </div>

          {sortedWarehouses.map((warehouse) => (
            <div
              key={warehouse.id}
              className="warehouse-list__row"
              onClick={() => handleRowClick(warehouse)}
            >
              <span className="warehouse-list__row-name warehouse__warehouse">
                {warehouse.warehouse_name}
                <img src={cheveron} className="warehouse-list__cheveron" alt="" />
              </span>

              <span className="warehouse-list__address warehouse__address">
                {warehouse.address}, {warehouse.city}, {warehouse.country}
              </span>

              <span className="warehouse-list__name warehouse__contact-name">
                {warehouse.contact_name}
              </span>

              <div className="warehouse-list__row-info warehouse__contact-information">
                <span>{warehouse.contact_phone}</span>
                <span>{warehouse.contact_email}</span>
              </div>

              <span className="warehouse-list__actions warehouse__action">
                <button
                  className="warehouse-list__btn--delete"
                  //changed by Mike
                  onClick={(event) => handleDeleteClick(event, warehouse)}
                >
                  <img src={deleteIcon} alt="Delete" />
                </button>

                <button
                  className="warehouse-list__btn--edit"
                  onClick={(event) => handleEditClick(event, warehouse.id)}
                >
                  <img src={editIcon} alt="Edit" />
                </button>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="warehouse-list__body mobile-toggle-on tablet-desktop-off">
        <div className="warehouse-mobile-list__table">
          {filteredWarehouses.map((warehouse) => (
            <div
              key={warehouse.id}
              className="warehouse-list__row warehouse-mobile-list__row"
              onClick={() => handleRowClick(warehouse)}
            >
              <div className="warehouse-mobile__left">
                <span className="warehouse-mobile-list__header warehouse-mobile__warehouse">
                  WAREHOUSE
                </span>
                <span className="warehouse-mobile-list__name warehouse-mobile-list__text">
                  {warehouse.warehouse_name}
                  <img src={cheveron} className="warehouse-mobile-list__text-cheveron" alt="" />
                </span>

                <span className="warehouse-mobile-list__header warehouse-mobile__address">
                  ADDRESS
                </span>
                <span className="warehouse-list__address warehouse__address warehouse-mobile-list__text warehouse-mobile-list__address">
                  {warehouse.address}, {warehouse.city}, {warehouse.country}
                </span>

                <div
                  className="warehouse-mobile-list__btn--delete"
                  onClick={(event) => {
                    event.stopPropagation();
                    navigate(`/warehouses/delete/${warehouse.id}`, {
                      state: { warehouse },
                    });
                  }}
                >
                  <img src={deleteIcon} alt="Delete" />
                </div>
              </div>

              <div className="warehouse-mobile__right">
                <span className="warehouse-mobile-list__header warehouse__contact-name">
                  CONTACT NAME
                </span>
                <span className="warehouse-mobile-list__text warehouse-list__name warehouse__contact-name">
                  {warehouse.contact_name}
                </span>

                <span className="warehouse-mobile-list__header warehouse__contact-information">
                  CONTACT INFORMATION
                </span>
                <div className="warehouse-mobile-list__text warehouse-list__row-info warehouse__contact-information">
                  <span>{warehouse.contact_phone}</span>
                  <span>{warehouse.contact_email}</span>
                </div>

                <div
                  className="warehouse-mobile-list__btn--edit"
                  onClick={(event) => handleEditClick(event, warehouse.id)}
                >
                  <img src={editIcon} alt="Edit" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <WarehousesDeletePopup
        warehouse={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default Warehouses;