// import { useState, useEffect } from "react";
// import { Button } from "react-bootstrap";
// import ShowPassengers from "./ShowPassengers";
// import UpdateFlightBtn from "./UpdateFlightBtn";
// const FlightDetails = () => {
//   const [flights, setFlights] = useState([]);

//   useEffect(() => {
//     fetch("http://localhost:6500/getallflights")
//       .then((res) => res.json())
//       .then((data) => {
//         setFlights(data);
//       });
//   }, [flights]);

//   const handleDelete = (id) => {
//     console.log(id);
//     fetch("http://localhost:6500/deleteflight", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         id: id,
//       }),
//     });
//     alert("flight deleted succesfully")
//   };

//   return (
//     <div>
//       {flights.map((flight) => {
//         return (
//           <div className="row view-flight-box mt-4 p-3 mb-4">
//             <div className="col-4">
//               <div>
//                 <text className="locations bg-white">
//                   <b>{flight.sourceLocation}</b> to <b>{flight.destLocation}</b>
//                 </text>
//                 <p>
//                   {" "}
//                   Departure date : {flight.startDate} <br /> Departure time :
//                   {flight.startTime}
//                 </p>
//               </div>
//             </div>
//             <div className="col-2">
//               <div>
//                 <text> Flight No : {flight.flightNo} </text>
//                 <br />
//                 <text style={{ color: "red" }}>
//                   Seats available : {flight.seats - flight.noOfPassengers}
//                 </text>
//                 <br />
//                 <text>Total time : <b>{flight.totalTime}</b> Hours</text>

//               </div>
//             </div>
//             <div className="col-3">
//               <div>
//                 <text>

//                   <b>Economy price</b> : $ {flight.economyPrice}
//                   <br />
//                   <b>Business price</b> : $ {flight.businessPrice}
//                   <br />
//                   <b>First class price</b> : $ {flight.firstClassPrice}
//                 </text>
//               </div>
//             </div>
//             <div className="col-3">
//               <Button
//                 onClick={() => handleDelete(flight._id)}
//                 className="btn btn-danger  w-75"
//               >
//                 Delete
//               </Button>

//               <UpdateFlightBtn
//                 id={flight._id}
//                 source={flight.sourceLocation}
//                 dest={flight.destLocation}
//                 flightNo={flight.flightNo}
//                 date={flight.startDate}
//                 time={flight.startTime}
//                 totalTime={flight.totalTime}
//                 seats={flight.seats}
//               />

//               <ShowPassengers id={flight.flightNo} />
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// };

// export default FlightDetails;

import { useState, useEffect } from "react";
import { Button, Form } from "react-bootstrap";
import ShowPassengers from "./ShowPassengers";
import Sidebar from "../../components/Sidebar";
import { Link } from "react-router-dom";
const FlightDetails = () => {
  const [flights, setFlights] = useState([]);

  const fetchFlights = () => {
    fetch("http://localhost:6500/getallflights")
      .then((res) => res.json())
      .then((data) => setFlights(data));
  };

  useEffect(() => {
    fetchFlights();
  }, []);

  const handleDelete = (id) => {
    fetch("http://localhost:6500/deleteflight", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    }).then(() => {
      alert("Flight deleted successfully");
      fetchFlights();
    });
  };

  const handleUpdate = (e, id) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const updatedFlight = {
      id: id,
      sourceLocation: formData.get("source"),
      destLocation: formData.get("dest"),
      flightNo: formData.get("flightNo"),
      startDate: formData.get("date"),
      startTime: formData.get("time"),
      totalTime: formData.get("totalTime"),
      seats: formData.get("seats"),
    };

    fetch("http://localhost:6500/updateflight", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedFlight),
    }).then(() => {
      alert("Flight updated successfully");
      fetchFlights();
    });
  };

  return (
    <>
      <Sidebar />

      <div
        style={{
          marginLeft: "250px",
          padding: "20px",
          backgroundColor: "#f8f9fa",
          minHeight: "100vh",
        }}
      >
   
        <div className="d-flex align-items-center gap-3 mb-3 border-bottom pb-2">
          
          <h4 className="text-secondary mb-0">Flight Details</h4>
         <Link to="/AddFlightBtn"> <Button variant="danger"  style={{ marginLeft: '750px' }}>
            Add Flight
          </Button></Link>
        </div>

        {flights.map((flight) => (
          <div key={flight._id} className="bg-white p-4 mb-4 shadow rounded">

            <Form onSubmit={(e) => handleUpdate(e, flight._id)}>
              <div className="row">

                <div className="col-md-3">
                  <Form.Label>Source</Form.Label>
                  <Form.Control
                    type="text"
                    name="source"
                    defaultValue={flight.sourceLocation}
                  />
                </div>

                <div className="col-md-3">
                  <Form.Label>Destination</Form.Label>
                  <Form.Control
                    type="text"
                    name="dest"
                    defaultValue={flight.destLocation}
                  />
                </div>

                <div className="col-md-2">
                  <Form.Label>Flight No</Form.Label>
                  <Form.Control
                    type="text"
                    name="flightNo"
                    defaultValue={flight.flightNo}
                  />
                </div>

                <div className="col-md-2">
                  <Form.Label>Date</Form.Label>
                  <Form.Control
                    type="date"
                    name="date"
                    defaultValue={flight.startDate}
                  />
                </div>

                <div className="col-md-2">
                  <Form.Label>Time</Form.Label>
                  <Form.Control
                    type="time"
                    name="time"
                    defaultValue={flight.startTime}
                  />
                </div>

              </div>

              <div className="row mt-3">

                <div className="col-md-2">
                  <Form.Label>Total Time</Form.Label>
                  <Form.Control
                    type="number"
                    name="totalTime"
                    defaultValue={flight.totalTime}
                  />
                </div>

                <div className="col-md-2">
                  <Form.Label>Seats</Form.Label>
                  <Form.Control
                    type="number"
                    name="seats"
                    defaultValue={flight.seats}
                  />
                </div>

                <div className="col-md-3 d-flex align-items-end">
                  <span style={{ color: "red" }}>
                    Seats Available: {flight.seats - flight.noOfPassengers}
                  </span>
                </div>

                
                  <div className="col-md-5 d-flex gap-2 align-items-end flex-nowrap">
                  <Button type="submit" variant="primary">
                    Update Flight
                  </Button>

                  <Button
                    variant="danger"
                    onClick={() => handleDelete(flight._id)}
                  >
                    Delete
                  </Button>

                  <ShowPassengers id={flight.flightNo} />
                </div>

              </div>
            </Form>

          </div>
        ))}
      </div>
    </>
  );
};

export default FlightDetails;