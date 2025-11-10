


import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPrint, faIdCard } from '@fortawesome/free-solid-svg-icons';

import "./css/report-card.css"

function ReportCard() {
  return (
    <div>


      <div className='report-card-container'>

        <header className='report-card-header'>

          <div>

            <FontAwesomeIcon icon={faIdCard} /> <b>Report Card</b>

          </div>

          <div style={{display:"flex", justifyContent:"center",alignItems:"center"}}>

            <button className='report-card-header-btn'>  <FontAwesomeIcon icon={faPrint} />Print</button>

            <select className='report-card-sem-ctrl' style={{ width: "auto" }}>
              <option value="1" selected="">First (1st) Semester</option>
              <option value="2">Second (2nd) Semester</option>
              <option value="3">Inter-Semester</option>
            </select>

          </div>




        </header>


        <div style={{ margin: '10px' }}>


          <table className='report-card-table' >
            <tbody  >


              <tr className='report-card-table-header'>
                <th  >Course Code</th>
                <th>Descriptive Title</th>
                <th className='units-text-center'>Final Grade</th>
                <th className='units-text-center'>Re-exam</th>
                <th >Remarks</th>
                <th>Unit</th>
              </tr>
           

              <tr className='subject-row'>
                <td>GEC 101</td>
                <td>Understanding the Self</td>
                <td className='units-text-center'>1.25</td>
                <td className='units-text-center'></td>
                <td className='success-remarks' ><span>EXCELLENT</span></td>
                <td >3</td>
              </tr>
              <tr className='subject-row' >
                <td  >GEC 102</td>
                <td>Readings in Philippine History</td>
                <td className='units-text-center'>1.00</td>
                <td className='units-text-center'></td>
                <td className='success-remarks'><span>EXCELLENT</span></td>
                <td >3</td>
              </tr>
              <tr className='subject-row'>
                <td>GEC 104</td>
                <td>Mathematics in the Modern World</td>
                <td className='units-text-center'>1/25</td>
                <td className='units-text-center'></td>
                <td className='success-remarks'><span>EXCELLENT</span></td>
                <td >3</td>
              </tr>
              <tr className='subject-row' >
                <td>GEC 103</td>
                <td>The Contemporary World</td>
                <td className='units-text-center'>1.50</td>
                <td className='units-text-center'></td>
                <td className='success-remarks' ><span>EXCELLENT</span></td>
                <td >3</td>
              </tr><tr className='subject-row'>
                <td>KOMFIL</td>
                <td>Kontekstwalisadong Komunikasyon sa Filipino</td>
                <td className='units-text-center'>1.75</td>
                <td className='units-text-center'></td>
                <td className='success-remarks'><span>VERY SATISFACTORY</span></td>
                <td >3</td>
              </tr><tr className='subject-row'>
                <td>PATHFIT</td>
                <td>Physical Fitness &amp; Self-Testing Activities  </td>
                <td className='units-text-center'>1.00</td>
                <td className='units-text-center'></td>
                <td className='success-remarks'><span>EXCELLENT</span></td>
                <td >3</td>
              </tr><tr className='subject-row'>
                <td>NSTP 1</td>
                <td>CWTS 1/ROTC1</td>
                <td className='units-text-center'>1.00</td>
                <td className='units-text-center'></td>
                <td className='success-remarks'><span>EXCELLENT</span></td>
                <td >3</td>
              </tr><tr className='subject-row' >
                <td>ITEC 102</td>
                <td>Fundamentals of Programming</td>
                <td className='units-text-center'>1.75</td>
                <td className='units-text-center'></td>
                <td className='success-remarks'><span>VERY SATISFACTORY</span></td>
                <td >3</td>
              </tr><tr className='subject-row' >
                <td>ITEC 101</td>
                <td>Introduction to Information Technology Computing </td>
                <td className='units-text-center'>1.50</td>
                <td className='units-text-center'></td>
                <td className='success-remarks'> <span><span>VERY SATISFACTORY</span></span></td>
                <td >3</td>
              </tr> 


            </tbody>
          </table>


        </div>


      </div>

    </div>
  )
}

export default ReportCard