
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import PageHeader from './components/PageHeader/PageHeader.jsx';
import PageFooter from './components/PageFooter/PageFooter.jsx';


import './App.css';

//Warehouses Part
import Warehouses from "./pages/WareHouses/Warehouses.jsx"
import WarehouseDetails from './pages/WarehouseDetails/WarehouseDetails.jsx';
import AddNewWarehouse from './pages/AddNewWarehouse/AddNewWarehouse.jsx';
import WarehousesDeleteMobile from './pages/WarehousesDeleteMobile/WarehousesDeleteMobile.jsx';
import EditWarehousePage from "./pages/EditWarehousePage/EditWarehousePage.jsx";



//Inventory Part

import InventoryList from './components/InventoryList/InventoryList.jsx';
import InventoryDetail from './components/InventoryDetail/InventoryDetail.jsx';
import InventoryDeleteMobile from './pages/InventoryDeleteMobile/InventoryDeleteMobile.jsx';
import AddInventoryItemPage from "./components/AddInventoryItemPage/AddInventoryItemPage";
import EditInventoryPage from "./components/EditInventoryItemPage/EditInventoryPage";



function App() {

  return (
    <>

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<><PageHeader /><Warehouses /><PageFooter /></>} />
          <Route path="/warehouses" element={<><PageHeader /><Warehouses /><PageFooter /></>} />
          <Route path="/warehouses/add" element={<><PageHeader /><AddNewWarehouse /><PageFooter /></>} />
          <Route path="/warehousedetails/:id" element={<><PageHeader /><WarehouseDetails /><PageFooter /></>} />
          <Route path="/warehouses/edit/:id" element={<><PageHeader /><EditWarehousePage /><PageFooter /></>} />
          <Route path="/warehouses/delete/:id" element={<WarehousesDeleteMobile />} />

          <Route path="/inventory" element={<><PageHeader /><InventoryList /><PageFooter /></>} />
          <Route path="/inventory/add" element={<><PageHeader /><AddInventoryItemPage /><PageFooter /></>} />
          <Route path="/inventory/:id" element={<><PageHeader /><InventoryDetail /><PageFooter /></>} />
          <Route path="/inventory/edit/:id" element={<><PageHeader /><EditInventoryPage /><PageFooter /></>} />
          <Route path="/inventory/delete/:id" element={<InventoryDeleteMobile />} />
        </Routes>
      </BrowserRouter>


    </>
  )
}

export default App;
