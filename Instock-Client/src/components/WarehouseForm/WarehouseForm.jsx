import { useNavigate } from "react-router-dom";
import "./WarehouseForm.scss";

export default function WarehouseForm({ warehouse, onSubmit, onChange, form, error }) {
  const navigate = useNavigate()
  const source = warehouse ? warehouse : form
  return (

    warehouse && !warehouse.id ?
      (<div>{error}</div>)
      : (

        <form className="warehouse-form" onSubmit={onSubmit}>
          <div className="formBody">
            <section className="col">
              <h2 className="sectionTitle">Warehouse Details</h2>
              <label className="label">
                Name
                <input
                className="input"
                  id="warehouse_name"
                  name="warehouse_name"
                  value={source.warehouse_name}
                  onChange={onChange}
                  placeholder="Warehouse name"
                />
              </label>




              <label className="label">Address
                <input
                className="input"
                  id="address"
                  name="address"
                  value={source.address}
                  onChange={onChange}
                  placeholder="address"

                />
              </label>




              <label className="label">City
                <input
                className="input"
                  id="city"
                  name="city"
                  value={source.city}
                  onChange={onChange}
                  placeholder="city"
                />
              </label>




              <label className="label">Country
                <input
                className="input"
                  id="country"
                  name="country"
                  value={source.country}
                  onChange={onChange}
                  placeholder="Country"

                />
              </label>
            </section>

            <div className="divider" />
            <section className="col">
              <h2 className="sectionTitle">Contact Details</h2>
              <label className="label">Contact Name</label>
              <input
              className="input"
                id="contact_name"
                name="contact_name"
                value={source.contact_name}
                onChange={onChange}
                placeholder="Contact Name"
              />



              <label className="label">Position
                <input
                className="input"
                  id="contact_position"
                  name="contact_position"
                  value={source.contact_position}
                  onChange={onChange}
                  placeholder="Contact Position"
                />
              </label>




              <label className="label">Phone
                <input
                className="input"
                  id="contact_phone"
                  name="contact_phone"
                  value={source.contact_phone}
                  onChange={onChange}
                  placeholder="Contact Phone"
                />
              </label>




              <label className="label">Email
                <input
                className="input"
                  id="contact_email"
                  name="contact_email"
                  value={source.contact_email}
                  onChange={onChange}
                  placeholder="Contact Email"
                />
              </label>



              <div className="form-actions">
                <button
                  type="button"
                  className="btn btn__secondary"
                  onClick={() => navigate(-1)}
                >
                  Cancel
                </button>
                <button  type="submit" className="btn btn__primary">
                  {warehouse ? "Save Changes" : "+ Add Warehouse"}
                </button>
              </div>
            </section>
          </div >


        </form >


      )

  )

}