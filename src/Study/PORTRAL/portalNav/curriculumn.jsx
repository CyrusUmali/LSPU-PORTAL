import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPrint } from '@fortawesome/free-solid-svg-icons';

import "./css/academic.css"

function Curriculumn() {
  return (
    <div>


      <div className='curriculumn-container'>

        <header className='curriculumn-header'> <b>Bachelor of Science In Information Technology</b>
        <button className='curriculumn-header-btn'>  <FontAwesomeIcon icon={faPrint} /></button>
         

        </header>


        <div style={{ margin: '10px' }}>


          <table className='curriculumn-table' >
            <tbody  >
              <tr> </tr>

              <tr  >
                <td colspan="6  " className='curriculumn-semester'>
                  <b>
                    <year>First Year</year>, <semester >First (1st) Semester</semester>
                  </b>
                </td>
              </tr>


              <tr  className='curriculumn-table-header'>
                <th  >Course Code</th>
                <th>Descriptive Title</th>
                <th className='units-text-center'>Units</th>
                <th  className='units-text-center'>Lecture Units</th>
                <th >Laboratory Units</th>
                <th>Prerequisites</th>
              </tr>
                       
              <tr  className='subject-row'>
                <td>GEC 101</td>
                <td>Understanding the Self</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td ></td>
                <td ></td>
              </tr>
              <tr className='subject-row' >
                <td  >GEC 102</td>
                <td>Readings in Philippine History</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td ></td>
                <td ></td>
              </tr>
              <tr   className='subject-row'>
                <td>GEC 104</td>
                <td>Mathematics in the Modern World</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td ></td>
                <td ></td>
              </tr>
              <tr  className='subject-row' >
                <td>GEC 103</td>
                <td>The Contemporary World</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td ></td>
                <td ></td>
              </tr><tr  className='subject-row'>
                <td>KOMFIL</td>
                <td>Kontekstwalisadong Komunikasyon sa Filipino</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td ></td>
                <td ></td>
              </tr><tr  className='subject-row'>
                <td>PATHFIT</td>
                <td>Physical Fitness &amp; Self-Testing Activities  </td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td ></td>
                <td ></td>
              </tr><tr  className='subject-row'>
                <td>NSTP 1</td>
                <td>CWTS 1/ROTC1</td>
                <td  className='units-text-center'>(3)</td>
                <td  className='units-text-center'>3</td>
                <td ></td>
                <td ></td>
              </tr><tr className='subject-row' >
                <td>ITEC 102</td>
                <td>Fundamentals of Programming</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td ></td>
              </tr><tr className='subject-row' >
                <td>ITEC 101</td>
                <td>Introduction to Information Technology Computing </td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td ></td>
                <td ></td>
              </tr><tr className='subject-row'>
                <td></td>
                <td >Total Units</td>
                <td  className='units-text-center'>33</td>
                <td></td>
                <td></td>
                <td></td>
              </tr> 




                        
              <tr  >
               <td colspan="6  " className='curriculumn-semester'>
                  <b  >
                    <year>First Year</year>, <semester >Second (2nd) Semester</semester>
                  </b>
                </td>
              </tr><tr   className='curriculumn-table-header'>
                <th>Course Code</th>
                <th>Descriptive Title</th>
                <th  className='units-text-center'>Units</th>
                <th  className='units-text-center'  >Lecture Units</th>
                <th className='units-text-center'>Laboratory Units</th>
                <th>Prerequisites</th>
              </tr><tr  className='subject-row'>
                <td>GE 106</td>
                <td>Art Appreciation</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td ></td>
                <td ></td>
              </tr><tr  className='subject-row'>
                <td>GEC 105</td>
                <td>Purposive Communication</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td ></td>
                <td ></td>
              </tr><tr  className='subject-row'>
                <td>FILDIS</td>
                <td>Filipino sa Ibat Ibang Disiplina</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td ></td>
                <td >KOMFIL</td>
              </tr><tr  className='subject-row'>
                <td>PE 2</td>
                <td>Rhythmic Activities</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td ></td>
                <td ></td>
              </tr><tr  className='subject-row'>
                <td>NSTP 2</td>
                <td>ROTC 2 /CWTS 2 /LTS 2</td>
                <td  className='units-text-center'>(3)</td>
                <td  className='units-text-center'>3</td>
                <td ></td>
                <td >NSTP 1</td>
              </tr><tr  className='subject-row'>
                <td>ITEC 103</td>
                <td>Intermediate Programming</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td >ITEC 102</td>
              </tr>
             <tr  className='subject-row'>
                <td>ITEP 101</td>
                <td>Human Computer Interaction 1</td>
                <td className='units-text-center'  >3</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td >ITEC 102</td>
              </tr><tr  className='subject-row'>
                <td>ITEP 102</td>
                <td>Discrete Mathematics</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td ></td>
                <td >GEC 104</td>
              </tr><tr  className='subject-row'>
                <td>PI 100</td>
                <td>Life, Works and Writings of Rizal</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td ></td>
                <td ></td>
              </tr><tr>
                <td></td>
                <td >Total Units</td>
                <td  className='units-text-center'>33</td>
                <td></td>
                <td></td>
                <td></td>
              </tr><tr  >
              <td colspan="6  " className='curriculumn-semester'>
                  <b  >
                    <year>Second Year</year>, <semester >First (1st) Semester</semester>
                  </b>
                </td>
              </tr><tr  className='subject-row'>
                <th>Course Code</th>
                <th>Descriptive Title</th>
                <th className='units-text-center'>Units</th>
                <th  className='units-text-center'>Lecture Units</th>
                <th className='units-text-center'>Laboratory Units</th>
                <th>Prerequisites</th>
              </tr><tr  className='subject-row'>
                <td>GEC 107</td>
                <td>Science, Technology and Society</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td ></td>
                <td ></td>
              </tr><tr  className='subject-row'>
                <td>PE 3</td>
                <td>Fundamentals of Games and Sports</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td ></td>
                <td ></td>
              </tr><tr  className='subject-row'>
                <td>ITEC 204</td>
                <td>Data Structure and Algorithm</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td >ITEC 103</td>
              </tr><tr  className='subject-row'>
                <td>ITEC 205</td>
                <td>Information Management</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td >ITEC 103</td>
              </tr><tr  className='subject-row'>
                <td>ITEP 203</td>
                <td>Quantitative Methods including Modeling and Simulation</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td ></td>
                <td >ITEP 102</td>
              </tr><tr  className='subject-row'>
                <td>ITEL 201</td>
                <td>Object-Oriented Programming</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td >ITEC 103</td>
              </tr><tr  className='subject-row'>
                <td>ITEL 202</td>
                <td>Platform Technologies</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td >ITEC 103</td>
              </tr><tr  className='subject-row'>
                <td>SOSLIT</td>
                <td>Sosyedad at Literatura / Panitikang Panlipunan</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td ></td>
                <td ></td>
              </tr><tr>
                <td></td>
                <td >Total Units</td>
                <td  className='units-text-center'>33</td>
                <td></td>
                <td></td>
                <td></td>
              </tr><tr  >
              <td colspan="6  " className='curriculumn-semester'>
                  <b  >
                    <year>Second Year</year>, <semester >Second (2nd) Semester</semester>
                  </b>
                </td>
              </tr><tr  className='subject-row'>
                <th>Course Code</th>
                <th>Descriptive Title</th>
                <th className='units-text-center'>Units</th>
                <th  className='units-text-center'>Lecture Units</th>
                <th className='units-text-center'>Laboratory Units</th>
                <th>Prerequisites</th>
              </tr><tr  className='subject-row'>
                <td>GEC 108</td>
                <td>Ethics</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td ></td>
                <td ></td>
              </tr><tr  className='subject-row'>
                <td>ITEP 204</td>
                <td>Advance Database Systems</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td >ITEC 205</td>
              </tr><tr  className='subject-row'>
                <td>ITEP 205</td>
                <td>Multimedia Systems</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td >ITEL 201</td>
              </tr><tr  className='subject-row'>
                <td>ITEP 206</td>
                <td>Integrative Programming Technologies 1</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td >ITEL 201, ITEL 202</td>
              </tr><tr  className='subject-row'>
                <td>ITEP 207</td>
                <td>Networking 1</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td >ITEL 202</td>
              </tr><tr  className='subject-row'>
                <td>ITEL 203</td>
                <td>Web Systems and Technologies</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td >ITEL 201</td>
              </tr><tr  className='subject-row'>
                <td>PE 4</td>
                <td>Recreational Activities/Team Sports</td>
                <td  className='units-text-center'>3</td>
                <td  className='units-text-center'>3</td>
                <td ></td>
                <td ></td>
              </tr><tr>
                <td></td>
                <td className='units-text-right'>Total Units</td>
                <td  className='units-text-center'>30</td>
                <td></td>
                <td></td>
                <td></td>
              </tr><tr className='curriculumn-unit'>
                <td></td>
                <td className='units-text-right'>COMPLETE UNIT</td>
                <td className='units-text-center'>89</td>
                <td></td>
                <td></td>
                <td></td>
              </tr>  
            </tbody>
          </table>


        </div>


      </div>

    </div>
  )
}

export default Curriculumn