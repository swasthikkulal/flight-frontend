import React from 'react';
import { Nav } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <div className="admin-sidebar shadow-sm">
      <div className="sidebar-header p-4">
         <h4 className="text-white fw-bold m-0"><span className="text-danger">AVIAN</span> ADMIN</h4>
      </div>
      <Nav className="flex-column mt-4 px-3 w-100">
        <Nav.Link 
          as={Link} 
          to="/dashboard" 
          className={`sidebar-link mb-2 rounded ${currentPath === '/dashboard' ? 'active' : ''}`}
        >
          <i className="bi bi-speedometer2 me-2"></i> Dashboard
        </Nav.Link>
        <Nav.Link 
          as={Link} 
          to="/ManageLocations" 
          className={`sidebar-link mb-2 rounded ${currentPath === '/ManageLocations' ? 'active' : ''}`}
        >
          <i className="bi bi-speedometer2 me-2"></i> Manage Locations
        </Nav.Link>
        <Nav.Link 
          as={Link} 
          to="/FlightDetails" 
          className="sidebar-link mt-auto mb-3 rounded text-danger"
        >
          <i className="bi bi-box-arrow-right me-2"></i> Manage Flights
        </Nav.Link>
        <Nav.Link 
          as={Link} 
          to="/adminlogin" 
          className="sidebar-link mt-auto mb-3 rounded text-danger"
        >
          <i className="bi bi-box-arrow-right me-2"></i> Logout
        </Nav.Link>
      </Nav>
    </div>
  );
};

export default Sidebar;
