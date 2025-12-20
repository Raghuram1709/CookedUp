import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCaretDown } from "@fortawesome/free-solid-svg-icons";


const Dropdown = ({ label, items, type, closeMenu }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSelect = (item) => {
    setOpen(false);
    if (closeMenu) closeMenu();
    navigate(`/${type}/${encodeURIComponent(item)}`);
  };

  

  return (
    <div ref={ref} className="dropdown">
      <div className="drop" style={{
      }}>
        <button className='Butn' onClick={() => setOpen(!open)}>
          {label}
        </button>
            <FontAwesomeIcon 
            className="arrow-drop-down" 
            icon={faCaretDown} 
            style={
              { 
                fontSize:'1.5rem',
                color:"#f0e6ff",
                paddingRight:'9px',
                paddingLeft:'9px',
                transform: open ? 'rotate(0deg)' : "rotate(-180deg)",
                transition: "transform 0.4s ease"
              }
              } 
            />
      </div>
        
      {open && (
        <ul className='dropdown-list' role="listbox">
          {Array.isArray(items) && items.length > 0 ? (
            items.map((item) => (
              <li
                className="cat-cus-items"
                role="option"
                key={item}
                onClick={() => handleSelect(item)}
              >
                {item}
              </li>
            ))
          ) : (
            <li>No {label.toLowerCase()} available</li>
          )}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;
