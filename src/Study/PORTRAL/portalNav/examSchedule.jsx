
 
import React from 'react'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faUsers, faCopy,
    faFileExcel,
    faFileCsv,
    faFilePdf,
    faPrint,
    faColumns,
    faChevronLeft, faChevronRight
} from '@fortawesome/free-solid-svg-icons';


import "./css/exam-schedule.css"

function ExamSchedule() {
    return (
        <div  >



            <div className='exam-schedule-list-container'>

                <header className='exam-schedule-header' >   <FontAwesomeIcon icon={faUsers} />Schedule List</header>

                <div  className='tools'>
                    <div className='exam-schedule-toolbar'>

                        <button><FontAwesomeIcon icon={faCopy} /> {/* Copy */}</button>
                        <button> <FontAwesomeIcon icon={faFileExcel} /> {/* Excel */}</button>
                        <button> <FontAwesomeIcon icon={faFileCsv} /> {/* CSV */}</button>
                        <button>  <FontAwesomeIcon icon={faFilePdf} /> {/* PDF */}</button>
                        <button><FontAwesomeIcon icon={faPrint} /> {/* Print */}</button>
                        <button> <FontAwesomeIcon icon={faColumns} /> {/* Columns */}</button>



                    </div>

                    <div className='exam-schedule-searchbar-cont'>
                        <input className='exam-schedule-searchbar' type="search" placeholder="Search..." />
                    </div>



                </div>


                <div class="exam-schedule-table">
                    <table className='exam-table-sched-style'>
                        <thead className='exam-table-sched-header'>
                            <tr  >
                                <th rowspan="1" colspan="1" >#</th>
                                <th rowspan="1" colspan="1">Exam Name</th>
                                <th rowspan="1" colspan="1">Action</th> </tr>
                        </thead>
                        <tbody  >

                            <tr   >

                                <td colspan="3">No data available in table</td>

                            </tr>

                        </tbody>
                    </table></div>



                <div 
            //     style={{  paddingBottom:"45px",
            // paddingTop:"45px" }} 
            >

                    <div className='exam-schedule-footer' >

                        <ul className='exam-schedule-page-ctrl'>

                            <li><FontAwesomeIcon icon={faChevronLeft} /></li>

                            {/* <li> 1 </li> */}
                            <li><FontAwesomeIcon icon={faChevronRight} /> </li>

                        </ul>


                    </div>


                </div>




            </div>




        </div>
    )
}

export default ExamSchedule