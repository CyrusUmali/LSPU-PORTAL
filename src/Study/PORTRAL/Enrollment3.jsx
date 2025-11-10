import React from 'react'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import './portalNav/css/enrollment.css';

import { useState } from 'react';

import {
  faCircle,
  faCircleCheck, faCircleDot, faCircleNotch, faDownLong, faRefresh, faSquareCheck, faUpload, faUser
} from '@fortawesome/free-solid-svg-icons';

function Enrollment3() {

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


  <div className='enroll-section'>

    <div className='enroll-section-body'>

      <div className='enroll-section-body-item'>
        <label >Your Section:</label>

        <div>
          <div> <FontAwesomeIcon icon={faUser} /> </div>
          <b>BSINFO 2A</b>
        </div>

      </div>

      <div className='enroll-section-body-item'>
        <label >Total Enrollee:</label>

        <div style={{ justifyContent: "space-between" }}>

          <b style={{ paddingLeft: "10px" }}>8 out of 60</b>
          <div><FontAwesomeIcon icon={faRefresh} /></div>
        </div>

      </div>

    </div>
  </div>

  <div className='enroll-subject-sched'
  >

    <header onClick={() => showSchedClick(0)}> <FontAwesomeIcon icon={faCircleNotch} />
      <b>GEC 108</b>
      <label >Ethics</label>
    </header>

    <div
      className={`enroll-subject-sched-body ${showSched[0] ? 'show' : ''}`}>


      <div className='enroll-subject-sched-item'>

        <div> <input type="checkbox" /> </div>
        <b>BSINFO</b>
        <label >BSINFO 2A</label>

        <span>
          <label >MONDAY 08:00 AM-11:00 AM</label>
          <br />
          <label> FRIDAY 08:00AM-11:00 AM</label>



        </span>


      </div>

    </div>





  </div>
  <div className='enroll-subject-sched'
  >

    <header onClick={() => showSchedClick(1)}> <FontAwesomeIcon icon={faCircleNotch} />
      <b>ITEP 204</b>
      <label >Advance Database Systems</label>
    </header>

    <div
      className={`enroll-subject-sched-body ${showSched[1] ? 'show' : ''}`}>


      <div className='enroll-subject-sched-item'>

        <div> <input type="checkbox" /> </div>
        <b>BSINFO</b>
        <label >BSINFO 2A</label>

        <span>

          <label > TUESDAY   08:00 AM - 11:00 AM</label>
          <br />
          <label> THURSDAY   12:00 PM - 02:00 PM</label>
          <br />
          <label > TUESDAY   08:00 AM - 11:00 AM</label>
          <br />
          <label> THURSDAY   12:00 PM - 02:00 PM</label>



        </span>


      </div>

    </div>





  </div>

  <div className='enroll-subject-sched'
  >

    <header onClick={() => showSchedClick(2)}> <FontAwesomeIcon icon={faCircleNotch} />
      <b>ITEP 205</b>
      <label >Multimedia System</label>
    </header>

    <div
      className={`enroll-subject-sched-body ${showSched[2] ? 'show' : ''}`}>


      <div className='enroll-subject-sched-item'>

        <div> <input type="checkbox" /> </div>
        <b>BSINFO</b>
        <label >BSINFO 2A</label>

        <span>

          <label >  WEDNESDAY   08:00 AM - 11:00 AM</label>
          <br />
          <label> THURSDAY   03:00 PM - 05:00 PM</label>
          <br />
          <label > WEDNESDAY   08:00 AM - 11:00 AM</label>
          <br />
          <label> THURSDAY   07:00 AM - 09:00 AM</label>






        </span>


      </div>

    </div>





  </div>

  <div className='enroll-subject-sched'
  >

    <header onClick={() => showSchedClick(3)}> <FontAwesomeIcon icon={faCircleNotch} />
      <b>ITEP 206</b>
      <label >Integrative Programming Technologies 1</label>
    </header>

    <div
      className={`enroll-subject-sched-body ${showSched[3] ? 'show' : ''}`}>


      <div className='enroll-subject-sched-item'>

        <div> <input type="checkbox" /> </div>
        <b>BSINFO</b>
        <label >BSINFO 2A</label>

        <span>

          <label >  THURSDAY   08:00 AM - 11:00 AM</label>
          <br />
          <label> TUESDAY   12:00 PM - 02:00 PM</label>
          <br />
          <label > MONDAY   08:00 AM - 11:00 AM</label>
          <br />
          <label> WEDNESDAY   02:00 PM - 04:00 PM</label>








        </span>


      </div>

    </div>





  </div>

  <div className='enroll-subject-sched'
  >

    <header onClick={() => showSchedClick(4)}> <FontAwesomeIcon icon={faCircleNotch} />
      <b>ITEP 207</b>
      <label > Networking 1</label>
    </header>

    <div
      className={`enroll-subject-sched-body ${showSched[4] ? 'show' : ''}`}>


      <div className='enroll-subject-sched-item'>

        <div> <input type="checkbox" /> </div>
        <b>BSINFO</b>
        <label >BSINFO 2A</label>

        <span>

          <label >   FRIDAY   08:00 AM - 11:00 AM</label>
          <br />
          <label> TUESDAY   03:00 PM - 05:00 PM</label>
          <br />
          <label >MONDAY   12:00 PM - 03:00 PM</label>
          <br />
          <label> THURSDAY   09:00 AM - 11:00 AM</label>

        </span>


      </div>

    </div>





  </div>

  <div className='enroll-subject-sched'
  >

    <header onClick={() => showSchedClick(5)}> <FontAwesomeIcon icon={faCircleNotch} />
      <b>ITEL 203   </b>
      <label >Web Systems and Technologies</label>
    </header>

    <div
      className={`enroll-subject-sched-body ${showSched[5] ? 'show' : ''}`}>


      <div className='enroll-subject-sched-item'>

        <div> <input type="checkbox" /> </div>
        <b>BSINFO</b>
        <label >BSINFO 2A</label>

        <span>

          <label >  MONDAY   12:00 PM - 03:00 PM</label>
          <br />
          <label>TUESDAY   12:00 PM - 03:00 PM</label>
          <br />
          <label >THURSDAY   12:00 PM - 02:00 PM</label>











        </span>


      </div>

    </div>





  </div>

  <div className='enroll-subject-sched'
  >

    <header onClick={() => showSchedClick(6)}> <FontAwesomeIcon icon={faCircleNotch} />
      <b>PE 4 </b>
      <label >     Recreational Activities/Team Sports</label>
    </header>

    <div
      className={`enroll-subject-sched-body ${showSched[6] ? 'show' : ''}`}>


      <div className='enroll-subject-sched-item'>

        <div> <input type="checkbox" /> </div>
        <b>BSINFO</b>
        <label >BSINFO 2A</label>

        <span>

          <label >  WEDNESDAY   12:00 PM - 02:00 PM</label>
          <br />
          <label> TUESDAY   04:00 PM - 05:00 PM</label>
          <br />
          <label >THURSDAY   04:00 PM - 05:00 PM</label>





        </span>


      </div>

    </div>





  </div>


  +


</div>

<div className='enroll-footer'
  style={{
    backgroundColor: "whitesmoke", borderTop: "1px solid lightgray",
    padding: "15px", display: "flex", flexDirection: "column", justifyContent: "center"

  }}
>

  <h3 style={{ paddingBottom: "15px", paddingLeft: "15px" }}>Summary</h3>

  <div className='enroll-subject-summary'>

    <header style={{ paddingBottom: "10px" }}>
      <label >Subjects will be marked checked (<FontAwesomeIcon icon={faCircleCheck}
        style={{ color: "green" }} />) if a schedule has been set:</label>
    </header>

    <div>

      <div><FontAwesomeIcon icon={faCircleCheck}
        style={{ color: "green" }} />

        <b>GEC 108</b> <label >Ethics</label>

      </div>

      <div><FontAwesomeIcon icon={faCircleCheck}
        style={{ color: "green" }} />

        <b>ITEP 204</b> <label >     Advance Database Systems</label>

      </div>

      <div><FontAwesomeIcon icon={faCircleCheck}
        style={{ color: "green" }} />

        <b>    ITEP 205  </b> <label >  Multimedia Systems</label>

      </div>

      <div><FontAwesomeIcon icon={faCircleCheck}
        style={{ color: "green" }} />

        <b>    ITEP 206  </b> <label > Integrative Programming Technologies 1</label>

      </div>


      <div><FontAwesomeIcon icon={faCircleCheck}
        style={{ color: "green" }} />

        <b>    ITEP 207  </b> <label >    Networking 1</label>

      </div>

      <div><FontAwesomeIcon icon={faCircleCheck}
        style={{ color: "green" }} />

        <b>    ITEL 203  </b> <label >    Web Systems and Technologies</label>

      </div>

      <div><FontAwesomeIcon icon={faCircleCheck}
        style={{ color: "green" }} />

        <b>   PE 4   </b> <label >    Recreational Activities/Team Sports</label>

      </div>

    </div>

  </div>

  <div className='enroll-takeNote'>

    <div>
      <header> <b>Take Note</b></header>

      <ul>
        <li>Please review the subjects and the schedules you selected. If there is something
          wrong with your subjects or schedule, please report it immediately and wait for
          response before submitting.</li>

        <li>Once you confirm that your selected subject and schedules are
          correct, click the submit button below.</li>

        <li>Once submitted, the registrar from your respective campus will review and
          approve your enrollment. You will receive an automated message here in your
          account when an update to your status is posted.</li>


      </ul>

    </div>


  </div>




  <div className='enroll-submit-btn'>
    <a href='/dashboard'>Submit  <FontAwesomeIcon icon={faUpload} /></a>
  </div>

</div>

</div>


 

    


    </div>
  )
}

export default Enrollment3