import React from 'react'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import './portalNav/css/enrollment.css';

import { useState } from 'react';

import {
  faCircle,
  faCircleCheck, faCircleDot, faCircleNotch, faDownLong, faRefresh, faSquareCheck, faUpload, faUser
} from '@fortawesome/free-solid-svg-icons';

function Enrollment2() {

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

          <div className='enroll-subjects'>


            <header>
              <b>Choose your Subjects</b>
              <label >Please select the subjects you want to take for this Enrollment.</label>
            </header>

            <div className='enroll-subjects-body'>

              <div className='enroll-subjects-semester'>
                <b>First Year</b>, <span>First(1st)Semester</span>
              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faCircleCheck} style={{ color: "green" }} /></div>
                <b>GEC 101</b>
                <label >Understanding the Self</label>
                <span>PASSED</span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faCircleCheck} style={{ color: "green" }} /></div>
                <b>GEC 102</b>
                <label >Readings in Philippine History</label>
                <span>PASSED</span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faCircleCheck} style={{ color: "green" }} /> </div>
                <b> GEC 104</b>
                <label >Mathematics in the Modern World </label>
                <span>PASSED</span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faCircleCheck} style={{ color: "green" }} /></div>
                <b>GEC 103  </b>
                <label >The Contemporary World </label>
                <span>PASSED</span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faCircleCheck} style={{ color: "green" }} /></div>
                <b>KOMFIL </b>
                <label > Kontekstwalisadong Komunikasyon sa Filipino </label>
                <span>PASSED</span>

              </div>



              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faCircleCheck} style={{ color: "green" }} /></div>
                <b> PATHFIT</b>
                <label >  Physical Fitness & Self-Testing Activities</label>
                <span>PASSED</span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faCircleCheck} style={{ color: "green" }} /></div>
                <b> NSTP 1</b>
                <label > CWTS 1/ROTC1 </label>
                <span>PASSED</span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faCircleCheck} /></div>
                <b>ITEC 102 </b>
                <label >  Fundamentals of Programming  </label>
                <span>PASSED</span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faCircleCheck} style={{ color: "green" }} /></div>
                <b>ITEC 101 </b>
                <label >  Introduction to Information Technology Computing  </label>
                <span>PASSED</span>

              </div>




              <div className='enroll-subjects-semester'>
                <b>First Year</b>, <span>Second(2st)Semester</span>
              </div>


              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faCircleCheck} style={{ color: "green" }} /></div>
                <b>GEC 106 </b>
                <label > Art Appreciation </label>
                <span>PASSED </span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faCircleCheck} style={{ color: "green" }} /></div>
                <b>GEC 105 </b>
                <label > Purposive Communication </label>
                <span>PASSED </span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faCircleCheck} style={{ color: "green" }} /></div>
                <b> FILDIS</b>
                <label > Filipino sa Ibat Ibang Disiplina </label>
                <span>PASSED </span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faCircleCheck} style={{ color: "green" }} /></div>
                <b>PE 2 </b>
                <label > Rhythmic Activities </label>
                <span> PASSED</span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faCircleCheck} style={{ color: "green" }} /></div>
                <b>NSTP 2 </b>
                <label > ROTC 2 /CWTS 2 /LTS 2 </label>
                <span>PASSED </span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faCircleCheck} style={{ color: "green" }} /></div>
                <b>ITEC 103 </b>
                <label > Intermediate Programming </label>
                <span>PASSED </span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faCircleCheck} style={{ color: "green" }} /></div>
                <b>ITEP 101 </b>
                <label > Human Computer Interaction 1 </label>
                <span>PASSED </span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faCircleCheck} style={{ color: "green" }} /></div>
                <b> ITEP 102</b>
                <label > Discrete Mathematics </label>
                <span>PASSED </span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faCircleCheck} style={{ color: "green" }} /></div>
                <b>PI 100 </b>
                <label > Life, Works and Writings of Rizal </label>
                <span>PASSED </span>

              </div>







              <div className='enroll-subjects-semester'>
                <b>Second Year</b>, <span>First(1st)Semester</span>
              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faCircleCheck} style={{ color: "green" }} /></div>
                <b> GEC 107 </b>
                <label >  Science, Technology and Society  </label>
                <span>PASSED </span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faCircleCheck} style={{ color: "green" }} /></div>
                <b>PE 3   </b>
                <label >  Fundamentals of Games and Sports </label>
                <span>PASSED </span>

              </div>
              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faCircleCheck} style={{ color: "green" }} /></div>
                <b>ITEC 204  </b>
                <label >  Data Structure and Algorithm  </label>
                <span>PASSED </span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faCircleCheck} style={{ color: "green" }} /></div>
                <b> ITEC 205 </b>
                <label >  Information Management  </label>
                <span>PASSED </span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faCircleCheck} style={{ color: "green" }} /></div>
                <b> ITEP 203  </b>
                <label > Quantitative Methods including Modeling and Simulation  </label>
                <span>PASSED </span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faCircleCheck} style={{ color: "green" }} /></div>
                <b>ITEL 201  </b>
                <label >  Object-Oriented Programming  </label>
                <span>PASSED </span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faCircleCheck} style={{ color: "green" }} /></div>
                <b> ITEL 202 </b>
                <label >  Platform Technologies  </label>
                <span>PASSED </span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faCircleCheck} style={{ color: "green" }} /></div>
                <b> SOSLIT </b>
                <label >  Sosyedad at Literatura / Panitikang Panlipunan  </label>
                <span>PASSED </span>

              </div>







              <div className='enroll-subjects-semester'>
                <b>Second Year</b>, <span>Second(2nd)Semester</span>
              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faSquareCheck} style={{ color: "green" }} /></div>
                <b> GEC 108 </b>
                <label >
                  Ethics
                </label>
                <span className='enroll-item-required'>REQUIRED </span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faSquareCheck} style={{ color: "green" }} /></div>
                <b> ITEP 204 </b>
                <label >  Advance Database Systems  </label>
                <span className='enroll-item-required'>REQUIRED </span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faSquareCheck} style={{ color: "green" }} /></div>
                <b> ITEP 205  </b>
                <label >Multimedia Systems   </label>
                <span className='enroll-item-required'>REQUIRED </span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faSquareCheck} style={{ color: "green" }} /></div>
                <b>ITEP 206  </b>
                <label >   Integrative Programming Technologies 1 </label>
                <span className='enroll-item-required'>REQUIRED </span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faSquareCheck} style={{ color: "green" }} /></div>
                <b>  ITEP 207</b>
                <label > Networking 1   </label>
                <span className='enroll-item-required'>REQUIRED </span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faSquareCheck} style={{ color: "green" }} /></div>
                <b> ITEL 203  </b>
                <label > Web Systems and Technologies  </label>
                <span className='enroll-item-required'>REQUIRED </span>

              </div>

              <div className='enroll-subject-item'>

                <div><FontAwesomeIcon icon={faSquareCheck} style={{ color: "green" }} /></div>
                <b>  PE 4 s </b>
                <label >Recreational Activities/Team Sports  </label>
                <span className='enroll-item-required'>REQUIRED </span>

              </div>



              <div className='enroll-footer'
                style={{
                  backgroundColor: "whitesmoke", paddingLeft: "-20px",
                  borderTop: "1px solid lightgray", width: "100%"
                }}
              >

                <div className='enroll-summary'>
                  <header>Enrollment Summary</header>

                  <div className='enroll-summary-body'>
                    <div style={{ backgroundColor: "gainsboro" }}><b>Total Subjects</b></div>
                    <div><label >7 Subjects</label></div>
                    <div style={{ backgroundColor: "gainsboro" }}><b>Status</b></div>
                    <div><span style={{
                    color:"white" , backgroundColor:"green",borderRadius:"8px",fontWeight:"bold",
                     padding:"4px" , fontSize:"12px"

                    }} >REGULAR</span></div>

                    <div style={{ backgroundColor: "gainsboro" }}><b>Total Units</b></div>
                    <div><label >20 Subjects</label></div>
                    <div style={{ backgroundColor: "gainsboro" }}><b>Year Level</b></div>
                    <div><span>Second Year</span></div>

                  </div>
                </div>



                <div>
                  <a href='/userrole/enrollment/next/step'>Next <b>&gt;</b></a>
                </div>

              </div>


            </div>


          </div>





        </div>



      </div>


    


    </div>
  )
}

export default Enrollment2