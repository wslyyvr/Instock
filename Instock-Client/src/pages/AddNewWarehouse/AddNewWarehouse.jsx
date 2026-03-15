import { useParams, useNavigate } from "react-router-dom"
import { useState, useEffect } from "react";
import WarehouseForm from "../../components/WarehouseForm/WarehouseForm.jsx"
import axios from "axios";
import { api_url } from "../../assets/variables";
import "./AddNewWarehouse.scss"



export default function AddNewWarehouse() {
    const navigate = useNavigate()

    const [form, setForm] = useState({
        warehouse_name: "",
        address: "",
        city: "",
        country: "",
        contact_name: "",
        contact_position: "",
        contact_phone: "",
        contact_email: ""

    });

    const onChange = (e) => {
        const { name, value } = e.target;
        // console.log(name, value)
        setForm((prevFormData) => ({
            ...prevFormData,
            [name]: value,
        }));

    };

    const onSubmit = async (e) => {
        e.preventDefault();
        // console.log(form)
        try {


            const payload = {
                warehouse_name: form.warehouse_name,
                address: form.address,
                city: form.city,
                country: form.country,
                contact_name: form.contact_name,
                contact_phone: form.contact_phone,
                contact_email: form.contact_email,
                contact_position: form.contact_position
            };

            const res = await axios.post(`${api_url}/warehouses`, payload)


            navigate("/");
        } catch (err) {
            console.error(err);
            alert("Failed to save changes. Check console for details.");
        }
    };
    return (

        <div className="addWarehouseShell">
            <div className="add-warehouse-page">
                <div className="card">
                    <div className="cardHeader">
                        <button type="button" className="iconButton" onClick={() =>navigate("/")} aria-label="Back">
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
                        <h1 className="title">Add New Warehouse</h1>
                    </div>

                    <WarehouseForm form={form} onChange={onChange} onSubmit={onSubmit} />

                    
                </div>
            </div>
        </div >

    )
}