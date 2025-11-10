import React from 'react'
import "./css/academic.css"
function SchoolFess() {
  return (
    <div>


      <div className='fees-container'>

        <table className='fees-table-style'>

          <thead className='fees-table-header'>
            <th>Invoice</th>
            <th>Status</th>
            <th>Total Amount</th>
            <th>Remaining Balance</th>
            <th>Date</th>
            <th></th>
          </thead>

          <tr className='fees-table-data'>
            <td>66549</td>
            <td  >
              <span style={{
                color: "green", border: "1px solid green", padding: "2px",
                fontWeight: "bold"
              }}>Total Paid</span>
            </td>
            <td>P4,730.00</td>
            <td>P0.00</td>
            <td>22 Aug 2023 08:47 AM</td>
            <td>  
              <button style={{
               borderRadius:".75em" , border:"1px solid grey",
               backgroundColor:"lightgray" , color:"dimgray",
               height:"30px" , width:"90px"
               

              }}>
                View Invoice
              </button>
            </td>
          </tr>

        </table>






      </div>

    </div>
  )
}

export default SchoolFess