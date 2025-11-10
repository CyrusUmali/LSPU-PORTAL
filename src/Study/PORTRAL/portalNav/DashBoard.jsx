import React from 'react'
import './css/dashBoard.css';

import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import format from 'date-fns/format';
import parse from "date-fns/parse";
import startOfWeek from 'date-fns/startOfWeek';
import getDay from 'date-fns/getDay';
import "react-big-calendar/lib/css/react-big-calendar.css";
import DatePicker from "react-datepicker";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBookReader,
  faBullhorn,
  faCircleCheck,
  faCloudDownload,
  faMoneyBill,
  faMoneyBillAlt
} from '@fortawesome/free-solid-svg-icons';


import enrollBG from "../img/lspuappnobgnologo.png"
import feeGraph from "../img/feeGraph.png"
import punch from "../img/punch.png"


const locales = {
  "en-US": require("date-fns/locale/en-US")

}

const localizer = dateFnsLocalizer({

  format,
  parse,
  startOfWeek,
  getDay,
  locales


})



const events = [
  {
    title: "Big Meeting",
    allDay: true,
    start: new Date(2021, 6, 0),
    end: new Date(2021, 6, 0),
  },
  {
    title: "Vacation",

    start: new Date(2021, 6, 0),
    end: new Date(2021, 6, 0),
  },
  {
    title: "Conference",

    start: new Date(2021, 6, 0),
    end: new Date(2021, 6, 0),
  },

]




