import React from 'react'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import './portalNav/css/enrollment.css';

import { useState } from 'react';

import {
  faCircle,
  faCircleCheck, faCircleDot, faCircleNotch, faDownLong, faRefresh, faSquareCheck, faUpload, faUser
} from '@fortawesome/free-solid-svg-icons';

function Enrollment() {

  const [showSched, setShowSched] = useState([false, false, false, false, false, false, false]);


  const showSchedClick = (index) => {
    setShowSched((prev) => {
      const newSchedules = [...prev];
      newSchedules[index] = !newSchedules[index];
      return newSchedules;
    });
  };

  return (
    <div>

      <div className='enroll-container'>

        <div className='enroll-header'>

          <img style={{
            backgroundColor: "white", width: "40px", height: "40px",
            borderRadius: "9px", border: "2px solid lightgray"
          }} />
          <div className='enroll-id'>
            <b> Cyrus Umali Carbungco </b>
            <span>College | 0322-1935</span>

          </div>



        </div>

        <div className='enroll-body'>

          <div className='enroll-body-content'>

            <h3>Current Enrollment</h3>

            <div className='enroll-body-row'>

              <div>
                <label >Course</label>
                <b>Bachelor of Science in Information Technology</b>
              </div>

              <div>
                <label >Major</label>
                <b>No Major</b>
              </div>

              <div>
                <label >Year Level</label>
                <b>Second Year</b>
              </div>

              <div>
                <label >Semester</label>
                <b>First (1st) Semester</b>
              </div>

            </div>

            <h3 style={{ color: "#47a447" }}>New Enrollment</h3>
            <div className='enroll-body-row'>

              <div>
                <label >Course</label>
                <b>Bachelor of Science in Information Technology</b>
              </div>

              <div>
                <label >Major</label>
                <b>No Major</b>
              </div>

              <div>
                <label >Year Level</label>
                <b>Second Year</b>
              </div>

              <div>
                <label >Semester</label>
                <b>First (1st) Semester</b>
              </div>

            </div>



          </div>



        </div>

        <div className='enroll-footer'>

          <div>
            <a href='/userrole/enrollment/next'>Next <b>&gt;</b></a>
          </div>

        </div>

      </div>


 


   


    </div>
  )
}

export default Enrollment