import "./InventoryDetail.scss";
import Button from "../Button/Button.jsx";
import BackIconTag from "../../assets/images/arrow_back.svg";
import detailPageEditIconTag from "../../assets/images/edit-white.svg";

import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import { api_url } from "../../assets/variables";

function useIsMobile(min = 375, max = 767) {
  const [isMobile, setIsMobile] = useState(
    window.innerWidth >= min && window.innerWidth <= max
  );

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth >= min && window.innerWidth <= max);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [min, max]);

  return isMobile;
}

function InventoryDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  const isMobile = useIsMobile();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    const fetchOne = async () => {
      try {
        setLoading(true);
        setLoadError("");

        const res = await axios.get(`${api_url}/inventories/${id}`);
        setItem(res.data);
      } catch (err) {
        console.error(err);
        setLoadError("Could not load inventory item.");
      } finally {
        setLoading(false);
      }
    };

    fetchOne();
  }, [id]);

  const statusClass =
    item && String(item.status).toLowerCase() === "in stock"
      ? "status--in"
      : "status--out";

  if (loading) return <div className="InventoryDetailBlock">Loading...</div>;

  if (loadError || !item) {
    return (
      <div className="InventoryDetailBlock">
        <div className="InventoryDetailTop">
          <Button
            icon={<img src={BackIconTag} alt="back" className="backIcon" />}
            variant="icon"
            onClick={() => navigate("/inventory")}
          />
        </div>
        <p>{loadError || "Item not found."}</p>
      </div>
    );
  }

  return (
    <div className="InventoryDetailBlock">
      <div className="InventoryDetailTop">
        <div className="InventoryDetailTopItems">
          <div className="InventoryDetailTopleft">
            <Button
              icon={<img src={BackIconTag} alt="back" className="backIcon" />}
              variant="icon"
              onClick={() => navigate("/inventory")}
            />
            <h1>{item.item_name}</h1>
          </div>

          {isMobile ? (
            <div className="InventoryDetailTopRight">
              <Button
                icon={
                  <img
                    src={detailPageEditIconTag}
                    alt="edit"
                    className="editMobileIcon"
                  />
                }
                variant="DetailEditMobile"
                initialBackgroundColor="#2E66E5"
                initialColor="white"
                onClick={() => navigate(`/inventory/edit/${item.id}`)}
              />
            </div>
          ) : (
            <div className="InventoryDetailTopRight">
              <Button
                icon={
                  <img src={detailPageEditIconTag} alt="edit" className="editIcon" />
                }
                variant="DetailEdit"
                text="Edit"
                initialBackgroundColor="#2E66E5"
                initialColor="white"
                onClick={() => navigate(`/inventory/edit/${item.id}`)}
              />
            </div>
          )}
        </div>
      </div>

      <div className="InventoryDetailMainTable">
        <table className="InventoryDetailLeftTable">
          <tbody>
            <tr>
              <td className="InventoryDetailTableLabel">ITEM DESCRIPTION:</td>
            </tr>
            <tr>
              <td className="InventoryDetailTableValue">{item.description}</td>
            </tr>

            <tr>
              <td className="InventoryDetailTableLabel">CATEGORY:</td>
            </tr>
            <tr>
              <td className="InventoryDetailTableValue">{item.category}</td>
            </tr>
          </tbody>
        </table>

        <div className="InventoryDetailTableBar"></div>

        <table className="InventoryDetailRightTable">
          <tbody>
            <tr>
              <td className="InventoryDetailTableLabel">STATUS:</td>
              <td className="InventoryDetailTableLabel">QUANTITY:</td>
            </tr>
            <tr>
              <td className="InventoryDetailTableValue">
                <span className={statusClass}>{item.status}</span>
              </td>
              <td className="InventoryDetailTableValue">{item.quantity}</td>
            </tr>

            <tr>
              <td className="InventoryDetailTableLabel">WAREHOUSE:</td>
            </tr>
            <tr>
              <td className="InventoryDetailTableValue">{item.warehouse}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default InventoryDetail;