function DashBoard() {


  const messages = {
    agenda: "List",
    previous: "<",
    next: ">",
    

  }

  const feeGrid = [{ rows: 10, columns: 11 }];
  const feeGridItems = Array.from(
    { length: feeGrid[0].rows * feeGrid[0].columns },
    (_, index) => index + 1
  );


  const attendaceGrid = [{ rows: 10, columns: 12 }];
  const attendaceGridItems = Array.from(
    { length: attendaceGrid[0].rows * attendaceGrid[0].columns },
    (_, index) => index + 1
  );


  return (
    <div  >


      <div className='enrollment-holder'>

        <div className='enrollment-container'>

          <div className='enrollment-body'>
            {/* <FontAwesomeIcon icon={icon({name: 'circle-check', family: 'classic', style: 'regular'})} /> */}

            <FontAwesomeIcon icon={faCircleCheck} style={{
              color: "#47a447", height: "30px", width: "30px"
            }} />
            <h3>Enrollment is now open</h3>
            <p>Check which subjects you can take for the next semester!</p>
            <a href='/userrole/enrollment'>Go to Enrollment</a>



          </div>

        </div>



      </div>



      <div className='fee-summ-Container'  >

        <header>My Annual Fee Summary</header>

        <div className='fee-table-container'>
          <div className='fee-count'>
            <i>1.0</i>  <i>0.9</i>  <i>0.8</i>  <i>0.7</i>  <i>0.6</i>  <i>0.5</i>
            <i>0.4</i>  <i>0.3</i>  <i>0.2</i>  <i>0.1</i>  <i>0</i>
          </div>


          <div className='fee-box'>

            {feeGridItems.map((item) => (
              <div key={item}  >

              </div>
            ))}



          </div>

        </div>


        <div className='fee-Months'>
          <i>Jan</i>  <i>Feb</i>  <i>Mar</i>    <i>Apr</i> <i>May</i> <i>Jun</i>
          <i>Jul</i>  <i>Aug</i>  <i>Sep</i>  <i>Oct</i>  <i>Nov</i>  <i>Dec</i>
        </div>

        <div style={{
          flexWrap: 'wrap',
          display: "flex", flexDirection: "wrap", gap: "13px", position: "relative",
          transform: 'translateX(-50%)', position: 'absolute',
          left: '50%', marginTop: 'auto', paddingTop: '60px',
          width: '100%', justifyContent: 'center', alignItems: 'center', marginBottom: '10px'

        }}>

          <i style={{ display: "flex", flexDirection: "row", whiteSpace: 'nowrap' }}><div style={{
            height: "12px", width: "12px"
            , backgroundColor: "pink", top: "5px", position: 'relative'
          }}></div>Total </i>


          <i style={{ display: "flex", flexDirection: "row", whiteSpace: 'nowrap' }}><div style={{
            height: "12px", width: "12px"
            , backgroundColor: "blue", top: "5px", position: 'relative'
          }}></div> Collected</i>
          <i style={{ display: "flex", flexDirection: "row", whiteSpace: 'nowrap' }}><div style={{
            height: "12px", width: "12px",
            backgroundColor: "red", top: "5px", position: 'relative'
          }}></div>Remaining</i>

        </div>







      </div>

      <div className='intervals-Container'  >

        <div>
          <FontAwesomeIcon style={{ height: "34px", width: "34px", color: "darkslategray" }} icon={faBookReader} />
          {/* <img src={punch} style={{ height: "34px", width: "34px" }} /> */}
          Book Issued


          <p style={{ borderColor: "gold" }}>INTERVAL MONTH </p>
        </div>

        <div>
          <FontAwesomeIcon style={{ height: "34px", width: "34px", color: "darkslategray" }} icon={faCloudDownload} />
          {/* <img src={punch} style={{ height: "34px", width: "34px" }} /> */}
          Attachments

          <p> INTERVAL MONTH</p>
        </div>

        <div>
          <FontAwesomeIcon style={{ height: "34px", width: "34px", color: "darkslategray" }} icon={faMoneyBillAlt} />
          {/* <img src={punch} style={{ height: "34px", width: "34px" }} /> */}
          Fees Payment

          <p> INTERVAL MONTH</p>
        </div>

        <div>
          <FontAwesomeIcon style={{ height: "34px", width: "34px", color: "darkslategray" }} icon={faBullhorn} />
          {/* <img src={punch} style={{ height: "34px", width: "34px" }} /> */}
          Events

          <p>INTERVAL MONTH</p>
        </div>


      </div>




      <div className='Annual-Attendance-Container'  >

        <header>My Annual Attendance Overview</header>



        {/* <div className='attendance-box'>

          {attendaceGridItems.map((item) => (
            <div key={item}  >

            </div>
          ))}

        </div> */}


        <div className='attendance-table-container'>
          <div className='attendance-count'>
            <i>1.0</i>  <i>0.8</i>  <i>0.6</i>  <i>0.4</i>  <i>0.2</i>  <i>0</i>
            <i>-0.2</i>  <i>-0.4</i>  <i>-0.6</i>  <i>-0.8</i>  <i>-1.0</i>
          </div>


          <div className='attendance-box'>

            {attendaceGridItems.map((item) => (
              <div key={item}  >

              </div>
            ))}



          </div>

        </div>


        <div className='attendance-Months' >
          <i>Jan</i>  <i>Feb</i>  <i>Mar</i>    <i>Apr</i> <i>May</i> <i>Jun</i>
          <i>Jul</i>  <i>Aug</i>  <i>Sep</i>  <i>Oct</i>  <i>Nov</i>  <i>Dec</i>
        </div>

        <div style={{
          flexWrap: 'wrap',
          display: "flex", flexDirection: "wrap", gap: "13px", position: "relative",
          transform: 'translateX(-50%)', position: 'absolute',
          left: '50%', marginTop: 'auto', paddingTop: '60px',
          width: '100%', justifyContent: 'center', alignItems: 'center', marginBottom: '10px'

        }}>

          <i style={{ display: "flex", flexDirection: "row", whiteSpace: 'nowrap' }}><div style={{
            height: "12px", width: "12px"
            , backgroundColor: "pink", top: "5px", position: 'relative'
          }}></div>Total Present</i>


          <i style={{ display: "flex", flexDirection: "row", whiteSpace: 'nowrap' }}><div style={{
            height: "12px", width: "12px"
            , backgroundColor: "blue", top: "5px", position: 'relative'
          }}></div>Total Absent</i>
          <i style={{ display: "flex", flexDirection: "row", whiteSpace: 'nowrap' }}><div style={{
            height: "12px", width: "12px",
            backgroundColor: "red", top: "5px", position: 'relative'
          }}></div>Total Late</i>

        </div>


      </div>

      <div className='Calendar-Container'  >




        <Calendar
         localizer={localizer} events={events}
          start startAccessor="start" endAccessor="end" 
          messages={messages}
          style={{
             height: "500", 
             margin: "50px",
            // backgroundColor:"red",
            margin:'15px'
            
            }}

        />







      </div>


    </div>
  )
}

export default DashBoard