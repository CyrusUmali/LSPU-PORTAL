import React from 'react'
import "./css/academic.css"
import { useState } from 'react';

import { FaPlus } from 'react-icons/fa';


function Shift() {

  const [showNSR, setShowNSR] = useState(false);

  const shiftReqClick = () => {
    setShowNSR(!showNSR)

    console.log("working");

  }

  return (
    <div>

      <div className='shift-container'>

        <header className='shift-header'>

          <span>Shifting Request</span>

          <button
            onClick={shiftReqClick}
            style={{
              display: "flex", flexDirection: "row", justifyContent: "center"
              , alignItems: "center", gap: "2px"

            }}
          >

            <FaPlus style={{ border: "1px solid dimgray", borderRadius: "10px" }} />
            Create Shifting Request</button>

        </header>

        <div className='shift-table'>
          <table className='shift-table-style'>

            <thead>

              <th>  Request ID</th>
              <th>Request Date</th>
              <th>Current Course</th>
              <th>Target Course</th>
              <th>Registrar's Approval</th>
              <th>Recommending Approval</th>
              <th>Admitting Approval</th>
              <th>Remarks</th>


            </thead>

          </table>
        </div>

        
      {showNSR ? (

<div className='new-shift-request-container'>

  <header > <h4>New Shift Request </h4>   <span onClick={shiftReqClick}>x</span>  </header>

  <div className='NSR-body'>

    <header>Please Select your desired new course:</header>

    <div className='NSR-options'>

      <div>
        <span>Branch</span>
        <select placeholder='Select a branch' >
          <option value="1">SANTA CRUZ</option>
          <option value="2">SINILOAN</option>
          <option value="3">SAN PABLO CITY</option>
          <option value="4">LOS BANOS</option>
          <option value="5">NAGCARLAN - Siniloan Satellite Campus</option>
          <option value="6">MAGDALENA - Siniloan Satellite Campus</option>
          <option value="7">LOPEZ -Siniloan Satellite Campus</option>
          <option value="8">LOPEZ -Los Banos Satellite Campus</option>

        </select>
      </div>

      <div>
        <span>College</span>
        <select placeholder='Select a college' >
          <option value="1">Select a college</option>
          <option value="2">College of Arts and Sciences</option>
          <option value="3">College of Business Administration
            and Accountancy</option>
          <option value="4">College of Computer Studies </option>
          <option value="5">College of Criminal Justice Education</option>
          <option value="6">College of Engineering</option>
          <option value="7">College of Hospitality Management and Tourism</option>
          <option value="8">College of Industrial Technology</option>
          <option value="9">College of Law</option>
          <option value="10">College of Nursing and Allied Health</option>
          <option value="11">College of Teachers Education</option>
          <option value="12">Graduated Progams</option>
          <option value="13">Post-Graduate Programs</option>
          <option value="14">Senior High School</option>







        </select>
      </div>

      <div>
        <span>Course</span>
        <select name="" id=""></select>
      </div>


      <div>
        <span>Major</span>
        <select name="" id=""></select>
      </div>

    </div>

  </div>

  <footer>

    <button className='NSR-submit-btn'>Submit</button>

  </footer>


</div>

) : (null)}



      </div>

 

  
    </div>
  )
}

export default Shift