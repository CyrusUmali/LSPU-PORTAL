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


import "./css/instructors.css"

function Instructors() {
    return (
        <div  >








            <div className='teacher-list-container'>

                <header className='teacher-header' >   <FontAwesomeIcon icon={faUsers} />Teachers List</header>

          
                <div  className='tools'
                
             >
                    <div className='teacher-toolbar'>

                        <button><FontAwesomeIcon icon={faCopy} /> {/* Copy */}</button>
                        <button> <FontAwesomeIcon icon={faFileExcel} /> {/* Excel */}</button>
                        <button> <FontAwesomeIcon icon={faFileCsv} /> {/* CSV */}</button>
                        <button>  <FontAwesomeIcon icon={faFilePdf} /> {/* PDF */}</button>
                        <button><FontAwesomeIcon icon={faPrint} /> {/* Print */}</button>
                        <button> <FontAwesomeIcon icon={faColumns} /> {/* Columns */}</button>



                    </div>

                    <div className='teacher-searchbar-cont'>
                        <input className='teacher-searchbar' type="search" placeholder="Search..." />
                    </div>



                </div>


                <div class="teacher-table">
                    <table className='table-style'>
                        <thead className='table-header'>
                            <tr role="row" >
                                <th rowspan="1" colspan="1" ></th>
                                <th rowspan="1" colspan="1">Name</th>
                                <th rowspan="1" colspan="1">Designation</th>
                                <th rowspan="1" colspan="1">Department</th>
                                <th rowspan="1" colspan="1">Email</th></tr>
                        </thead>
                        <tbody>



                            <tr role="row" class="odd">
                                <td>1</td>
                                <td>Jennelyn Espinueva </td>
                                <td>Director</td>
                                <td>Alumni Affairs Placement Services</td>
                                <td>jennelyn.espinueva@lspu.edu.ph</td>
                            </tr><tr role="row" class="even">
                                <td>2</td>
                                <td>Winchell Ceazar R. Desamero </td>
                                <td>Teacher</td>
                                <td>College of Computer Studies</td>
                                <td>winchellwinchell@yahoo.com</td>
                            </tr><tr role="row" class="odd">
                                <td>3</td>
                                <td>John Ryan S. Ual </td>
                                <td>Teacher</td>
                                <td>College of Computer Studies</td>
                                <td>johnryan.ual@lspu.edu.ph</td>
                            </tr><tr role="row" class="even">
                                <td>4</td>
                                <td>CrIselda C. Encanto </td>
                                <td>Teacher</td>
                                <td>College of Computer Studies</td>
                                <td>criselda.encanto@lspu.edu.ph</td>
                            </tr><tr role="row" class="odd">
                                <td>5</td>
                                <td>Maria Roxane B. Parica </td>
                                <td>Teacher</td>
                                <td>College of Arts and Sciences</td>
                                <td>mariaroxane.parica@lspu.edu.ph</td>
                            </tr><tr role="row" class="even">
                                <td>6</td>
                                <td>Sarah Escote </td>
                                <td>Teacher</td>
                                <td>College of Computer Studies</td>
                                <td>sarah.escote@lspu.edu.ph</td>
                            </tr><tr role="row" class="odd">
                                <td>7</td>
                                <td>Norie D Yabut </td>
                                <td>Teacher</td>
                                <td>College of Arts and Sciences</td>
                                <td>norie.yabut@lspu.edu.ph</td>
                            </tr><tr role="row" class="even">
                                <td>8</td>
                                <td>Winchelle De Ocampo </td>
                                <td>Teacher</td>
                                <td>College of Arts and Sciences</td>
                                <td>winchelle.deocampo@lspu.edu.ph</td>
                            </tr></tbody>
                    </table></div>


                <div className='teacher-footer'>

                    <ul className='teacher-page-ctrl'>

                        <li><FontAwesomeIcon icon={faChevronLeft} /></li>
                        
                        <li> 1 </li>
                        <li><FontAwesomeIcon icon={faChevronRight} /> </li>

                    </ul>


                </div>


            </div>




        </div>
    )
}

export default Instructors