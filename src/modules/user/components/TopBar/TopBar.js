import "./TopBar.css";

const NavBar = () => {
  return (
    <div>
    <nav className="navbar navbar-expand-lg navbar-light ">
      <a className="navbar-brand" href="/">
        <span className="fast">AVIAN </span>{" "}
        <span className="airlines">AIRLINES</span>
      </a>

      <div className="navbar-nav w-100 d-flex justify-content-end">
      <ul className="navbar-nav">
      <li className="nav-item">
        <a className="nav-link navs" href="/">Home</a>
      </li>
      <li className="nav-item">
        <a className="nav-link navs" href="/aboutus">About Us</a>
      </li>
      <li className="nav-item">
        <a className="nav-link navs" href="/searchflights">Flights</a>
      </li>
      <li className="nav-item">
        <a className="nav-link navs" href="/ticket">Ticket</a>
      </li>
      <li className="nav-item">
        <a className="nav-link navs" href="/contactus">Contact Us</a>
      </li>
      <li className="nav-item">
        <a className="nav-link navs" href="/adminlogin">Admin</a>
      </li>
    </ul>
      </div>
     
    </nav>
      <hr/></div>
  );
};

export default NavBar;
