// import { Modal, Button } from "react-bootstrap";
// import { useState, useEffect } from "react";

// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";
// import TimePicker from "react-time-picker";

// function AddFlightBtn() {
//   const [show, setShow] = useState(false);
//   const handleClose = () => setShow(false);
//   const handleShow = () => setShow(true);

//   const [availableLocations, setAvailableLocations] = useState([]);
//   const [uniqueSources, setUniqueSources] = useState([]);
//   const [uniqueDestinations, setUniqueDestinations] = useState([]);

//   useEffect(() => {
//     fetch("http://localhost:6500/getalllocations")
//       .then((res) => res.json())
//       .then((data) => {
//         setAvailableLocations(data);
//         const sources = [...new Set(data.map(loc => loc.source).filter(Boolean))];
//         const dests = [...new Set(data.map(loc => loc.destination).filter(Boolean))];
//         setUniqueSources(sources);
//         setUniqueDestinations(dests);
//       })
//       .catch((err) => console.error(err));
//   }, []);

//   const [flightNo, setFlightNo] = useState("");
//   const [sourceLocation, setSourceLocation] = useState("");
//   const [destLocation, setDestLocation] = useState("");
//   const [startDate, setStartDate] = useState(new Date());
//   const [startTime, setStartTime] = useState("10:00");
//   const [totalTime, setTotalTime] = useState();
//   const [seats, setSeats] = useState();

//   const handleAddFlight = (e) => {
//     e.preventDefault();

//     if (!flightNo || !sourceLocation || !destLocation) {
//       alert("Empty fields are not allowed");
//       return;
//     }

//     if (flightNo.length !== 4) {
//       alert("flight number should be of 4 digits");
//       return;
//     }

//     if (sourceLocation === destLocation) {
//       alert("source and destination can't be same");
//       return;
//     }

//     const latestDate = new Date();
//     if (latestDate > startDate) {
//       alert("Please select a valid date.");
//       return;
//     }

//     fetch("http://localhost:6500/addflight", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         flightNo,
//         sourceLocation,
//         destLocation,
//         startDate,
//         startTime,
//         totalTime,
//         seats,
//       }),
//     });
//   };
//   return (
//     <>
//       <Button variant="primary" onClick={handleShow}>
//         Add flight
//       </Button>

//       <Modal show={show} onHide={handleClose}>
//         <Modal.Header closeButton>
//           <Modal.Title>Flight Details</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           <form onSubmit={handleAddFlight}>
//             <input
//               value={flightNo}
//               onChange={(e) => setFlightNo(e.target.value)}
//               type="number"
//               placeholder="Flight Number"
//               class="form-control"
//               min="1"
//             />
//             <br />
//             <select
//               value={sourceLocation}
//               onChange={(e) => setSourceLocation(e.target.value)}
//               className="form-select"
//             >
//               <option value="">Select source location</option>
//               {uniqueSources.map((src, idx) => (
//                 <option key={idx} value={src}>
//                   {src}
//                 </option>
//               ))}
//             </select>
//             <br />
//             <select
//               value={destLocation}
//               onChange={(e) => setDestLocation(e.target.value)}
//               className="form-select"
//             >
//               <option value="">Select destination location</option>
//               {uniqueDestinations.map((dest, idx) => (
//                 <option key={idx} value={dest}>
//                   {dest}
//                 </option>
//               ))}
//             </select>
//             <br />
//             <DatePicker
//               selected={startDate}
//               onChange={(date) => setStartDate(date)}
//               className="form-control"
//             />
//             <TimePicker
//               onChange={setStartTime}
//               value={startTime}
//               className="form-control mt-3"
//             />

