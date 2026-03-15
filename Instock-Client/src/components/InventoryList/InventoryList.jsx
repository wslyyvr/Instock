import "./InventoryList.scss";
import Button from "../Button/Button.jsx";
import sortIconTag from "../../assets/images/sort.svg";
import deleteIconTag from "../../assets/images/delete.svg";
import editIconTag from "../../assets/images/edit.svg";
import detailIconTag from "../../assets/images/chevron.svg";
import searchIconTag from "../../assets/images/search.svg";
import InventoryDeletePopup from "../InventoryDeletePopup/InventoryDeletePopup.jsx";
import { useNavigate } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";
import axios from "axios";
import { api_url } from "../../assets/variables";

function InventoryList() {
  const navigate = useNavigate();

  const [inventoryData, setInventoryData] = useState([]);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showMock, setShowMock] = useState(true);

  // fetch inventories from server
  useEffect(() => {
    fetchInventory()
  }, [])
  const fetchInventory = async () => {
      try {
        const response = await axios.get(`${api_url}/inventories`);
        setInventoryData(response.data);
      } catch (error) {
        console.error("Error fetching inventory:", error);
      }
    }

  // useEffect(() => {
  //   const fetchInventory = async () => {
  //     if (showMock) {
  //       // if has constant data
  //       setInventoryData(mockInventory);
  //     } else {
  //       // API data
  //       try {
  //         const response = await axios.get(`${api_url}/inventory`);
  //         setInventoryData(response.data);
  //         console.log("API response:", response);
  //         console.log("API response.data:", response.data);
  //       } catch (err) {
  //         console.error(err);
  //       }
  //     }
  //   } , []);

  //   fetchInventory();
  // }, [showMock]);
  // delete item
  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    //  updata UI
    setInventoryData(prev => prev.filter(item => item.id !== deleteTarget.id));

    // if data from API updata DB
    if (!showMock) {
      try {
        await axios.delete(`${api_url}/inventory/${deleteTarget.id}`);
      } catch (err) {
        console.error(err);
        // if DBdelete DB fail
        setInventoryData(prev => [...prev, deleteTarget]);
      }
    }

    //close popup
    setDeleteTarget(null);
  };

  //only work for Mobile delete
  const handleDeleteFromMobile = (id) => {

    try {
      setInventoryData(prev => prev.filter(item => item.id !== id));


      //
      const visibleData = inventoryData.filter(item => !deletedIds.includes(item.id));

      // remove from UI after successful delete
      setInventoryData((prev) => prev.filter((i) => i.id !== deleteTarget.id));
      setDeleteTarget(null);
    
      
  } catch (error) {
    console.error("Error deleting inventory item:", error);
  }
};

  // search (item name, category, description, warehouse, status)
