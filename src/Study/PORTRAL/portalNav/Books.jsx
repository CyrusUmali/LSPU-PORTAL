
import "./css/library.css"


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

function Books() {
    return (
        <div  >



            <div className='books-container'>

                <header className='books-header' >   <FontAwesomeIcon icon={faUsers} />Books List</header>

                <div className="tools">
                    <div className='books-toolbar'>

                        <button><FontAwesomeIcon icon={faCopy} /> {/* Copy */}</button>
                        <button> <FontAwesomeIcon icon={faFileExcel} /> {/* Excel */}</button>
                        <button> <FontAwesomeIcon icon={faFileCsv} /> {/* CSV */}</button>
                        <button>  <FontAwesomeIcon icon={faFilePdf} /> {/* PDF */}</button>
                        <button><FontAwesomeIcon icon={faPrint} /> {/* Print */}</button>
                        <button> <FontAwesomeIcon icon={faColumns} /> {/* Columns */}</button>



                    </div>

                    <div className='books-searchbar-cont'>
                        <input className='books-searchbar' type="search" placeholder="Search..." />
                    </div>



                </div>


                <div class="books-table">
                    <table className='books-table-style'>
                        <thead className='books-table-header'>
                            <tr  >
                                <th rowspan="1" colspan="1" >Sl</th>
                                <th rowspan="1" colspan="1">Book Title	</th>
                                <th rowspan="1" colspan="1">Cover</th>

                                <th rowspan="1" colspan="1" >Edition</th>
                                <th rowspan="1" colspan="1">	Isbn No</th>
                                <th rowspan="1" colspan="1">Category</th>
                                <th rowspan="1" colspan="1" >Description</th>
                                <th rowspan="1" colspan="1">	Purchase Date	</th>
                                <th rowspan="1" colspan="1">Price</th>
                                <th rowspan="1" colspan="1">	Total Stock</th>
                                <th rowspan="1" colspan="1">Issued Copies</th>

                            </tr>
                        </thead>
                        <tbody  >

                            <tr   >

                                <td colspan="11 ">No data available in table</td>

                            </tr>

                        </tbody>
                    </table></div>



                <div style={{
                    paddingBottom: "45px",
                    paddingTop: "45px"
                }} >

                    <div className='books-footer' >

                        <ul className='books-page-ctrl'>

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

export default Books