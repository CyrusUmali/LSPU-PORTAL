import React from 'react'

import "./css/academic.css"

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'; 
import { faEnvelope, faPrint, faUserClock } from '@fortawesome/free-solid-svg-icons';
function Schedule() {
  return (
    <div>

      <div className='schedule-container'>

        <header className='class-schedule-header' >
          <div><FontAwesomeIcon icon={faUserClock}  style={{color: "black",}} />     Schedule List</div>
        

          <button><FontAwesomeIcon icon={faPrint}  style={{color: "dimgray",}} /> </button>
        </header>


        <div className='class-schedule-table'>

          <table className='class-schedule-table-style'>

            <thead>
              <th 
              // style={{ width: "8%" }}
              >TIME</th>
              <th>MONDAY</th>
              <th>TUESDAY</th>
              <th>WEDNESDAY</th>
              <th>THURSDAY</th>
              <th>FRIDAY</th>
              <th>SATURDAY</th>
              <th>SUNDAY</th>
            </thead>

            <tbody className='class-schedule-tbody'>

              <tr>
                <td className='class-schedule-tbody-time'>
                  <div>08:00 AM</div>
                  <div>08:30 AM</div>
                  <div>09:00 AM</div>
                  <div>09:30 AM</div>
                  <div>10:00 AM</div>
                  <div>10:30 AM</div>
                  <div>11:00 AM</div>
                  <div>11:30 AM</div>
                  <div>12:00 PM</div>
                  <div>12:30 PM</div>
                  <div>01:00 PM</div>
                  <div>01:30 PM</div>
                  <div>02:00 PM</div>
                  <div>02:30 PM</div>
                  <div>03:00 PM</div>
                  <div>03:30 PM</div>
                  <div>04:00 PM</div>

                </td>

                <td className='subject-schedule-cols'>

                  <div style={{ position: "relative" }} >

                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>

                    <div className='subject-schedule-details'>
                      <strong>
                        GEC 107 <br />
                        <small>

                          Science, Technology and Society

                        </small>

                      </strong>

                      <small>
                        tba
                        <br />
                        Winchelle De Ocampo
                      </small>


                    </div>

                    <div className='subject-schedule-details'

                      style={{

                        height: "219px",
                        marginTop: "441px",

                      }}
                    >
                      <strong>
                        PE 3<br />
                        <small>

                          Fundamentals of Games and Sports

                        </small>

                      </strong>

                      <small>
                        tba
                        <br />
                        Roxane B. Parica
                      </small>


                    </div>

                    <div className='subject-schedule-details'

                      style={{

                        height: "219px",
                        marginTop: "661px",

                      }}
                    >
                      <strong>
                        ITEL 202
                        <br />
                        <small>

                          Platform Technologies

                        </small>

                      </strong>

                      <small>
                        tba
                        <br />
                        John Ryan S. Ual
                      </small>


                    </div>



                  </div>





                </td>

                <td className='subject-schedule-cols'>

                  <div style={{ position: "relative" }} >

                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>

                    <div className='subject-schedule-details'>
                      <strong>
                        ITEC 205 <br />
                        <small>

                          Information Management

                        </small>

                      </strong>

                      <small>
                        tba
                        <br />
                        Jennelyn Espinueva
                      </small>


                    </div>

                    <div className='subject-schedule-details'

                      style={{

                        height: "329px",
                        marginTop: "441px",

                      }}
                    >
                      <strong>
                        ITEC 204<br />
                        <small>

                          Data Structure and Algorithm

                        </small>

                      </strong>

                      <small>
                        tba
                        <br />
                        CrIselda C. Encanto
                      </small>


                    </div>





                  </div>





                </td>

                <td className='subject-schedule-cols'>

                  <div style={{ position: "relative" }} >

                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>

                    <div className='subject-schedule-details'

                      style={{

                        height: "219px",

                      }}

                    >
                      <strong>
                        ITEC 204<br />
                        <small>

                          Data Structure and Algorithm


                        </small>

                      </strong>

                      <small>
                        tba
                        <br />
                        CrIselda C. Encanto
                      </small>


                    </div>

                    <div className='subject-schedule-details'

                      style={{

                        height: "219px",
                        marginTop: "221px",

                      }}
                    >
                      <strong>
                        ITEC 205<br />
                        <small>

                          Information Management

                        </small>

                      </strong>

                      <small>
                        tba
                        <br />
                        Jennelyn Espinueva
                      </small>


                    </div>

                    <div className='subject-schedule-details'

                      style={{

                        height: "219px",
                        marginTop: "551px",

                      }}
                    >
                      <strong>
                        ITEP 203
                        <br />
                        <small>

                          Quantitative Methods including Modeling and Simulation


                        </small>

                      </strong>

                      <small>
                        tba
                        <br />
                        Sarah Escote

                      </small>


                    </div>



                  </div>





                </td>




                <td className='subject-schedule-cols'>

                  <div style={{ position: "relative" }} >

                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>

                    <div className='subject-schedule-details'>
                      <strong>
                        ITEP 203 <br />
                        <small>


                          Quantitative Methods

                        </small>

                      </strong>

                      <small>
                        tba
                        <br />
                        Sarah Escote
                      </small>


                    </div>

                    <div className='subject-schedule-details'

                      style={{

                        marginTop: "441px",

                      }}
                    >
                      <strong>
                        ITEL 201<br />
                        <small>

                          Object-Oriented Programming


                        </small>

                      </strong>

                      <small>
                        tba
                        <br />
                        Winchell Ceazar R. Desamero
                      </small>


                    </div>




                  </div>





                </td>

                <td className='subject-schedule-cols'>

                  <div style={{ position: "relative" }} >

                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>



                    <div className='subject-schedule-details'

                      style={{

                        height: "219px",

                      }}
                    >
                      <strong>
                        ITEL 201
                        <br />
                        <small>

                          Object-Oriented Programming


                        </small>

                      </strong>

                      <small>
                        tba
                        <br />
                        Winchell Ceazar R. Desamer
                      </small>


                    </div>

                    <div className='subject-schedule-details'

                      style={{

                        marginTop: "441px",

                      }}
                    >
                      <strong>
                        ITEL 202
                        <br />
                        <small>

                          Platform Technologies

                        </small>

                      </strong>

                      <small>
                        tba
                        <br />
                        John Ryan S. Ual
                      </small>


                    </div>



                  </div>





                </td>

                <td className='subject-schedule-cols'>

                  <div style={{ position: "relative" }} >

                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>

                    <div className='subject-schedule-details'>
                      <strong>
                        SOSLIT <br />
                        <small>

                          Sosyedad at Literatura / Panitikang Panlipunan


                        </small>

                      </strong>

                      <small>
                        tba
                        <br />
                        Norie D Yabut
                      </small>


                    </div>





                  </div>





                </td>

                <td className='subject-schedule-cols'>

                  <div style={{ position: "relative" }} >

                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>
                    <div className='schedule-table-cells'></div>

                    
 

                  </div>





                </td>





              </tr>

            </tbody>

          </table>

        </div>

      </div>


    </div>
  )
}

export default Schedule