const filteredInventory = useMemo(() => {
  const query = searchTerm.trim().toLowerCase();
  if (!query) return inventoryData;

  return inventoryData.filter((item) => {
    const text = [
      item.item_name,
      item.category,
      item.status,
      item.warehouse,
      item.description,
    ]
      .join(" ")
      .toLowerCase();

    return text.includes(query);
  });
}, [inventoryData, searchTerm]);





  //Work for sort 
   const [sortConfig, setSortConfig] = useState({ key: null, dir: "asc" });
  const requestSort = (key) => {
    setSortConfig(prev => {
      if (prev.key === key) {
        return { key, dir: prev.dir === "asc" ? "desc" : "asc" };
      }
      return { key, dir: "asc" };
    });
  };

    const sortedInventory = useMemo(() => {
    if (!sortConfig.key) return filteredInventory;

    const dirMult = sortConfig.dir === "asc" ? 1 : -1;

    const getVal = (item) => {
      switch (sortConfig.key) {
        case "item_name": return (item.item_name ?? "").toLowerCase();
        case "category": return (item.category ?? "").toLowerCase();
        case "status": return (item.status ?? "").toLowerCase();
        case "quantity": return item.quantity ?? 0;
        case "warehouse": return (item.warehouse ?? "").toLowerCase();
        default: return "";
      }
    };

    return [...filteredInventory].sort((a, b) => {
      const av = getVal(a);
      const bv = getVal(b);
      if (av < bv) return -1 * dirMult;
      if (av > bv) return 1 * dirMult;
      return 0;
    });
  }, [filteredInventory, sortConfig]);



  //Link to API
  useEffect(() => {
    const fetchInventory = async () => {
      try {
        const response = await axios.get(`${api_url}/inventories`);
        setInventoryData(response.data);
        // console.log("API response:", response);
        // console.log("API response.data:", response.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchInventory();
  }, []);


  // delete item
  // const handleConfirmDelete = async () => {
  //   if (!deleteTarget) return;

  //   // UI updata
  //   setInventoryData(prev => prev.filter(item => item.id !== deleteTarget.id));

  //   try {
  //     // deelet item in DB
  //     await axios.delete(`${api_url}/inventories/${deleteTarget.id}`);
  //     console.log("DB Deleted item is:", deleteTarget.id);
  //   } catch (err) {
  //     console.error("DB delete failed:", err);
      
  //     setInventoryData(prev => [...prev, deleteTarget]);
  //   }

  //   // close Popup
  //   setDeleteTarget(null);
  // };







// determine screen size
const [isMobile, setIsMobile] = useState(
  window.innerWidth >= 375 && window.innerWidth <= 767
);

useEffect(() => {
  const handleResize = () =>
    setIsMobile(window.innerWidth >= 375 && window.innerWidth <= 767);
  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
}, []);

// helper for your badge class (your CSS expects these classnames)
const statusClass =
  (status) =>
    String(status).toLowerCase() === "in stock" ? "status--in" : "status--out";

return (
  <div className="InventoryBlock">
    <div className="InventoryTop">
      <h1 className="InventoryTitle">Inventory</h1>

      <div className="InventoryTopRight">
        <div className="InventorySearch">
          <input
            type="text"
            className="InventorySearchInput"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <div className="InventorySearchIcon">
            <Button
              icon={<img src={searchIconTag} alt="search" className="searchIcon" />}
              variant="icon"
              onClick={() => { }}
            />
          </div>
        </div>

        <Button
          variant="AddNew"
          text="+ Add New Item"
          initialBackgroundColor="#2E66E5"
          initialColor="white"
          onClick={() => navigate("/inventory/add")}
        />
      </div>
    </div>

    {isMobile ? (
      <div className="InventoryMobileTableBlock">
        {filteredInventory.map((item) => (
          <table className="InventoryMobileTable" key={item.id}>
            <tbody>
              <tr className="InventoryMobileTableRow">
                <td className="InventoryMobileTableElement">
                  <div className="InventoryMobileTableLabel">INVENTORY ITEM</div>
                  <div className="InventoryMobileTableSpecialPart">
                    <div className="InventoryMobileTableSpecialPartValue">
                      {item.item_name}
                    </div>
                    <Button
                      icon={<img src={detailIconTag} alt="detail" className="detailIcon" />}
                      variant="icon"
                      onClick={() => navigate(`/inventory/${item.id}`)}
                    />
                  </div>
                </td>

                <td className="InventoryMobileTableElement">
                  <div className="InventoryMobileTableLabel">STATUS</div>
                  <div className="InventoryMobileTableValue">
                    <span className={statusClass(item.status)}>{item.status}</span>
                  </div>
                </td>
              </tr>

              <tr className="InventoryMobileTableRow">
                <td className="InventoryMobileTableElement">
                  <div className="InventoryMobileTableLabel">CATEGORY</div>
                  <div className="InventoryMobileTableValue">{item.category}</div>
                </td>

                <td className="InventoryMobileTableElement">
                  <div className="InventoryMobileTableLabel">QTY</div>
                  <div className="InventoryMobileTableValue">{item.quantity}</div>
                </td>
              </tr>

              <tr className="InventoryMobileTableRow">
                <td className="InventoryMobileTableElement">
                  <div className="InventoryMobileTableLabel"></div>
                  <div className="InventoryMobileTableValue"></div>
                </td>

                <td className="InventoryMobileTableElement">
                  <div className="InventoryMobileTableLabel">WAREHOUSE</div>
                  <div className="InventoryMobileTableValue">{item.warehouse}</div>
                </td>
              </tr>

              <tr className="InventoryMobileTableRow">
                <td className="InventoryMobileTableActions" colSpan={2}>
                  <Button
                    icon={
                      <img
                        src={deleteIconTag}
                        alt="delete"
                        className="InventoryMobileTableDeleteIcon"
                      />
                    }
                    variant="icon"
                    onClick={() => navigate(`/inventory/delete/${item.id}`, { state: { item }, })
                    }
                  />
                  <Button
                    icon={
                      <img
                        src={editIconTag}
                        alt="edit"
                        className="InventoryMobileTableEditIcon"
                      />
                    }
                    variant="icon"
                    onClick={() => navigate(`/inventory/edit/${item.id}`)}
                  />
                </td>
              </tr>
            </tbody>
          </table>
        ))}
      </div>
    ) : (
      <table className="InventoryTable">
        <thead>
          <tr>
            <th>
              <div className="theadContent">
                <span>INVENTORY ITEM</span>
                <Button
                  icon={<img src={sortIconTag} alt="sort" className="sortIcon" />}
                  variant="icon"
                   onClick={() => requestSort("item_name")}
                />
              </div>
            </th>

            <th>
              <div className="theadContent">
                <span>CATEGORY</span>
                <Button
                  icon={<img src={sortIconTag} alt="sort" className="sortIcon" />}
                  variant="icon"
                   onClick={() => requestSort("category")}
                />
              </div>
            </th>

            <th>
              <div className="theadContent">
                <span>STATUS</span>
                <Button
                  icon={<img src={sortIconTag} alt="sort" className="sortIcon" />}
                  variant="icon"
                 onClick={() => requestSort("status")}
                />
              </div>
            </th>

            <th>
              <div className="theadContent">
                <span>QTY</span>
                <Button
                  icon={<img src={sortIconTag} alt="sort" className="sortIcon" />}
                  variant="icon"
                  onClick={() => requestSort("quantity")}
                />
              </div>
            </th>

            <th>
              <div className="theadContent">
                <span>WAREHOUSE</span>
                <Button
                  icon={<img src={sortIconTag} alt="sort" className="sortIcon" />}
                  variant="icon"
                  onClick={() => requestSort("warehouse")}
                />
              </div>
            </th>

            <th>
              <div className="theadContent">
                <span>ACTIONS</span>
              </div>
            </th>
          </tr>
        </thead>

        <tbody>
          {sortedInventory.map((item) => (
            <tr
              key={item.id}
              onClick={() => navigate(`/inventory/${item.id}`)}
              style={{ cursor: "pointer" }}
            >
              <td>
                <div className="InventoryName">
                  {item.item_name}
                  <Button
                    icon={<img src={detailIconTag} alt="detail" className="detailIcon" />}
                    variant="icon"
                    onClick={() => navigate(`/inventory/${item.id}`)}
                  />
                </div>
              </td>

              <td>{item.category}</td>

              <td className="InventoryMobileTableElement">
                <span className={statusClass(item.status)}>{item.status}</span>
              </td>

              <td>{item.quantity}</td>

              <td>{item.warehouse}</td>

              <td>
                <div className="InventoryActionBar">
                  <Button
                    icon={<img src={deleteIconTag} alt="delete" className="deleteIcon" />}
                    variant="icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      setDeleteTarget(item);
                    }}
                  />
                  <Button
                    icon={<img src={editIconTag} alt="edit" className="editIcon" />}
                    variant="icon"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/inventory/edit/${item.id}`);
                    }}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    )}

    <InventoryDeletePopup
      inventory={deleteTarget}
      onCancel={() => setDeleteTarget(null)}
      onConfirm={handleConfirmDelete}
    />
  </div>
);
}

export default InventoryList;