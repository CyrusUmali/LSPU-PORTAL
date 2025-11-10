import React from 'react'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faUsers, faCopy,
    faFileExcel,
    faFileCsv,
    faFilePdf,
    faPrint,
    faColumns,
    faChevronLeft, faChevronRight, faListDots
} from '@fortawesome/free-solid-svg-icons';


import "./css/academic.css"

function Subject() {
    return (
        <div>

            <div className='subject-container'>



                <header className='subject-header' >   <FontAwesomeIcon icon={faListDots} />Subject List</header>

                <div className='tools'
              >
                    <div className='subject-toolbar'>

                        <button><FontAwesomeIcon icon={faCopy} /> {/* Copy */}</button>
                        <button> <FontAwesomeIcon icon={faFileExcel} /> {/* Excel */}</button>
                        <button> <FontAwesomeIcon icon={faFileCsv} /> {/* CSV */}</button>
                        <button>  <FontAwesomeIcon icon={faFilePdf} /> {/* PDF */}</button>
                        <button><FontAwesomeIcon icon={faPrint} /> {/* Print */}</button>
                        <button> <FontAwesomeIcon icon={faColumns} /> {/* Columns */}</button>



                    </div>

                    <div className='subject-searchbar-cont'>
                        <input className='subject-searchbar' type="search" placeholder="Search..." />
                    </div>



                </div>


                <div class="subject-table">
                    <table className='table-style'>
                        <thead className='table-header'>
                            <tr role="row" >
                                <th rowspan="1" colspan="1" ></th>
                                <th rowspan="1" colspan="1">Course Code	</th>
                                <th rowspan="1" colspan="1">Descriptive Title</th>
                                <th rowspan="1" colspan="1">Subject Type</th> 		
                                <th rowspan="1" colspan="1">Unit</th>
                                <th rowspan="1" colspan="1">Lecture Unit</th>
                                <th rowspan="1" colspan="1">Laboratory Unit</th> 

                            </tr>
                        </thead>

                        <tbody  >
 

                            <tr role="row" className="odd">
                                <td>1</td>
                                <td>GEC 107</td>
                                <td>Science, Technology and Society</td>
                                <td>General Education Courses</td>
                                <td class="text-right">3</td>
                                <td class="text-right">3</td>
                                <td class="text-right">0</td>
                            </tr><tr role="row" className="even">
                                <td>2</td>
                                <td>PE 3</td>
                                <td>Fundamentals of Games and Sports</td>
                                <td>Mandated Courses</td>
                                <td class="text-right">2</td>
                                <td class="text-right">2</td>
                                <td class="text-right">0</td>
                            </tr><tr role="row" class="odd">
                                <td>3</td>
                                <td>ITEC 204</td>
                                <td>Data Structure and Algorithm</td>
                                <td>Major Subjects</td>
                                <td class="text-right">3</td>
                                <td class="text-right">2</td>
                                <td class="text-right">1</td>
                            </tr><tr role="row" className="even">
                                <td>4</td>
                                <td>ITEC 205</td>
                                <td>Information Management</td>
                                <td>Major Subjects</td>
                                <td class="text-right">3</td>
                                <td class="text-right">2</td>
                                <td class="text-right">1</td>
                            </tr><tr role="row" className="odd">
                                <td>5</td>
                                <td>ITEP 203</td>
                                <td>Quantitative Methods including Modeling and Simulation</td>
                                <td>Major Subjects</td>
                                <td class="text-right">3</td>
                                <td class="text-right">3</td>
                                <td class="text-right">0</td>
                            </tr><tr role="row" className="even">
                                <td>6</td>
                                <td>ITEL 201</td>
                                <td>Object-Oriented Programming</td>
                                <td>Major Subjects</td>
                                <td class="text-right">3</td>
                                <td class="text-right">2</td>
                                <td class="text-right">1</td>
                            </tr><tr role="row" className="odd">
                                <td>7</td>
                                <td>ITEL 202</td>
                                <td>Platform Technologies</td>
                                <td>Major Subjects</td>
                                <td class="text-right">3</td>
                                <td class="text-right">2</td>
                                <td class="text-right">1</td>
                            </tr><tr role="row" className="even">
                                <td>8</td>
                                <td>SOSLIT</td>
                                <td>Sosyedad at Literatura / Panitikang Panlipunan</td>
                                <td>General Education Courses</td>
                                <td class="text-right">3</td>
                                <td class="text-right">3</td>
                                <td class="text-right">0</td>
                            </tr><tr role="row" className="odd">
                                <td></td>
                                <td></td>
                                <td></td>
                                <td class="text-right"><b>Total Units:</b></td>
                                <td class="text-right"><b>23</b></td>
                                <td><b>Units</b></td>
                                <td></td>
                            </tr></tbody>

                    </table></div>


                <div className='subject-footer'>

                    <ul className='subject-page-ctrl'>

                        <li><FontAwesomeIcon icon={faChevronLeft} /></li>

                        <li> 1 </li>
                        <li><FontAwesomeIcon icon={faChevronRight} /> </li>

                    </ul>


                </div>


            </div>


        </div>
    )
}

export default Subject