//             <input
//               value={seats}
//               onChange={(e) => setSeats(e.target.value)}
//               type="number"
//               placeholder="Total seats"
//               class="form-control mt-3"
//               min="1"
//             />
//             <input
//               value={totalTime}
//               onChange={(e) => setTotalTime(e.target.value)}
//               type="number"
//               placeholder="Total trip time"
//               class="form-control mt-3"
//               min="1"
//             />
//             <input
//               type="submit"
//               value="Add"
//               className="btn btn-primary w-100 mt-4"
//             />
//           </form>
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={handleClose}>
//             Close
//           </Button>
//         </Modal.Footer>
//       </Modal>
//     </>
//   );
// }

// export default AddFlightBtn;

import { Modal, Button, Alert, Form } from "react-bootstrap";
import { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import TimePicker from "react-time-picker";
import "./AddFlightForm.css";
import Sidebar from "../../components/Sidebar";

function AddFlightBtn() {
  const [availableLocations, setAvailableLocations] = useState([]);
  const [uniqueSources, setUniqueSources] = useState([]);
  const [uniqueDestinations, setUniqueDestinations] = useState([]);

  // Form state
  const [flightNo, setFlightNo] = useState("");
  const [sourceLocation, setSourceLocation] = useState("");
  const [destLocation, setDestLocation] = useState("");
  const [startDate, setStartDate] = useState(new Date());
  const [startTime, setStartTime] = useState("10:00");
  const [totalTime, setTotalTime] = useState("");
  const [seats, setSeats] = useState("");
  
  // UI state
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchLocations = async () => {
    try {
      const res = await fetch("http://localhost:6500/getalllocations");
      const data = await res.json();
      setAvailableLocations(data);
      const sources = [...new Set(data.map(loc => loc.source).filter(Boolean))];
      const dests = [...new Set(data.map(loc => loc.destination).filter(Boolean))];
      setUniqueSources(sources);
      setUniqueDestinations(dests);
    } catch (err) {
      console.error("Error fetching locations:", err);
    }
  };

  const validateForm = () => {
    if (!flightNo || !sourceLocation || !destLocation || !seats || !totalTime) {
      setError("All fields are required");
      return false;
    }
    if (flightNo.toString().length !== 4) {
      setError("Flight number must be exactly 4 digits");
      return false;
    }
    if (sourceLocation === destLocation) {
      setError("Source and destination cannot be the same");
      return false;
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (startDate < today) {
      setError("Flight date cannot be in the past");
      return false;
    }
    if (parseInt(seats) < 1 || parseInt(totalTime) < 1) {
      setError("Seats and total time must be greater than 0");
      return false;
    }
    return true;
  };

  const handleAddFlight = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:6500/addflight", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          flightNo: parseInt(flightNo),
          sourceLocation,
          destLocation,
          startDate: startDate.toISOString(),
          startTime,
          totalTime: parseInt(totalTime),
          seats: parseInt(seats),
        }),
      });

      const data = await response.json();
      
      if (response.ok) {
        setSuccess(true);
        // Reset form
        setTimeout(() => {
          setFlightNo("");
          setSourceLocation("");
          setDestLocation("");
          setStartDate(new Date());
          setStartTime("10:00");
          setSeats("");
          setTotalTime("");
          setSuccess(false);
        }, 2000);
      } else {
        setError(data.message || "Failed to add flight");
      }
    } catch (err) {
      setError("Server error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="add-flight-container">
      <Sidebar/>
      {/* Header */}
      <div className="form-header">
        <div className="form-icon">
          <i className="fas fa-plus-circle"></i>
        </div>
        <div>
          <h2 className="form-title">Add New Flight</h2>
          <p className="form-subtitle">Schedule a new flight in your network</p>
        </div>
      </div>

      {/* Alerts */}
      {error && (
        <Alert variant="danger" className="form-alert" onClose={() => setError("")} dismissible>
          <i className="fas fa-exclamation-triangle me-2"></i>
          {error}
        </Alert>
      )}
      {success && (
        <Alert variant="success" className="form-alert" onClose={() => setSuccess(false)} dismissible>
          <i className="fas fa-check-circle me-2"></i>
          Flight added successfully!
        </Alert>
      )}

      {/* Form */}
      <Form onSubmit={handleAddFlight} className="flight-form">
        <div className="form-row">
          <Form.Group className="form-group">
            <Form.Label>
              <i className="fas fa-plane me-2"></i>Flight Number
            </Form.Label>
            <Form.Control
              type="number"
              value={flightNo}
              onChange={(e) => setFlightNo(e.target.value)}
              placeholder="e.g. 1234"
              min="0"
              max="9999"
              disabled={isLoading}
              className="form-input"
            />
            <div className="input-helper">4 digits only</div>
          </Form.Group>

          <Form.Group className="form-group">
            <Form.Label>
              <i className="fas fa-map-marker-alt me-2 text-success"></i>Source
            </Form.Label>
            <Form.Select
              value={sourceLocation}
              onChange={(e) => setSourceLocation(e.target.value)}
              disabled={isLoading}
              className="form-input"
            >
              <option value="">Select source airport</option>
              {uniqueSources.map((src, idx) => (
                <option key={idx} value={src}>{src}</option>
              ))}
            </Form.Select>
          </Form.Group>
        </div>

        <div className="form-row">
          <Form.Group className="form-group">
            <Form.Label>
              <i className="fas fa-map-marker-alt me-2 text-danger"></i>Destination
            </Form.Label>
            <Form.Select
              value={destLocation}
              onChange={(e) => setDestLocation(e.target.value)}
              disabled={isLoading}
              className="form-input"
            >
              <option value="">Select destination airport</option>
              {uniqueDestinations.map((dest, idx) => (
                <option key={idx} value={dest}>{dest}</option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="form-group">
            <Form.Label>
              <i className="fas fa-calendar-alt me-2"></i>Date
            </Form.Label>
            <div className="date-time-wrapper">
              <DatePicker
                selected={startDate}
                onChange={(date) => setStartDate(date)}
                className="form-input date-picker"
                dateFormat="dd/MM/yyyy"
                minDate={new Date()}
                disabled={isLoading}
              />
            </div>
          </Form.Group>
        </div>

        <div className="form-row">
          <Form.Group className="form-group">
            <Form.Label>
              <i className="fas fa-clock me-2"></i>Departure Time
            </Form.Label>
            <TimePicker
              onChange={setStartTime}
              value={startTime}
              disableClock={true}
              className="form-input time-picker"
              disabled={isLoading}
            />
          </Form.Group>

          <Form.Group className="form-group">
            <Form.Label>
              <i className="fas fa-hourglass-half me-2"></i>Duration (hours)
            </Form.Label>
            <Form.Control
              type="number"
              value={totalTime}
              onChange={(e) => setTotalTime(e.target.value)}
              placeholder="e.g. 3"
              min="1"
              max="24"
              disabled={isLoading}
              className="form-input"
            />
          </Form.Group>

          <Form.Group className="form-group">
            <Form.Label>
              <i className="fas fa-chair me-2"></i>Total Seats
            </Form.Label>
            <Form.Control
              type="number"
              value={seats}
              onChange={(e) => setSeats(e.target.value)}
              placeholder="e.g. 180"
              min="1"
              max="500"
              disabled={isLoading}
              className="form-input"
            />
          </Form.Group>
        </div>

        <Button
          type="submit"
          className="submit-btn w-100"
          disabled={isLoading || !flightNo || !sourceLocation || !destLocation}
        >
          {isLoading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2"></span>
              Adding Flight...
            </>
          ) : (
            <>
              <i className="fas fa-paper-plane me-2"></i>
              Add Flight
            </>
          )}
        </Button>
      </Form>

      {/* Form Footer */}
      <div className="form-footer">
        <div className="stats">
          <span><i className="fas fa-globe"></i> {uniqueSources.length} Airports</span>
          <span><i className="fas fa-route"></i> {availableLocations.length} Routes</span>
        </div>
      </div>
    </div>
  );
}

export default AddFlightBtn;
