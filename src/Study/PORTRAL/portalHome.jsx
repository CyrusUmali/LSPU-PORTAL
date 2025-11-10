import React, {   useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {  Route, Routes, Link, } from "react-router-dom";


import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faUsers,  
    faBookReader, faFile, faTh,
    faDna, faBookOpen, faBook, faEnvelopeOpen, faChartBar,
    faCalculator, faMarker, faHome, faFolder
    , faComment, faBars, faExpand, faCalendarAlt,
    faBookBible,
    faCaretRight, 
    faBell,
    faHomeLgAlt, 
    faSignOutAlt,
    faMarsStrokeH,
    faUserShield,
    faPlus,
    faMinus
} from '@fortawesome/free-solid-svg-icons';



import DashBoard from './portalNav/DashBoard';
import Instructors from './portalNav/instructors';
import Subject from './portalNav/Subject';
import Schedule from './portalNav/schedule';
import Curriculumn from './portalNav/curriculumn';
import Leave from './portalNav/leave';
import Shift from './portalNav/shift';
import ReportCard from './portalNav/reportCard';
import ExamSchedule from './portalNav/examSchedule';
import Attendance from './portalNav/Attendance';
import Books from './portalNav/Books';
import IssuedBook from './portalNav/IssuedBook';
import Events from './portalNav/Events';
import SchoolFess from './portalNav/SchoolFess';
import Message from './portalNav/Message';
import Enrollment from "./Enrollment"
import Enrollment2 from './Enrollment2';
import Enrollment3 from './Enrollment3';

import "./css/portalHome.css";
import lspuLogo from "./img/lspu-logo.png"
import defaultPhoto from "./css/defualtPhoto.png"
import Profile from './profile';
import { faEnvelope, faBell as faRbell } from '@fortawesome/free-regular-svg-icons'; 
import ProfilePassword from './profilePassword';
// import ExamSchedule from './portalNav/examSchedule';

