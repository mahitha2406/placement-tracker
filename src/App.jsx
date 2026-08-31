import {useState} from "react";
import "./App.css";

function App(){
  const [company,setCompany]=useState("");
  const [role,setRole]=useState("");
  const [date,setDate]=useState("");
  const [status,setStatus]=useState("Applied");
  const[applications,setApplications]=useState([]);
  const[editIndex,setEditIndex]=useState(null);
  const addApplication=()=>{
    if(company===""||role===""||date===""){
      alert("Please fill all fields");
      return;
    }
    const newApplication={
      company:company,
      role:role,
      date:date,
      status:status
    };
    setApplications([...applications,newApplication]);
    setCompany("");
    setRole("");
    setDate("");
    setStatus("Applied");
  };
  const deleteApplication=(index)=>{
    const updatedApplications=applications.filter(
      (application,i)=>i!==index
    );
    setApplications(updatedApplications);
  };
  const editApplication=(index)=>{
    const application=applications[index];
    setCompany(application.company);
    setRole(application.role);
    setDate(application.date);
    setStatus(application.status);
    setEditIndex(index);
  }
  const updateApplication=()=>{
    const updatedApplications=[...applications];
    updatedApplications[editIndex]={
      company:company,
      role:role,
      date:date,
      status:status
    };
    setApplications(updatedApplications);
    setCompany("");
    setRole("");
    setDate("");
    setStatus("Applied");
    setEditIndex(null);
  };
  return(
    <div className="app">
      <nav className="navbar">
        <h2>Placement Tracker</h2>
        <div className="nav-links">
          <a href="#">Dashboard</a>
          <a href="#">Applications</a>
          <a href="#">Profile</a>
        </div>
      </nav>
      <main>
        <h1>Student Placement Tracker</h1>
        <p className="subtitle">
          Track your placement applications in one place.
        </p>
        <div className="dashboard-cards">
          <div className="card">
            <h3>Total Applications</h3>
            <p>12</p>
          </div>
          <div className="card">
            <h3>Interviews</h3>
            <p>4</p>
          </div>
          <div className="card">
            <h3>Selected</h3>
            <p>1</p>
          </div>
        </div>
        <div className="form-section">
          <h2>New Application</h2>
          <div className="form">
            <input
              type="text"
              placeholder="Company Name"
              value={company}
              onChange={(e)=>setCompany(e.target.value)}
            />
            <input
              type="text"
              placeholder="Job Role"
              value={role}
              onChange={(e)=>setRole(e.target.value)}
            />
            <input 
              type="date"
              value={date}
              onChange={(e)=>setDate(e.target.value)}
            />
            <select
              value={status}
              onChange={(e)=>setStatus(e.target.value)}
            >
              <option>Applied</option>
              <option>Interview</option>
              <option>Selected</option>
              <option>Rejected</option>
            </select>
            <button 
            onClick={editIndex===null?addApplication:updateApplication}>
              {editIndex===null?"Add Application":"Update Application"}
            </button>
          </div>
        </div>
        <div className="applications-section">
          <h2>My Applications</h2>
          <table>
            <thead>
              <tr>
                <th>Company</th>
                <th>Role</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((application,index)=>(
                <tr key={index}>
                  <td>{application.company}</td>
                  <td>{application.role}</td>
                  <td>{application.date}</td>
                  <td>{application.status}</td>
                  <td>
                    <button className="edit-btn"
                    onClick={()=>editApplication(index)}>
                      Edit
                    </button>
                    <button className="delete-btn"
                    onClick={()=>deleteApplication(index)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}
export default App;