import "./InventoryDeletePopup.scss";
import Button from '../Button/Button.jsx';
import CloseIconTag from  '../../assets/images/close.svg';


// function DeletePopup({ warehouse, onConfirm, onCancel }) {
function InventoryListDeletePopup({ inventory, onCancel, onConfirm }) {





  if (!inventory) {
      return null;
    }




  else{
      return (
        <div className="popupPart">
          <div className="popupBox">
            <div className="popUpHeader">
              <Button
                        icon={<img src={ CloseIconTag} alt="close" className='closeIcon'/>}
                        variant="icon"
                        onClick={onCancel}
                      />
            </div>
            <div className="popupInfo">
              <h1>Delete {inventory.item_name} inventory?</h1>
              <p>Please confirm that you'd like to delete the {inventory.item_name} from the list of inventory. 
                You won't be able to undo this action.
              </p>
            </div>
            <div className='popupFooter'>
              <div className='popupButtonPart'>
                <Button
                  text="Cancel"
                  variant="DeletePopup"
                  initialColor="#BDC5D5"
                  initialBackgroundColor="#FFFFFF"
                  onClick={onCancel}
                  
                />
                <Button
                  text="Delete"
                  variant="DeletePopup"
                  initialColor="#FFFFFF"
                  initialBackgroundColor="#C94515"
                  onClick={ onConfirm}
                  
                />
              </div>
            </div>
          </div>
        </div>
    );
  }

}

export default InventoryListDeletePopup;