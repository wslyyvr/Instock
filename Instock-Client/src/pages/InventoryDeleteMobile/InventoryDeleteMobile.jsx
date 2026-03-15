import { useNavigate, useLocation } from "react-router-dom";
import Button from '../../components/Button/Button.jsx';
import CloseIconTag from  '../../assets/images/close.svg';
import './InventoryDeleteMobile.scss';
import axios from "axios";
import { api_url } from "../../assets/variables";

function InventoryDeleteMobile({ onDelete }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { item } = location.state || {}; 

  if (!item) return <div>Inventory item not found</div>;

  const handleCancel = () => navigate('/inventory');

  //do delete action
  const handleDelete = async () => {
    try {
      //delete item in DB
      await axios.delete(`${api_url}/inventories/${item.id}`);
      // navigate("/inventory");
    } catch (err) {
      console.error("Delete failed:", err);
    }
    finally {
      window.location.href = "/inventory";
    }
  };

  


  return (
    <div className="InventoryDeletePage">
      <div className="DeletePageBox">
        <div className="DeletePageHeader">
          <Button
            icon={<img src={CloseIconTag} alt="close" />}
            variant="icon"
            onClick={handleCancel}
          />
        </div>
        <div className="DeletePageInfo">
          <h1>Delete {item.item_name} inventory item?</h1>
          <p>
            Please confirm that you'd like to delete {item.item_name}  from the inventory list. You won't be able to undo this action.
          </p>
        </div>
        <div className="DeletePageFooter">
          <Button
            text="Cancel"
            variant="DeletePopup"
            initialColor="#BDC5D5"
            initialBackgroundColor="#FFFFFF"
            onClick={handleCancel}
          />
          <Button
            text="Delete"
            variant="DeletePopup"
            initialColor="#FFFFFF"
            initialBackgroundColor="#C94515"
            onClick={handleDelete}
          />
        </div>
      </div>
    </div>
  );
}

export default InventoryDeleteMobile;