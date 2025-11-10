


import "./css/library.css"


import React from 'react'
import { useState } from "react";

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUsers, faCopy,
  faFileExcel,
  faFileCsv,
  faFilePdf,
  faPrint,
  faColumns,
  faChevronLeft, faChevronRight, faPlusCircle
} from '@fortawesome/free-solid-svg-icons';

function IssuedBook() {

  const [showPanel, setShowPanel] = useState(true);

  const panel1CLick = () => {

    setShowPanel(true);

  }

  const panel2CLick = () => {

    setShowPanel(false);

  }

  return (
    <div  >



      <div className='books-container'>

        <div className='issued-books-header'>

          <header className="issued-books-nav"  >
            <span onClick={panel1CLick}><FontAwesomeIcon icon={faUsers} />Book Issued</span>
            <span onClick={panel2CLick}><FontAwesomeIcon icon={faUsers} />Book Request</span>
          </header>

        </div>


        {showPanel ? (<div>




          <div className="tools" >





            <div className='books-toolbar'>

              <button><FontAwesomeIcon icon={faCopy} />  </button>
              <button> <FontAwesomeIcon icon={faFileExcel} />  </button>
              <button> <FontAwesomeIcon icon={faFileCsv} /> </button>
              <button>  <FontAwesomeIcon icon={faFilePdf} />  </button>
              <button><FontAwesomeIcon icon={faPrint} />  </button>
              <button> <FontAwesomeIcon icon={faColumns} /> </button>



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
                  <th rowspan="1" colspan="1">Author</th>

                  <th rowspan="1" colspan="1" >Publisher</th>
                  <th rowspan="1" colspan="1">	Isbn No</th>
                  <th rowspan="1" colspan="1">Edition</th>
                  <th rowspan="1" colspan="1" >Date Of Issue</th>
                  <th rowspan="1" colspan="1">	Date Of Expiry </th>
                  <th rowspan="1" colspan="1">Return Date</th>
                  <th rowspan="1" colspan="1">	Fine</th>
                  <th rowspan="1" colspan="1">Status</th>
                  <th rowspan="1" colspan="1">Action</th>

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

                <li><FontAwesomeIcon icon={faChevronRight} /> </li>

              </ul>


            </div>


          </div>

        </div>) : (null)}






        {!showPanel ? (

          <div>     <div>
            <div className="book-req-body-cont">

              <div className="book-req-body">

                <div className="book-req-list">

                  <div className="book-req-list-label" >
                    <label >Book Title  <span>*</span></label>
                  </div>

                  <div className="book-req-list-option">
                    <select name="" id="" className="book-req-option">
                      <option value="1">Select</option>

                    </select>

                  </div>

                </div>



                <div className="book-req-list"  >

                  <div className="book-req-list-label" >
                    <label>Date of Issue<span>*</span></label>
                  </div>
                  <div className="book-req-list-option">
                    <input type="text" className="book-req-option" />
                  </div>
                </div>



                <div className="book-req-list">

                  <div className="book-req-list-label" >
                    <label>Date of Expiry<span>*</span></label>
                  </div>

                  <div className="book-req-list-option">
                    <input type="text" className="book-req-option" />
                  </div>

                </div>



              </div>

            </div>

            <div className="book-req-footer">


              <div   >

                <button className="book-req-footer-btn"> <FontAwesomeIcon icon={faPlusCircle} /> Save </button>
              </div>



            </div>
          </div>

          </div>

        ) : (null)}





      </div>




    </div>
  )
}

export default IssuedBook