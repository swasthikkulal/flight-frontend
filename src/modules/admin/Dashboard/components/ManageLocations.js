import { useState, useEffect } from "react";
import { Table, Button, Form, Modal } from "react-bootstrap";
import Sidebar from "../../components/Sidebar";

function ManageLocations() {
  const [locations, setLocations] = useState([]);
  const [show, setShow] = useState(false);
  const [newSource, setNewSource] = useState("");
  const [newDestination, setNewDestination] = useState("");

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const fetchLocations = async () => {
    try {
      const res = await fetch("http://localhost:6500/getalllocations");
      const data = await res.json();
      setLocations(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchLocations();
  }, []);

  const handleAddLocation = async (e) => {
    e.preventDefault();
    if (!newSource || !newDestination) {
      alert("Please enter both source and destination");
      return;
    }
    try {
      await fetch("http://localhost:6500/addlocation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ source: newSource, destination: newDestination }),
      });
      setNewSource("");
      setNewDestination("");
      handleClose();
      fetchLocations();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
    <Sidebar/>
    {/* <div className="bg-white p-4 rounded shadow-sm"> */}
     <div style={{ marginLeft: '250px', padding: '20px', width: '100%', backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <div className="d-flex align-items-center gap-3 mb-3 border-bottom pb-2">
  
  <h4 className="text-secondary mb-0">Manage Route Locations</h4>
  <Button variant="danger" onClick={handleShow} style={{ marginLeft: '750px' }}>
    Add Route
  </Button>
</div>
      <Table striped hover responsive className="mt-3">
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Source</th>
            <th>Destination</th>
          </tr>
        </thead>
        <tbody>
          {locations.map((loc, index) => (
            <tr key={loc._id}>
              <td>{index + 1}</td>
              <td>{loc.source || 'N/A'}</td>
              <td>{loc.destination || 'N/A'}</td>
            </tr>
          ))}
          {locations.length === 0 && (
             <tr>
               <td colSpan="3" className="text-center py-3 text-muted">No routes configured yet.</td>
             </tr>
          )}
        </tbody>
      </Table>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Route</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleAddLocation}>
            <Form.Group className="mb-3">
              <Form.Label>Source Location</Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g. Dubai, UAE"
                value={newSource}
                onChange={(e) => setNewSource(e.target.value)}
              />
            </Form.Group>
            <Form.Group className="mb-4">
              <Form.Label>Destination Location</Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g. London, UK"
                value={newDestination}
                onChange={(e) => setNewDestination(e.target.value)}
              />
            </Form.Group>
            <Button variant="danger" type="submit" className="w-100 py-2 fw-bold">
              Save Route
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
    </>
  );
}

export default ManageLocations;
