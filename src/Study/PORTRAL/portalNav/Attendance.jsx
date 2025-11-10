import React, { useState, useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendar, faCalendarAlt, faFilter, faHospitalSymbol, faIconName } from '@fortawesome/free-solid-svg-icons'; // Replace "faIconName" with the actual Font Awesome icon name you want to use

import {
    faUsers, faCopy,
    faFileExcel,
    faFileCsv,
    faFilePdf,
    faPrint,
    faColumns,
    faChevronLeft, faChevronRight
} from '@fortawesome/free-solid-svg-icons';

import { faCheckCircle, faTimesCircle, faClock } from '@fortawesome/free-regular-svg-icons';
import {
    faCheckCircle as solidCheckCircle, faTimesCircle
        as solidTimesCircle, faHospitalSymbol as solidHospitalSymbol,
    faClock as solidClock
} from '@fortawesome/free-solid-svg-icons';



import "./css/academic.css"


import "./css/attendance.css"

function Attendance() {

    const [showDate, setShowDates] = useState(false);



    const groundClick = () => {

        setShowDates(!showDate);


    }





    return (
        <div >

            <div className='attendance-container'>

                <header className='attendance-header'>Select Ground</header>

                <div className='attendance-body'>

                    <div className='attendance-body-content'>

                        <label style={{ alignSelf: "start" }}>Month <span style={{ color: "red" }}>*</span></label>

                        <div style={{ display: "flex", flexDirection: 'row', width: "100%" }}>

                            <input type="text" className='attendance-input' onClick={groundClick} />

                            <div style={{
                                backgroundColor: "#eeeeee", padding: "6px 12px",
                                borderRadius: "0px 4px 4px 0px", border: "1px solid #ccc"
                            }}>

                                <FontAwesomeIcon icon={faCalendar} style={{ color: "#b0b0b0", }} />

                            </div>



                        </div>


                        {showDate ? (

                            <div className='month-picker-cont'>

                                <div className='month-picker-header'>

                                    <i  > &lt; &lt;</i>
                                    <i className='year-picker'> 2024</i>
                                    <i>&gt; &gt;</i>

                                </div>


                                <div className='month-picker-body'>

                                    <span>Jan</span>
                                    <span>Feb</span>
                                    <span>Mar</span>
                                    <span>Apr</span>
                                    <span>May</span>
                                    <span>Jun</span>
                                    <span>Jul</span>
                                    <span>Aug</span>
                                    <span>Sep</span>
                                    <span>Oct</span>
                                    <span>Nov</span>
                                    <span>Dec</span>


                                </div>


                            </div>

                        ) : (null)}


                    </div>


                    <div></div>


                </div>


                {/* <div className='attendance-footer' >aahahah</div> */}


                <div className='attendance-footer'>

                    <div style={{
                        display: "flex",
                        justifyContent: "end", alignItems: "center"
                    }}>

                        <button className='attendance-filter-btn'> <FontAwesomeIcon icon={faFilter} style={{ color: "black", }} /> Filter  </button>

                    </div>

                </div>


            </div>






            <div className='attendance-report-container'>




                <header className='attendance-report-header' >   <FontAwesomeIcon icon={faUsers} />Attendance Report</header>


                <div>

                    <div className='attendance-report-legends'>

                        <ul style={{listStyle:"none"}}>
                          <li>Present:<FontAwesomeIcon icon={faCheckCircle} 
                          className="hidden-print text-success" style={{ color: "green" }} /></li>
                          <li>Absent: <FontAwesomeIcon icon={faTimesCircle}
                           className="hidden-print text-danger" style={{ color: "red" }} /></li>
                          <li>Holiday: <FontAwesomeIcon icon={faHospitalSymbol} 
                          className="hidden-print text-info" style={{ color: "skyblue" }} /></li>
                          <li>Late: <FontAwesomeIcon icon={faClock} 
                          className="hidden-print text-tertiary" style={{ color: "skyblue" }} /></li>

                      </ul>
                        
                       
                       
                       


                    </div>

                </div>


                <div className='tools'>
                    <div className='attendance-report-toolbar'>

                        <button><FontAwesomeIcon icon={faCopy} /> {/* Copy */}</button>
                        <button> <FontAwesomeIcon icon={faFileExcel} /> {/* Excel */}</button>
                        <button> <FontAwesomeIcon icon={faFileCsv} /> {/* CSV */}</button>
                        <button>  <FontAwesomeIcon icon={faFilePdf} /> {/* PDF */}</button>
                        <button><FontAwesomeIcon icon={faPrint} /> {/* Print */}</button>
                        <button> <FontAwesomeIcon icon={faColumns} /> {/* Columns */}</button>



                    </div>

                    <div className='attendance-report-searchbar-cont'>
                        <input className='attendance-report-searchbar' type="search" placeholder="Search..." />
                    </div>



                </div>




                <div className='attendance-report-footer'>

                    <ul className='attendance-report-page-ctrl'>

                        <li><FontAwesomeIcon icon={faChevronLeft} /></li>

                        <li> 1 </li>
                        <li><FontAwesomeIcon icon={faChevronRight} /> </li>

                    </ul>


                </div>


            </div>


        </div>
    )
}

export default Attendance