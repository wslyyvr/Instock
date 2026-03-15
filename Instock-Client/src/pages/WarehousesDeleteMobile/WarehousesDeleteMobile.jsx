import { useNavigate, useLocation } from "react-router-dom";
import Button from '../../components/Button/Button.jsx';
import CloseIconTag from  '../../assets/images/close.svg';
import './WarehousesDeleteMobile.scss';
import axios from "axios";
import { api_url } from "../../assets/variables";

function WarehousesDeleteMobile({ warehousesData, onDelete }) {
  const navigate = useNavigate();
 

const location = useLocation();
const { warehouse } = location.state || {};



  if (!warehouse) {
    return <div> Warehouses item not found</div>;
  }

  const handleCancel = () => {
    navigate('/wareHouses');
  }

  //do delete action
  const handleDelete = async () => {
    try {
      //delete item in DB
      await axios.delete(`${api_url}/warehouses/${warehouse.id}`);
      // navigate("/inventory");
    } catch (err) {
      console.error("Delete failed:", err);
    }
    finally {
      window.location.href = "/warehouses";
    }
  };

  return (
    <div className="WarehousesDeletePage">
      <div className="DeletePageBox">
        <div className="DeletePageHeader">
          <Button
            icon={<img src={CloseIconTag} alt="close" />}
            variant="icon"
            onClick={handleCancel}
          />
        </div>
        <div className="DeletePageInfo">
          <h1>Delete {warehouse.warehouse_name} Warehouse?</h1>
          <p>
            Please confirm that you'd like to delete the {warehouse.warehouse_name} from the warehouse list. You won't be able to undo this action.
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

export default WarehousesDeleteMobile;
