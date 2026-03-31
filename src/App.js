
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminLogin from './modules/admin/AdminLogin/AdminLogin';
import Dashboard from './modules/admin/Dashboard/Dashboard';
import Home from './modules/user/Home/Home';
import SearchFlights from './modules/user/SearchFlights/SearchFlights';
import Passenger from './modules/user/Passenger/Passenger';
import Ticket from './modules/user/Ticket/Ticket';
import AboutUs from './modules/user/Home/AboutUs';
import ContactUs from './modules/user/Home/ContactUs';

import AddFlightBtn from './modules/admin/Dashboard/components/AddFlightBtn';
import ManageLocations from './modules/admin/Dashboard/components/ManageLocations';
import ShowPassengers from './modules/admin/Dashboard/components/ShowPassengers';
import FlightDetails from './modules/admin/Dashboard/components/FlightDetails';

function App() {
  return (
    <div className="app">
      <BrowserRouter>
        <Routes>
          <Route path="/" exact element={<Home/>} />
          <Route path="/aboutus" exact element={<AboutUs/>} />
          <Route path="/contactus" exact element={<ContactUs/>} />
          <Route path="/searchflights" exact element={<SearchFlights/>} />
          <Route path="/booking" exact element={<Passenger/>} />
          <Route path="/adminlogin" exact element={<AdminLogin/>} />
          <Route path="/dashboard" exact element={<Dashboard/>} />
          <Route path="/ticket" exact element={<Ticket/>} />
          <Route path="/AddFlightBtn" exact element={<AddFlightBtn/>} />
          <Route path='/ManageLocations' element={<ManageLocations/>}/>
          <Route path='/ShowPassengers' element={<ShowPassengers/>}/>
          <Route path='/FlightDetails' element={<FlightDetails/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
