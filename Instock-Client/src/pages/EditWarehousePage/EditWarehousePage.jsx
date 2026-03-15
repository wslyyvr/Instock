import { useParams, useNavigate } from "react-router-dom"
import { useState, useEffect } from "react";
import backArrow from "../../assets/images/arrow_back.svg";
import WarehouseForm from "../../components/WarehouseForm/WarehouseForm.jsx"
import axios from "axios";
import { api_url } from "../../assets/variables"
import "../EditWarehousePage/EditWarehousePage.scss"


export default function EditWarehousePage() {

    const [warehouse, setWarehouse] = useState({
        warehouse_name: "",
        address: "",
        city: "",
        country: "",
        contact_name: "",
        contact_position: "",
        contact_phone: "",
        contact_email: ""
    });
    const [isMobile, setIsMobile] = useState("")

    const [error, setError] = useState("");

    const { id } = useParams();
    const navigate = useNavigate();


    async function fetchWarehouse() {
        try {
            setError('');
            const res = await axios.get(`${api_url}/warehouses/${id}`);

            if (String(res.data.id) !== String(id)) {
                setError("Fetched warehouse does not match URL id.")
                return;
            };
            setWarehouse(res.data);
            

            setForm({
                warehouseName: warehouse?.warehouse_name ?? "",
                streetAddress: warehouse?.address ?? "",
                city: warehouse?.city ?? "",
                country: warehouse?.country ?? "",
                contactName: warehouse?.contact_name ?? "",
                contactEmail: warehouse?.contact_email ?? "",
                contactPosition: warehouse?.contact_position ?? "",
                contactPhone: warehouse?.contact_phone ?? "",
            });
        }
        catch (err) {
            if (err.response?.status === 404) setError("Warehouse not found.");
            else setError("Failed to load warehouse.");
        }
    }

    useEffect(() => {
        const handleResize = () =>
            setIsMobile(window.innerWidth >= 375 && window.innerWidth <= 767);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        fetchWarehouse()
    }, [])

    const onChange = (e) => {
        const { name, value } = e.target;
        setWarehouse((prevFormData) => ({
            ...prevFormData,
            [name]: value,
        }));

    };

    const onSubmit = async (e) => {
        e.preventDefault();

        try {

            const payload = {
                warehouse_name: warehouse.warehouse_name,
                address: warehouse.address,
                city: warehouse.city,
                country: warehouse.country,
                contact_name: warehouse.contact_name,
                contact_phone: warehouse.contact_phone,
                contact_email: warehouse.contact_email,
                contact_position: warehouse.contact_position
            };


            const res = await axios.patch(`${api_url}/warehouses/edit/${id}`, payload)




        } catch (err) {
            console.error(err);
            alert("Failed to save changes. Check console for details.");
        }
    };

    const handleBackClick = () => {
        navigate(-1);
    };

    return (
        <>{
            isMobile ? (
                <div className="mobile-only" >
                    <section className="warehouse-edit__header">
                        <div className="warehouse-edit__header-left">
                            <div
                                className="warehouse-edit__header-left-back"
                                onClick={handleBackClick}
                            >
                                <img src={backArrow} alt="Back" />
                            </div>
                            <h1 className="warehouse-edit__header-left-title">
                                {warehouse.warehouse_name}
                            </h1>
                        </div>
                        
                    </section>
                    <WarehouseForm
                        warehouse={warehouse}
                        onSubmit={onSubmit}
                        onChange={onChange}
                        error={error}

                    />
                </div>
            ) : (

                <div className='warehouse-edit-page' >
                    <div className="warehouse-edit">
                        <section className="warehouse-edit__header">
                            <div className="warehouse-edit__header-left">
                                <div
                                    className="warehouse-edit__header-left-back"
                                    onClick={handleBackClick}
                                >
                                    <img src={backArrow} alt="Back" />
                                </div>
                                <h1 className="warehouse-edit__header-left-title">
                                    Edit the {warehouse.warehouse_name} warehouse
                                </h1>
                            </div>
                           
                        </section>
                        <WarehouseForm
                            warehouse={warehouse}
                            onSubmit={onSubmit}
                            onChange={onChange}
                            error={error}

                        />
                    </div>
                </div>

            )
        }
        </>
    )
}