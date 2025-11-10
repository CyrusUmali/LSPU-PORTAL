



import React from 'react'
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faUsers, faCopy,
    faFileExcel,
    faFileCsv,
    faFilePdf,
    faPrint,
    faColumns,
    faChevronLeft, faChevronRight, faTrash, faRefresh, faTrashAlt, faTrashCan, faMessage, faMailBulk, faEnvelope, faReply, faBell, faShareAltSquare, faShareSquare
} from '@fortawesome/free-solid-svg-icons';

import { faBell as faRBell,
 faEnvelope as faREnvelope ,
faTrashAlt as faRTrashAlt  } from '@fortawesome/free-regular-svg-icons';
 

import "./css/message.css"

function Message() {

    const [active, setActive] = useState(1);
    const [headerM, setHeaderM] = useState(
        <div>   <FontAwesomeIcon icon={faREnvelope} />        <span>Inbox</span> </div>);



    const CategClick = (e) => {

        setActive(e);

        var headerMail;

        switch (e) {

            case 1: headerMail =
                <div>
                    <FontAwesomeIcon icon={faREnvelope} />        <span>Inbox</span>
                </div>;
                break;
            case 2: headerMail =
                <div>
                    <FontAwesomeIcon icon={faShareSquare} />        <span>Sent</span>
                </div>;
                break;
            case 3: headerMail =
             <div>
            <FontAwesomeIcon icon={faRBell} />        <span>Important</span>
        </div>;
        break;
            case 4: headerMail = 
            <div>
            <FontAwesomeIcon icon={faRTrashAlt} />        <span>Trash</span>
        </div>;

        }

        setHeaderM(headerMail);

    }


    return (
        <div  className='message-main-cont' >


            <div className='mailbox-folder-container'>

                <header className='mailbox-folder-header' >

                    <div>

                        {/* <FontAwesomeIcon icon={faUsers} /> */}
                        Mailbox Folder

                    </div>


                </header>

                {/* className={`mailbox-folders ${active[1] ? 'show' : ''}`} */}
                <div className='mailbox-folder-body'>

                    <div className='mail-compose-btn'> <FontAwesomeIcon icon={faEnvelope} />   Compose</div>

                    <div className={`mailbox-folders ${active === 1 ? 'show' : ''}`} onClick={() => CategClick(1)}>
                        <div> <FontAwesomeIcon icon={faREnvelope}
                            style={{

                            }} /><span>Inbox</span></div>
                        <span className='mailbox-count'>6</span>
                    </div>

                    <div className={`mailbox-folders ${active === 2 ? 'show' : ''}`} onClick={() => CategClick(2)}>
                        <div ><FontAwesomeIcon icon={faShareSquare}
                            style={{

                            }} /><span>Sent</span></div>
                        <span className='mailbox-count'>6</span>
                    </div>

                    <div className={`mailbox-folders ${active === 3 ? 'show' : ''}`} onClick={() => CategClick(3)}>
                        <div><FontAwesomeIcon icon={faRBell}
                            style={{

                            }} /><span  >Important</span></div>
                    </div>

                    <div className={`mailbox-folders ${active === 4 ? 'show' : ''}`} onClick={() => CategClick(4)}>
                        <div><FontAwesomeIcon icon={faRTrashAlt}
                            style={{
                                color: "gray"
                            }} /><span  >Trash</span></div>
                    </div>

                </div>


            </div>


            <div className='message-list-container'>

                <header className='message-header' >

                    <div>

                        {/* <FontAwesomeIcon icon={faUsers} /> */}
                        {headerM}
                    </div>

                    <div style={{ position: "absolute", right: "10px", gap: "10px", display: "flex" }}>
                        <FontAwesomeIcon icon={faRefresh}
                            style={{
                                color: "dimgrey"
                                , backgroundColor: "lightgray",
                                height: "18px", width: "18px",
                                padding: "5px", borderRadius: "4px"
                            }} />


                        <FontAwesomeIcon icon={faTrashCan}
                            style={{
                                color: "white"
                                , backgroundColor: "red",
                                height: "18px", width: "18px",
                                padding: "5px", borderRadius: "4px"
                            }}
                        />
                    </div>

                </header>



                <div className='tools'>
                    <div className='message-toolbar'>

                        <button><FontAwesomeIcon icon={faCopy} /> {/* Copy */}</button>
                        <button> <FontAwesomeIcon icon={faFileExcel} /> {/* Excel */}</button>
                        <button> <FontAwesomeIcon icon={faFileCsv} /> {/* CSV */}</button>
                        <button>  <FontAwesomeIcon icon={faFilePdf} /> {/* PDF */}</button>
                        <button><FontAwesomeIcon icon={faPrint} /> {/* Print */}</button>
                        <button> <FontAwesomeIcon icon={faColumns} /> {/* Columns */}</button>



                    </div>

                    <div className='message-searchbar-cont'>
                        <input className='message-searchbar' type="search" placeholder="Search..." />
                    </div>



                </div>


                <div class="message-table">


                    {active === 1 ? (


                        <table className='message-table-style'>
                            <thead className='message-table-header'>
                                <tr  >
                                    <th><input type="checkbox" /></th>
                                    <th    >Sender</th>
                                    <th  >Subjects</th>
                                    <th >Message</th>
                                    <th   >Time</th>
                                </tr>
                            </thead>

                            <tbody>

                                <tr className='message-table-body'  >

                                    <td><input type="checkbox" /></td>
                                    <td> <FontAwesomeIcon icon={faBell} style={{color:"goldenrod"}}/> System</td>
                                    <td>Enrollment Approved?!</td>
                                    <td>Congratulations!Your application for enrollment has been ...</td>
                                    <td>08/18/2023</td>

                                </tr>

                                <tr className='message-table-body'  >

                                    <td><input type="checkbox" /></td>
                                    <td> <FontAwesomeIcon icon={faBell} style={{color:"goldenrod"}}/> System</td>
                                    <td>Enrollment Approved?!</td>
                                    <td>Congratulations!Your application for enrollment has been ...</td>
                                    <td>02/01/2023</td>

                                </tr>

                            </tbody>

                        </table>

                    ) : (null)}

                    {/* */}


                    {active === 2 ? (

                        <table className='message-table-style'>
                            <thead className='message-table-header'>
                                <tr  >
                                    <th><input type="checkbox" /></th>
                                    <th    >Reciever</th>
                                    <th  >Subjects</th>
                                    <th >Message</th>
                                    <th   >Time</th>
                                </tr>
                            </thead>

                            <tbody>

                                <tr className='message-table-body'  >

                                    <td colSpan='5'
                                        style={{
                                            textAlign: "center", padding: "50px", borderRadius: "12px"
                                        }}

                                    > No data available in table</td>


                                </tr>



                            </tbody>

                        </table>

                    ) : (null)}

                    {/*  */}


                    {active === 3 ? (

                        <table className='message-table-style'>
                            <thead className='message-table-header'>
                                <tr  >
                                    <th>#</th>
                                    <th    >Type</th>
                                    <th  >Sender/Receiver</th>
                                    <th >Subjects</th>
                                    <th   >Message</th>
                                    <th   >Time</th>
                                </tr>
                            </thead>

                            <tbody>

                                <tr className='message-table-body'  >

                                    <td>1</td>
                                    <td> <FontAwesomeIcon icon={faShareSquare} /> </td>
                                    <td>System</td>
                                    <td>Enrollment Approved?!</td>
                                    <td>Congratulations!Your application for enrollment has been ...</td>
                                    <td>08/18/2023</td>

                                </tr>

                                <tr className='message-table-body'  >

                                    <td>2</td>
                                    <td> <FontAwesomeIcon icon={faShareSquare} /> </td>
                                    <td>System</td>
                                    <td>Enrollment Approved?!</td>
                                    <td>Congratulations!Your application for enrollment has been ...</td>
                                    <td>02/01/2023</td>

                                </tr>

                            </tbody>

                        </table>

                    ) : (null)}


                    {active === 4 ? (

                        <table className='message-table-style'>
                            <thead className='message-table-header'>
                                <tr  >
                                    <th><input type="checkbox" /></th>
                                    <th    >Reciever</th>
                                    <th  >Subjects</th>
                                    <th >Message</th>
                                    <th   >Time</th>
                                </tr>
                            </thead>

                            <tbody>

                                <tr className='message-table-body'  >

                                    <td colSpan='5'
                                        style={{
                                            textAlign: "center", padding: "50px", borderRadius: "12px"
                                        }}

                                    > No data available in table</td>


                                </tr>



                            </tbody>

                        </table>

                    ) : (null)}

                </div>



                <div style={{
                    paddingBottom: "25px",
                    paddingTop: "25px"
                }} >

                    <div className='message-footer' >

                        <ul className='message-page-ctrl'>

                            <li><FontAwesomeIcon icon={faChevronLeft} /></li>

                            <li> 1 </li>
                            <li><FontAwesomeIcon icon={faChevronRight} /> </li>

                        </ul>


                    </div>


                </div>




            </div>




        </div>
    )
}

export default Message