function PortalHome() {

    const [mcHeaderMsg, setMcHeaderMsg] = useState("Welcome, Cyrus Carbungco")
    const [selectedNavBtn, setSelectedNavBtn] = useState(0);
    const [showSubNavs, setShowNavs] = useState({ academic: false, request: false, exam: false, library: false })





 







    const navigate = useNavigate();

    const navigateTo = (path) => {
        navigate(path);
    };

    const subNavsClick = (op) => {

        switch (op) {


            case 2:

                if (showSubNavs.academic === false) {

                    setShowNavs({ academic: true, request: false, exam: false, library: false });
                    break;

                } else {

                    setShowNavs({ academic: false, request: false, exam: false, library: false });
                    break;

                }
                break;

            case 7:

                if (showSubNavs.request === false) {

                    setShowNavs({ academic: false, request: true, exam: false, library: false });
                    break;

                } else {

                    setShowNavs({ academic: false, request: false, exam: false, library: false });
                    break;

                }

                break;
            case 10:

                if (showSubNavs.exam === false) {

                    setShowNavs({ academic: false, request: false, exam: true, library: false });
                    break;

                } else {

                    setShowNavs({ academic: false, request: false, exam: false, library: false });
                    break;

                }
                break;
            case 14:

                if (showSubNavs.library === false) {

                    setShowNavs({ academic: false, request: false, exam: false, library: true });
                    break;

                } else {

                    setShowNavs({ academic: false, request: false, exam: false, library: false });
                    break;

                }
                break;


        }


    }

    const [isFullScreen, setIsFullScreen] = useState(false);

    const handleFullScreenToggle = () => {
        if (!isFullScreen) {
            // Enter full-screen mode
            if (document.documentElement.requestFullscreen) {
                document.documentElement.requestFullscreen();
            } else if (document.documentElement.mozRequestFullScreen) {
                document.documentElement.mozRequestFullScreen();
            } else if (document.documentElement.webkitRequestFullscreen) {
                document.documentElement.webkitRequestFullscreen();
            } else if (document.documentElement.msRequestFullscreen) {
                document.documentElement.msRequestFullscreen();
            }
        } else {
            // Exit full-screen mode
            if (document.exitFullscreen) {
                document.exitFullscreen();
            } else if (document.mozCancelFullScreen) {
                document.mozCancelFullScreen();
            } else if (document.webkitExitFullscreen) {
                document.webkitExitFullscreen();
            } else if (document.msExitFullscreen) {
                document.msExitFullscreen();
            }
        }

        // Update the state to reflect the current full-screen status
        setIsFullScreen(!isFullScreen);
    };


    const handleSelectedItemClick = (index) => {
        // Toggle the highlighted paragraph index
        if (selectedNavBtn === index) {
            setSelectedNavBtn(-1); // Unhighlight if already highlighted
        } else {
            setSelectedNavBtn(index); // Highlight the clicked paragraph
        }

        var mcHeaderMsg;
        var url;

        switch (index) {

            case 0: url = '/dashboard'; mcHeaderMsg = 'Welcome, Cyrus Carbungco'; break;

            case 1: url = '/userrole/teachers'; mcHeaderMsg = 'Teacher'; break;
            case 3: url = '/userrole/subject'; mcHeaderMsg = 'Subject'; break;
            case 4: url = '/userrole/classSchedule'; mcHeaderMsg = 'Class Schedule'; break;
            case 5: url = '/userrole/curriculumn'; mcHeaderMsg = 'Curriculumn'; break;
            // case 5: url = '/userrole/book'; break;
            case 6: url = '/userrole/print-cor'; break;

            case 8: url = '/userrole/leave_request'; mcHeaderMsg = 'Leaves'; break;
            case 9: url = '/userrole/requests/shifting'; mcHeaderMsg = 'Course Shifting'; break;

            case 11: url = '/userrole/exam_schedule'; mcHeaderMsg = 'Exam Schedule'; break;
            case 12: url = '/userrole/requests/report_card'; mcHeaderMsg = 'Exam Master'; break;
            case 13: url = '/userrole/attendace'; mcHeaderMsg = 'Student Attendance'; break;
            case 15: url = '/userrole/books'; mcHeaderMsg = 'Books'; break;
            case 16: url = '/userrole/requests/book_request'; mcHeaderMsg = 'Library'; break;
            case 17: url = '/userrole/event'; mcHeaderMsg = 'Events'; break;
            case 18: url = '/userrole/invoice'; mcHeaderMsg = 'Fees History'; break;
            case 19: url = '/userrole/communication/mailbox/inbox'; mcHeaderMsg = 'Mailbox'; break;


            default: url = 'null'; break;
        }



        if (url !== "null") {
            navigateTo(url);
        }

        subNavsClick(index);

        setMcHeaderMsg(mcHeaderMsg);




    };

    const [sideNav, setSideNav] = useState(5);
    const [sideNavState, setSideNavState] = useState(false);

    const expandSideNav = () => {
        setSideNavState(!sideNavState);


        if (sideNav === 5) {

            setSideNav(18)
        } else {
            setSideNav(5)

        }


    }

    const sideNavHover = (op) => {

        if (!sideNavState) {
            setSideNav(op === 1 ? 18 : 5);
        }

    }

 
 
    const [showSession, setShowSession] = useState(false);
    const sessionClick = () => {

        setShowSession(!showSession);

        setShowProfile(false);
        setShowMessage(false);

    }


    const [showMessage, setShowMessage] = useState(false);
    const messageClick = () => {

        setShowMessage(!showMessage);

        setShowSession(false);
        setShowProfile(false);


    }

    const [showProfile, setShowProfile] = useState(false);
    const profileClick = () => {

        setShowProfile(!showProfile);
        setShowMessage(false);
        setShowSession(false);

    }



    return (
        <div style={{ overflow: "scroll" }}>


            <div className='portalNav'>

                <div className='logo-div'><img src={lspuLogo} className='lspu-logo' /></div>

                <div className='header-left-div'>


                    <button onClick={expandSideNav}><FontAwesomeIcon
                        className='fontIconStyle' icon={faBars} /></button>
                    <button  ><FontAwesomeIcon
                        className='fontIconStyle' icon={faExpand}
                        onClick={handleFullScreenToggle}
                    />  </button>


                </div>


                <div className='header-right-div'>
                    <button onClick={sessionClick}><FontAwesomeIcon
                        className='fontIconStyle' icon={faCalendarAlt} /></button>

                    <div className={`session-dropDown ${showSession ? 'show' : ''}`}   >

                        <header>

                            <div>
                                <FontAwesomeIcon icon={faCalendarAlt} Message /> Academic Session
                            </div>

                        </header>

                        <body >

                            <ul>
                                <li>2018-2019</li>
                                <li>2019-2020</li>
                                <li>2020-2021</li>
                                <li>2021-2022</li>
                                <li>2022-2023</li>
                                <li>2023-2024</li>
                                <li>2024-2025</li>

                            </ul>

                        </body>

                        <footer>
                        </footer>

                    </div>




                    <button onClick={messageClick}><FontAwesomeIcon
                        className='fontIconStyle' icon={faBell} /></button>


                    <div className={`message-dropDown ${showMessage ? 'show' : ''}`}   >

                        <header>

                            <div>
                                <FontAwesomeIcon icon={faRbell} Message /> Message
                            </div>

                        </header>

                        <body >

                            <span>You do not have any new Messages</span>

                        </body>

                        <footer>
                            <div> <Link
                                onClick={messageClick}
                                className='link' to='/userrole/communication/mailbox/inbox'>All Mesages  </Link>       </div>
                        </footer>

                    </div>

                    <span></span>

                    {/* <Link to='/profile'>  */}
                    <img src={defaultPhoto} style={{ height: "35px", width: "35px" }} onClick={profileClick} />
                    {/* </Link>    */}

                    <div className={`profile-dropDown ${showProfile ? 'show' : ''}`}   >

                        <header>

                            <div> <img src={defaultPhoto} style={{ height: "80px", width: "80px", borderRadius: "6px" }} /> </div>
                            <div>

                                <b>Cyrus Carbungco</b>
                                <label htmlFor="">Student</label>

                                <a href="/authentication">      <div>  <FontAwesomeIcon icon={faSignOutAlt} />    Logout   </div></a>

                            </div>


                        </header>

                        <body onClick={profileClick}>
                            <Link className='item' to="/profile">    <div> <FontAwesomeIcon icon={faUserShield} />  Profile</div></Link>
                            <Link className='item' to='/profile/password'>         <div> <FontAwesomeIcon icon={faMarsStrokeH} />  Reset Password</div></Link>
                            <Link className='item' to='/userrole/communication/mailbox/inbox'>         <div> <FontAwesomeIcon icon={faEnvelope} />  Mailbox</div></Link>
                        </body>

                        <footer>
                            <div> <a href="/authentication"> <FontAwesomeIcon icon={faSignOutAlt} />    Logout </a>  </div>
                        </footer>

                    </div>

                </div>



            </div>


            <div className='portalMain'>

                <div
                    //  className='portalSideNav'
                    // className={`portalSideNav ${sideNav===5 ? '':'expand'}`}
                    className={sideNav === 5 ? 'portalSideNav' : 'portalSideNav-Extend'}


                    // style={{ width: `${sideNav}vw`, }}

                    onMouseOver={() => sideNavHover(1)}
                    onMouseOut={() => sideNavHover(2)}
                >

                    <p className='sideHeader'>Main</p>

                    <ul className={sideNav === 18 ? 'nav-Options-Container' : 'hide-nav-container'}>

                        <li className={selectedNavBtn === 0 ? "selectedNav" : ""}
                            onClick={() => handleSelectedItemClick(0)} ><FontAwesomeIcon
                                className='fontIconStyle' icon={faTh} /> <span>Dashboard</span> </li>
                        <li className={selectedNavBtn === 1 ? "selectedNav" : ""}
                            onClick={() => handleSelectedItemClick(1)} ><FontAwesomeIcon
                                className='fontIconStyle' icon={faUsers} /> <span>Instructors</span>  </li>

                        <div className={`withSubs ${showSubNavs.academic ? 'show' : ''}`}>

                            <li className={selectedNavBtn === 2 ? "selectedNav" : ""}
                                onClick={() => handleSelectedItemClick(2)}><FontAwesomeIcon
                                    className='fontIconStyle' icon={faHome} /><span>Academic</span>
                                {selectedNavBtn === 2 ? (
                                    <i><FontAwesomeIcon icon={faMinus} /></i>
                                ) : (
                                    <i><FontAwesomeIcon icon={faPlus} /></i>
                                )}
                            </li>

                            <div className='subNavContainer'>
                                <li className={selectedNavBtn === 3 ? "selectedSubNav" : ""}
                                    onClick={() => handleSelectedItemClick(3)}> <FontAwesomeIcon
                                        className='fontIconStyle' icon={faBookReader} /><span>Subject</span> </li>
                                <li className={selectedNavBtn === 4 ? "selectedSubNav" : ""}
                                    onClick={() => handleSelectedItemClick(4)}> <FontAwesomeIcon
                                        className='fontIconStyle' icon={faDna} /><span>Class Schedule</span> </li>
                                <li className={selectedNavBtn === 5 ? "selectedSubNav" : ""}
                                    onClick={() => handleSelectedItemClick(5)}> <FontAwesomeIcon
                                        className='fontIconStyle' icon={faBookOpen} /><span>Curriculumn</span> </li>
                                <li className={selectedNavBtn === 6 ? "selectedSubNav" : ""}
                                    onClick={() => handleSelectedItemClick(6)}><FontAwesomeIcon
                                        className='fontIconStyle' icon={faBook} /><span>VIEW COR</span> </li>
                            </div>

                        </div>





                        <div className={`withSubs ${showSubNavs.request ? 'show' : ''}`}>



                            <li className={selectedNavBtn === 7 ? "selectedNav" : ""}
                                onClick={() => handleSelectedItemClick(7)}><FontAwesomeIcon
                                    className='fontIconStyle' icon={faEnvelopeOpen} /><span>Requests</span>

                                {selectedNavBtn === 7 ? (
                                    <i><FontAwesomeIcon icon={faMinus} /></i>
                                ) : (
                                    <i><FontAwesomeIcon icon={faPlus} /></i>
                                )}

                            </li>

                            <div className='subNavContainer'>
                                <li className={selectedNavBtn === 8 ? "selectedSubNav" : ""}
                                    onClick={() => handleSelectedItemClick(8)}> <FontAwesomeIcon
                                        className='fontIconStyle' icon={faFile} /><span>Leave Requests</span> </li>
                                <li className={selectedNavBtn === 9 ? "selectedSubNav" : ""}
                                    onClick={() => handleSelectedItemClick(9)}><FontAwesomeIcon
                                        className='fontIconStyle' icon={faFolder} /><span>  Shift Requests</span>   </li>
                            </div>


                        </div>






                        <div className={`withSubs ${showSubNavs.exam ? 'show' : ''}`}>


                            <li className={selectedNavBtn === 10 ? "selectedNav" : ""}
                                onClick={() => handleSelectedItemClick(10)}><FontAwesomeIcon
                                    className='fontIconStyle' icon={faBookOpen} /><span>Exam Master</span>
                                {selectedNavBtn === 10 ? (
                                    <i><FontAwesomeIcon icon={faMinus} /></i>
                                ) : (
                                    <i><FontAwesomeIcon icon={faPlus} /></i>
                                )}

                            </li>
                            <div className='subNavContainer'>
                                <li className={selectedNavBtn === 11 ? "selectedSubNav" : ""}
                                    onClick={() => handleSelectedItemClick(11)}><FontAwesomeIcon
                                        className='fontIconStyle' icon={faDna} /><span>Exam Schedule</span></li>
                                <li className={selectedNavBtn === 12 ? "selectedSubNav" : ""}
                                    onClick={() => handleSelectedItemClick(12)}>    <FontAwesomeIcon
                                        className='fontIconStyle' icon={faMarker} /><span >Report Card</span></li>
                            </div>

                        </div>

                        <li className={selectedNavBtn === 13 ? "selectedNav" : ""}
                            onClick={() => handleSelectedItemClick(13)}> <FontAwesomeIcon
                                className='fontIconStyle' icon={faChartBar} /><span>Attendance</span> </li>




                        <div className={`withSubs ${showSubNavs.library ? 'show' : ''}`}>


                            <li className={selectedNavBtn === 14 ? "selectedNav" : ""}
                                onClick={() => handleSelectedItemClick(14)}><FontAwesomeIcon
                                    className='fontIconStyle' icon={faBookBible} /><span>Library</span>
                                {selectedNavBtn === 14 ? (
                                    <i><FontAwesomeIcon icon={faMinus} /></i>
                                ) : (
                                    <i><FontAwesomeIcon icon={faPlus} /></i>
                                )}

                            </li>

                            <div className='subNavContainer'>
                                <li className={selectedNavBtn === 15 ? "selectedSubNav" : ""}
                                    onClick={() => handleSelectedItemClick(15)}> <FontAwesomeIcon
                                        className='fontIconStyle' icon={faCaretRight} /><span>Books List</span></li>
                                <li className={selectedNavBtn === 16 ? "selectedSubNav" : ""}
                                    onClick={() => handleSelectedItemClick(16)}><FontAwesomeIcon
                                        className='fontIconStyle' icon={faCaretRight} /><span>Issued Book</span></li>
                            </div>



                        </div>


                        <li className={selectedNavBtn === 17 ? "selectedNav" : ""}
                            onClick={() => handleSelectedItemClick(17)}><FontAwesomeIcon
                                className='fontIconStyle' icon={faComment} /><span>Events</span> </li>
                        <li className={selectedNavBtn === 18 ? "selectedNav" : ""}
                            onClick={() => handleSelectedItemClick(18)}>  <FontAwesomeIcon
                                className='fontIconStyle' icon={faCalculator} /><span>School Fees</span> </li>
                        <li className={selectedNavBtn === 19 ? "selectedNav" : ""}
                            style={{ marginBottom: '32px' }}
                            onClick={() => handleSelectedItemClick(19)}><FontAwesomeIcon
                                className='fontIconStyle' icon={faEnvelopeOpen} /><span>Message</span> </li>

                    </ul>




                </div>

                <div className='mainContents'>



                    <div className='mcHeader'>

                        <div style={{ color: "black" }}>
                            <a href="/dashboard"><FontAwesomeIcon icon={faHomeLgAlt} /></a>
                        </div>

                        <span> <b>{mcHeaderMsg}</b></span>


                    </div>

                    <div className='buffer'>




                    </div>

              

                    <Routes>
                    <Route path="/" element={<DashBoard />} />
                        <Route path="/dashboard" element={<DashBoard />} />
                        <Route path="/userrole/teachers" element={<Instructors />} />
                        <Route path="/userrole/subject" element={<Subject />} />
                        <Route path="/userrole/classSchedule" element={<Schedule />} />
                        <Route path="/userrole/curriculumn" element={<Curriculumn />} />
                        <Route path='/userrole/leave_request' element={<Leave />} />
                        <Route path='/userrole/requests/shifting' element={<Shift />} />
                        <Route path='/userrole/exam_schedule' element={<ExamSchedule />} />
                        <Route path='/userrole/requests/report_card' element={<ReportCard />} /> 
                        <Route path='/userrole/attendace' element={<Attendance />} />
                        <Route path='/userrole/books' element={<Books />} />
                        <Route path='/userrole/requests/book_request' element={<IssuedBook />} />
                        <Route path='/userrole/event' element={<Events />} />
                        <Route path='/userrole/invoice' element={<SchoolFess />} />
                        <Route path='/userrole/communication/mailbox/inbox' element={<Message />} />
                        <Route path='/userrole/enrollment' element={<Enrollment />} />
                        <Route path='/userrole/enrollment/next' element={<Enrollment2 />} />
                        <Route path='/userrole/enrollment/next/step' element={<Enrollment3 />} />
                        <Route path="/profile" element={<Profile />} />
                        <Route path="/profile/password" element={<ProfilePassword />} /> 
                    </Routes>


                </div>



            </div>


        </div>
    )
}

export default PortalHome