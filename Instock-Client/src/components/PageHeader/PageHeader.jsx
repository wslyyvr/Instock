import './PageHeader.scss';
import logo from '../../assets/logo/InStock-Logo.svg';
import Button from '../Button/Button.jsx'
//import { useNavigate } from "react-router-dom";
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

function PageHeader() {
  const navigate = useNavigate();
  const location = useLocation();

 const pathname = location.pathname.toLowerCase();

const isWarehouseActive =
  pathname === "/" ||
  pathname === "/warehouses" ||
  pathname.startsWith("/warehouses/") ||
  pathname.startsWith("/warehousedetails/");

  // work for determine screen size
const isInventoryActive = pathname.startsWith("/inventory");

   function useIsMobile(min = 375, max = 768) {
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
    const isMobile = useIsMobile();



  return (
    <header className="header"> 
      <div className="NavBar">
        <img src={logo} alt="theLogo" className="logo" />
        <div className='pageHeaderButtonPart'>
           {isMobile ?
            (
              <>
                  <Button
                  text="Warehouses"
                  variant="MobilePageHeader"
                  initialColor="#FFFFFF"
                  initialBackgroundColor="#232940"
                  active={isWarehouseActive} 
                  onClick={() => navigate('/warehouses')}
                />
                <Button
                  text="Inventory"
                  variant="MobilePageHeader"
                  initialColor="#FFFFFF"
                  initialBackgroundColor="#232940"
                  active={isInventoryActive} 
                  onClick={() => navigate('/Inventory')}
                />
              </>
            ):(
              <>
                <Button
                  text="Warehouses"
                  variant="PageHeader"
                  initialColor="#FFFFFF"
                  initialBackgroundColor="#232940"
                  active={isWarehouseActive} 
                  onClick={() => navigate('/')}
                />
                <Button
                  text="Inventory"
                  variant="PageHeader"
                  initialColor="#FFFFFF"
                  initialBackgroundColor="#232940"
                  active={isInventoryActive} 
                  onClick={() => navigate('/Inventory')}
                />
              </>
            )
          }
        </div>
      </div>
    </header>
  );
}

export default PageHeader;