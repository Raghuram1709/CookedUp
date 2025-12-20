import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/navbar.css';
import Hamburger from 'hamburger-react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGear } from "@fortawesome/free-solid-svg-icons";


import SearchBar from '../components/SearchBar';
import Dropdown from './Dropdowns';

const NavBar = ({ categories, cuisines }) => {
  const [isOpen, setOpen] = useState(false);
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isTablet = width <= 1203 && width > 767;
  const isMobile = width <= 767;

  return (
    <nav className="navbar">
      {/* Desktop Layout */}
      {width > 1024 && (
        <div className="navbar-desktop">
          <div className="logo">
            <Link to="/">
              <img src="/logo.png" alt="CookedUp" />
            </Link>
          </div>
          <div className="search">
            <SearchBar />
          </div>
          <div className="menu-items">
            <Dropdown label="categories" items={categories} type="category" />
            <Dropdown label="cuisines" items={cuisines} type="cuisine" />
            <Link to="/random"><button className="Butn">Random</button></Link>
            <div className="gear" style={{paddingBottom:'10px'}}>
              <FontAwesomeIcon icon={faGear}  size="2x" />
            </div>
          </div>
        </div>
      )}

      {/* Tablet Layout */}
      {isTablet && (
        <div className="navbar-tablet">
          <div className="logo">
            <Link to="/">
              <img src="/logo.png" alt="CookedUp" />
            </Link>
          </div>
          <div className="search">
            <SearchBar />
          </div>
          <div className="hamburger">
            {!isOpen && <Hamburger toggled={isOpen} toggle={setOpen} size={40} color='rgba(255, 255, 255, 1)' />}
          </div>
        </div>
      )}

      {/* Mobile Layout */}
      {isMobile && (
        <div className="navbar-mobile">
          <div className="logo-center">
            <Link to="/">
              <img src="/logo.png" alt="CookedUp" />
            </Link>
          </div>
          <div className="mobile-bottom">
            <div className="search">
              <SearchBar />
            </div>
            <div className="hamburger">
              {!isOpen && <Hamburger toggled={isOpen} toggle={setOpen} size={40} color='#e6daf2' />}
            </div>
          </div>
        </div>
      )}

      {/* Slide-out Mobile/Tablet Menu */}
      {(isMobile || isTablet) && (
        <>
          <div className={`menu-overlay ${isOpen ? 'visible' : ''}`} onClick={() => setOpen(false)}></div>
          <div className={`mobile-menu ${isOpen ? 'open' : 'closed'}`}>
            <div className="slide-menu-header">
              <Hamburger toggled={isOpen} 
              toggle={setOpen}
              color="#f0e6ff"
              direction="down"
              rounded
              duration={1}
              
              />
            </div>
            <div className="items">
              <Dropdown label="categories" items={categories} type="category" closeMenu={() => setOpen(false)} />
              <Dropdown label="cuisines" items={cuisines} type="cuisine" closeMenu={() => setOpen(false)} />
              <Link to="/random" onClick={() => setOpen(false)}>
                <button className="Butn full-width">Random</button>
              </Link>
              <Link>
                
              </Link>
            </div>
          </div>
        </>
      )}
    </nav>
  );
};

export default NavBar;
