import React, { useEffect, useState } from "react";
import "./Home.css";
import {
  createData,
  deleteData,
  readData,
  updateData,
} from "../services/allApi";

import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";

const Home = () => {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [named, setNamed] = useState("");
  const [rolld, setRollnod] = useState("");
  const [coursed, setCoursd] = useState("");
  const [marksd, setMarksd] = useState("");

  const [displayd, setDisplay] = useState([]);
  const [editData, setEditData] = useState({});

  const addClick = async () => {
    let reqBody = {
      name: named,
      rollno: rolld,
      course: coursed,
      marks: marksd,
    };
    let apiResponse = await createData(reqBody);
    console.log(apiResponse.data);
    displayData()
  };
  const displayData = async () => {
    let apiResponse = await readData();
    setDisplay(apiResponse.data);
  };
  useEffect(() => {
    displayData();
  }, []);

  const onEditClick = (data) => {
    setEditData(data);
    setShow(true);
  };
  const onSaveClick = async () => {
    let reqBody = {
      name: editData.name,
      rollno: editData.rollno,
      course: editData.course,
      marks: editData.marks,
    };
    let apiResponse = await updateData(editData.id, reqBody);
    setShow(false);
    displayData();
  };
  const onDeleteClick = async (id) => {
    let apiResponse = await deleteData(id);
    displayData();
  };

  return (
    <div>
      <h1 className="text-center text-danger">Students Management App</h1>
      <div className="addStudent text-center">
        <h3>Add student</h3>
        <input
          type="text"
          placeholder="enter name"
          className="form-control  mt-3"
          onChange={(e) => setNamed(e.target.value)}
        />
        <input
          type="text"
          placeholder="enter roll no"
          className="form-control  mt-3"
          onChange={(e) => setRollnod(e.target.value)}
        />
        <input
          type="text"
          placeholder="enter course"
          className="form-control  mt-3"
          onChange={(e) => setCoursd(e.target.value)}
        />
        <input
          type="text"
          placeholder="enter marks"
          className="form-control  mt-3"
          onChange={(e) => setMarksd(e.target.value)}
        />
        <button className="btn btn-primary mt-3" onClick={addClick}>
          {" "}
          ADD
        </button>
      </div>

      <div className="text-center">
        <h3>Student Details</h3>
        <table class="table">
          <thead>
            <tr>
              <th scope="col">NO</th>
              <th scope="col">Name</th>
              <th scope="col">Roll No</th>
              <th scope="col">Course</th>
              <th scope="col">Marks</th>
              <th scope="col">Operations</th>
            </tr>
          </thead>

          <tbody>
            {displayd.map((eachData, index) => (
              <tr key={index}>
                <th scope="row">{index + 1}</th>
                <td>{eachData.name}</td>
                <td>{eachData.rollno}</td>
                <td>{eachData.course}</td>
                <td>{eachData.marks}</td>
                <th scope="col">
                  <button
                    className="btn btn-warning"
                    onClick={() => onEditClick(eachData)}
                  >
                    EDIT
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={() => onDeleteClick(eachData.id)}
                  >
                    DELETE
                  </button>
                </th>
              </tr>
            ))}{" "}
          </tbody>
        </table>
      </div>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <input
            type="text"
            placeholder="enter name"
            className="form-control  mt-3"
            value={editData.name}
            onChange={(e) => setEditData({ ...editData, name: e.target.value })}
          />
          <input
            type="text"
            placeholder="enter roll no"
            value={editData.rollno}
            className="form-control  mt-3"
            onChange={(e) =>
              setEditData({ ...editData, rollno: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="enter course"
            value={editData.course}
            className="form-control  mt-3"
            onChange={(e) =>
              setEditData({ ...editData, course: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="enter marks"
            className="form-control  mt-3"
            value={editData.marks}
            onChange={(e) =>
              setEditData({ ...editData, marks: e.target.value })
            }
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={onSaveClick}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Home;
