// import { Container, Row, Col } from "react-bootstrap";
// import Sidebar from "../components/Sidebar";
// import AddFlightBtn from "./components/AddFlightBtn";
// import FlightDetails from "./components/FlightDetails";
// import ManageLocations from "./components/ManageLocations";
// import { useLocation } from "react-router-dom";

// const Dashboard = () => {
//   const { state } = useLocation();
//   const { adminId } = state || { adminId: 'Admin' }; // Handle cases where state might be null
  
//   return (
//     <div style={{ display: 'flex' }}>
//       <Sidebar />
//       <div style={{ marginLeft: '250px', padding: '20px', width: '100%', backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
//         <Container fluid>
//           <Row className="mb-4">
//             <Col>
//               <h3 className="text-secondary border-bottom pb-2">Welcome to {adminId} Dashboard!</h3>
//             </Col>
//           </Row>
//           {/* <Row className="mb-4">
//             <Col>
//               <AddFlightBtn />
//             </Col>
//           </Row> */}
//           {/* <Row className="mb-4">
//             <Col>
//               <ManageLocations />
//             </Col>
//           </Row> */}
//           {/* <Row>
//             <Col>
//               <div className="bg-white p-4 rounded shadow-sm">
//                 <FlightDetails />
//               </div>
//             </Col>
//           </Row> */}
//         </Container>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;
import { useState, useEffect } from "react";
import { Container, Row, Col, Card, Alert } from "react-bootstrap";

// import AddFlightBtn from "./AddFlightBtn"; // Your existing form
import "./Dashboard.css";
import Sidebar from "../components/Sidebar";

function Dashboard() {
  // Stats state
  const [stats, setStats] = useState({
    totalFlights: 0,
    totalPassengers: 0,
    totalAirports: 0,
    totalRoutes: 0,
    totalBookingsToday: 0,
    revenueToday: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch dashboard stats
  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      
      // Fetch flights count
      const flightsRes = await fetch("http://localhost:6500/getallflights");
      const flights = await flightsRes.json();
      
      // Fetch passengers count
      const passengersRes = await fetch("http://localhost:6500/getallpassengers");
      const passengers = await passengersRes.json();
      
      // Calculate airports and routes (from your existing locations)
      const locationsRes = await fetch("http://localhost:6500/getalllocations");
      const locations = await locationsRes.json();

      // Calculate stats
      const uniqueAirports = [...new Set([
        ...locations.map(loc => loc.source),
        ...locations.map(loc => loc.destination)
      ].filter(Boolean))];

      setStats({
        totalFlights: flights.length,
        totalPassengers: passengers.length,
        totalAirports: uniqueAirports.length,
        totalRoutes: locations.length,
        totalBookingsToday: passengers.filter(p => {
          const today = new Date().toISOString().slice(0, 10);
          return p.createdAt && p.createdAt.slice(0, 10) === today;
        }).length,
        revenueToday: 0 // You can calculate from bookings
      });

    } catch (err) {
      setError("Failed to load dashboard stats");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-wrapper">
      <Sidebar />
      
      <div className="dashboard-content">
        {/* Header */}
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-title">
              <i className="fas fa-tachometer-alt me-3"></i>
              Admin Dashboard
            </h1>
            <p className="dashboard-subtitle">Welcome back! Here's what's happening with Avian Airlines</p>
          </div>
          <div className="header-stats">
            <div className="quick-stat">
              <i className="fas fa-plane"></i>
              <span>{stats.totalFlights}</span>
            </div>
            <div className="quick-stat">
              <i className="fas fa-users"></i>
              <span>{stats.totalPassengers}</span>
            </div>
          </div>
        </div>

        {/* Stats Alert */}
        {error && (
          <Alert variant="warning" className="dashboard-alert" dismissible onClose={() => setError("")}>
            <i className="fas fa-exclamation-triangle me-2"></i>
            {error}
          </Alert>
        )}

        {/* Stats Cards */}
        <div className="stats-grid">
          <Card className="stat-card flights-card">
            <Card.Body>
              <div className="stat-icon">
                <i className="fas fa-plane-departure"></i>
              </div>
              <div className="stat-content">
                <div className="stat-number" data-target={stats.totalFlights}>
                  {loading ? "..." : stats.totalFlights}
                </div>
                <div className="stat-label">Total Flights</div>
                <div className="stat-change positive">+12% from last month</div>
              </div>
            </Card.Body>
          </Card>

          <Card className="stat-card passengers-card">
            <Card.Body>
              <div className="stat-icon">
                <i className="fas fa-users"></i>
              </div>
              <div className="stat-content">
                <div className="stat-number" data-target={stats.totalPassengers}>
                  {loading ? "..." : stats.totalPassengers}
                </div>
                <div className="stat-label">Total Passengers</div>
                <div className="stat-change positive">+8% today</div>
              </div>
            </Card.Body>
          </Card>

          <Card className="stat-card airports-card">
            <Card.Body>
              <div className="stat-icon">
                <i className="fas fa-globe-americas"></i>
              </div>
              <div className="stat-content">
                <div className="stat-number" data-target={stats.totalAirports}>
                  {loading ? "..." : stats.totalAirports}
                </div>
                <div className="stat-label">Airports</div>
                <div className="stat-change neutral">15 cities</div>
              </div>
            </Card.Body>
          </Card>

          <Card className="stat-card routes-card">
            <Card.Body>
              <div className="stat-icon">
                <i className="fas fa-route"></i>
              </div>
              <div className="stat-content">
                <div className="stat-number" data-target={stats.totalRoutes}>
                  {loading ? "..." : stats.totalRoutes}
                </div>
                <div className="stat-label">Routes</div>
                <div className="stat-change positive">+5 new</div>
              </div>
            </Card.Body>
          </Card>

          <Card className="stat-card bookings-card">
            <Card.Body>
              <div className="stat-icon">
                <i className="fas fa-calendar-check"></i>
              </div>
              <div className="stat-content">
                <div className="stat-number" data-target={stats.totalBookingsToday}>
                  {loading ? "..." : stats.totalBookingsToday}
                </div>
                <div className="stat-label">Today's Bookings</div>
                <div className="stat-change positive">Live count</div>
              </div>
            </Card.Body>
          </Card>

          <Card className="stat-card revenue-card">
            <Card.Body>
              <div className="stat-icon">
                <i className="fas fa-rupee-sign"></i>
              </div>
              <div className="stat-content">
                <div className="stat-number" data-target={stats.revenueToday}>
                  ₹{loading ? "..." : stats.revenueToday.toLocaleString()}
                </div>
                <div className="stat-label">Today's Revenue</div>
                <div className="stat-change positive">+15% growth</div>
              </div>
            </Card.Body>
          </Card>
        </div>

        {/* Main Content */}
        {/* <div className="dashboard-main">
          <AddFlightBtn />
        </div> */}
      </div>
    </div>
  );
}

export default Dashboard;

