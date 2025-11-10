import React from 'react'

import "./css/profile.css"
import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBirthdayCake, faGraduationCap, faHome, faPerson, faPhoneVolume, faPlusCircle, faSchool, faUser, faUserEdit } from '@fortawesome/free-solid-svg-icons'
import defaultPhoto from './/css/defualtPhoto.png'
import { faEnvelope as faRenvelope} from '@fortawesome/free-regular-svg-icons'
function Profile() {

    const [showBody, setShowBody] = useState([false, false, false])


    const showBodyClick = (op) => {

        setShowBody((prev) => {
            const newStates = [...prev];
            newStates[op] = !newStates[op];
            return newStates;
        });
        console.log("working")
    }

    return (
        <div>

            <div className='profile-container'>

                <div className='profileHead'>

                    <div className='imgHolder'>

                        <img src={defaultPhoto} style={{ height: "330px", width: "330px" }} />

                    </div>

                    <div className='infos'>

                        <h3>Cyrus Carbungco</h3>
                        <label htmlFor="" style={{paddingBottom:"10px"}}>College Student</label>

                        <div> <i  className='iconHolder'> </i>
                        <FontAwesomeIcon className='icon' icon={faUser}
                        label='Guardian Name' />
                        <span>Laarni Carbungco</span> </div>

                        <div> <i  className='iconHolder'> </i>
                        <FontAwesomeIcon className='icon' icon={faBirthdayCake} />
                        <span>07/31/2003</span> </div>

                        <div> <i  className='iconHolder'> </i>
                        <FontAwesomeIcon className='icon' icon={faSchool} />
                        <span>Bachelor of Science in Information Technology</span> </div>

                        <div> <i  className='iconHolder'> </i>
                        <FontAwesomeIcon className='icon' icon={faPhoneVolume} />
                        <span>09762320527</span> </div>

                        <div> <i  className='iconHolder'> </i>
                        <FontAwesomeIcon className='icon' icon={faRenvelope} />
                        <span>108364090049@r4a-2.deped.gov.ph</span> </div>

                        <div> <i  className='iconHolder'> </i>
                        <FontAwesomeIcon className='icon' icon={faHome} />
                        <span> 053 Avenue Paule 1 Rizal, Laguna 4003</span> </div>
 

                    </div>

                </div>

                <div className='profile-panelGroup'>

                    <div>

                        <header onClick={() => showBodyClick(1)}> <FontAwesomeIcon icon={faUserEdit} />
                            Basic Details</header>

                        <body className={`panel-body ${showBody[1] ? 'show' : ''}`}>

                            <h3> <div> <FontAwesomeIcon icon={faSchool} />  Academic Details</div>  <span></span></h3>

                            <div className='panel-row'>
                                <div  >

                                    <label htmlFor="">Academic Year <span>*</span></label>


                                    <select className='select-itemX' >
                                        <option value="" selected=''>Select Branch</option>
                                        <option value="1">SANTA CRUZ</option>
                                        <option value="2">SINILOAN</option>
                                    </select>


                                </div>

                                <div>

                                    <label htmlFor="">Student Number</label>
                                    <input type="text" placeholder='0322-1935' className='select-itemX' />

                                </div>

                                <div>

                                    <label htmlFor="">LRN </label>
                                    <input className='select-itemY' type="text" placeholder='108364090049' />

                                </div>


                                <div>

                                    <label htmlFor="">Admission Date </label>
                                    <input className='select-itemX' type="text" placeholder='2022-08-22' />

                                </div>

                            </div>


                            <div className='panel-row'>
                                <div className='trdwidth'>

                                    <label htmlFor="">Branch<span>*</span></label>
                                    <select placeholder='Select a branch' className='select-itemX'>

                                        <option value="1">2018-2019</option>

                                    </select>

                                </div>

                                <div className='trdwidth' >

                                    <label htmlFor="">Satellite <span>*</span></label>
                                    <select placeholder='Select a branch' className='select-itemX'>

                                        <option value="1">Main Campus</option>

                                    </select>

                                </div>






                            </div>


                            <div className='panel-row'>
                                <div className='halfwidth'>

                                    <label htmlFor="">College<span>*</span></label>
                                    <select placeholder='Select a branch' className='select-itemX'>

                                        <option value="1">College of Computer Studies</option>

                                    </select>

                                </div>

                                <div className='trdwidth'>

                                    <label htmlFor="">Course <span>*</span></label>
                                    <select placeholder='Select a branch' className='select-itemX'>

                                        <option value="1">Bachelor of Science in Information Technology</option>

                                    </select>

                                </div>






                            </div>

                            <div className='panel-row'>
                                <div className='trdwidth'>

                                    <label htmlFor="">Year Level<span>*</span></label>
                                    <select placeholder='Select a branch' className='select-itemX'>

                                        <option value="1">Second Year</option>

                                    </select>

                                </div>

                                <div className='trdwidth'>

                                    <label htmlFor="">Semester <span>*</span></label>
                                    <select placeholder='Select a branch' className='select-itemX'>

                                        <option value="1">Second (2nd) Semester</option>

                                    </select>

                                </div>

                                <div className='trdwidth'>

                                    <label htmlFor="">Section <span>*</span></label>
                                    <select placeholder='Select a branch' className='select-itemX'>

                                        <option value="1">BS INFO 2A</option>

                                    </select>

                                </div>




                            </div>


                            <h3> <div> <FontAwesomeIcon icon={faSchool} /> Personal Inforrmation</div>  <span></span></h3>

                            <div className='panel-row'>

                                <div className='trdwidth'>

                                    <label htmlFor="">First Name<span>*</span></label>
                                    <div className='input-group'>
                                        <span> <FontAwesomeIcon icon={faGraduationCap} /> </span>
                                        <input type="text" placeholder='Cyrus' />
                                    </div>
                                </div>



                                <div className='trdwidth'>

                                    <label htmlFor="">Last Name<span>*</span>  </label>
                                    <div className='input-group'>
                                        <span> <FontAwesomeIcon icon={faGraduationCap} /> </span>
                                        <input type="text" placeholder='Carbungco' />
                                    </div>
                                </div>


                                <div className='trdwidth' >

                                    <label htmlFor="">Middle Name </label>
                                    <div className='input-group'>
                                        <span> <FontAwesomeIcon icon={faGraduationCap} /> </span>
                                        <input type="text" placeholder='Umali' />
                                    </div>
                                </div>

                            </div>

                            <div className='panel-row'>

                                <div className='trdwidth'>

                                    <label htmlFor="">Extension Name </label>

                                    <div className='input-group'>
                                        <span> <FontAwesomeIcon icon={faGraduationCap} /> </span>
                                        <input type="text" />
                                    </div>
                                </div>

                            </div>


                            <div className='panel-row'>


                                <div className='trdwidth'>

                                    <label htmlFor="">Mobile No.<span>*</span></label>
                                    <div className='input-group' style={{ backgroundColor: "white" }}>
                                        <span> <FontAwesomeIcon icon={faPhoneVolume} /> </span>
                                        <input type="text" placeholder='09762917562' />
                                    </div>
                                </div>



                                <div className='trdwidth'>

                                    <label htmlFor="">Email <span>*</span> </label>
                                    <div className='input-group' style={{ backgroundColor: "white" }}>
                                        <span> <FontAwesomeIcon icon={faRenvelope} /> </span>
                                        <input type="text" placeholder='108364090049@r4a-2.deped.gov.ph' />
                                    </div>
                                </div>


                                <div className='trdwidth'>

                                    <label htmlFor="">Sex</label>

                                    <select style={{ backgroundColor: "white" }} className='select-itemY'>
                                        <option value="1" selected=''>Male</option>
                                        <option value="2"  >Female</option>
                                    </select>


                                </div>

                            </div>


                            <div className='panel-row'>


                                <div className='halfwidth'>

                                    <label htmlFor="">Blood Group</label>

                                    <select className='select-itemY' >
                                        <option value="" selected=''>Select</option>
                                        <option value="1"  >Female</option>
                                    </select>

                                </div>



                                <div className='halfwidth'>

                                    <label htmlFor="">Birthday <span>*</span> </label>
                                    <div className='input-group' style={{ backgroundColor: "white" }}>
                                        <span style={{ backgroundColor: "#eee" }}> <FontAwesomeIcon icon={faBirthdayCake} /> </span>
                                        <input type="text" placeholder='07/31/2003' />
                                    </div>
                                </div>




                            </div>


                            <h3> <div> <FontAwesomeIcon icon={faSchool} /> Complete Address</div>  <span></span></h3>



                            <div className='panel-row'>


                                <div className='halfwidth'>

                                    <label htmlFor="">House Number</label>

                                    <input type="text" placeholder='053' className='select-itemY' />

                                </div>



                                <div className='halfwidth'>

                                    <label htmlFor="">Street </label>

                                    <input type="text" placeholder='Avenue' className='select-itemY' />

                                </div>







                            </div>

                            <div className='panel-row'> 

                                <div className='halfwidth'>

                                    <label htmlFor="">Barangay <span>*</span></label>

                                    <input type="text" placeholder='Paule 1' className='select-itemY' />

                                </div>



                                <div className='halfwidth'>

                                    <label htmlFor="">City/Municipality <span>*</span> </label>

                                    <input type="text" placeholder='Rizal' className='select-itemY' />

                                </div>

                            </div>

                            <div className='panel-row'>

                                <div className='halfwidth'>

                                    <label htmlFor="">Province <span>*</span></label>

                                    <input type="text" placeholder='Laguna' className='select-itemY' />

                                </div>



                                <div className='halfwidth'>

                                    <label htmlFor="">Zip Code <span>*</span> </label>

                                    <input type="text" placeholder='4003' className='select-itemY' />

                                </div>

                            </div>


                            <h3> <div> <FontAwesomeIcon icon={faSchool} /> Other Information</div>  <span></span></h3>



                            <div className='panel-row'>


                                <div className='halfwidth'>

                                    <label htmlFor="">House NumberDSWD Household No. <span>*</span></label>

                                    <input type="text" placeholder='053' className='select-itemY' />

                                </div>



                                <div className='halfwidth'>

                                    <label htmlFor="">Household Per Capita Income <span>*</span> </label>

                                    <input type="text" placeholder='3000' className='select-itemY' />

                                </div>







                            </div>

                            <div className='panel-row'>

                                <div className='halfwidth'>

                                    <label htmlFor="">Disability <span>*</span></label>

                                    <input type="text" placeholder='none' className='select-itemY' />

                                </div>



                                <div className='halfwidth'>

                                    <label htmlFor="">No.of Siblings<span>*</span> </label>

                                    <input type="text" placeholder='2' className='select-itemY' />

                                </div>

                            </div>

                            <div style={{ fontSize: '10px', color: "#999" }}>
                                indicate <b>None</b>  if no disability
                            </div>


                            <div className='footer'>

                                <button>Update </button>


                            </div>

                        </body>






                        <header onClick={() => showBodyClick(2)}> <FontAwesomeIcon icon={faUserEdit} />
                            Personal Information</header>

                        <body className={`panel-body ${showBody[2] ? 'show' : ''}`}>




                            <div className='panel-row' style={{ gap: '0px',flexDirection:'row'  }}>

                                <div className='inputLabel'>

                                    <label htmlFor="">Guardian Name <span>*</span></label>



                                </div>



                                <div className='inputArea'>

                                    <input type="text" placeholder='Laarni Carbungco' className='select-itemY' />

                                </div>

                            </div>

                            <div className='panel-row' style={{ gap: '0px',flexDirection:'row'  }}>
                                <div className='inputLabel'>

                                    <label htmlFor="">Relation <span>*</span></label>



                                </div>



                                <div className='inputArea' style={{ backgroundColor: "#eee" }}>

                                    <input type="text" placeholder='Parent' className='select-itemY' />

                                </div>

                            </div>


                            <div className='panel-row' style={{ gap: '0px',flexDirection:'row'  }}>

                                <div className='inputLabel'>

                                    <label htmlFor="">Guardian Email <span>*</span></label>



                                </div>



                                <div className='inputArea'>

                                    <input type="text" placeholder='' className='select-itemY' />

                                </div>

                            </div>

                            <div className='panel-row' style={{ gap: '0px',flexDirection:'row'  }}>

                                <div className='inputLabel'>

                                    <label htmlFor="">Guardian Address <span>*</span></label>



                                </div>



                                <div className='inputArea' style={{ backgroundColor: "#eee" }}>

                                    <input type="text" placeholder='' className='select-itemY' />

                                </div>

                            </div>

                            <div className='panel-row' style={{ gap: '0px',flexDirection:'row'  }}>

                                <div className='inputLabel'>

                                    <label htmlFor="">Father Name<span>*</span></label>



                                </div>



                                <div className='inputArea'>

                                    <label htmlFor="">First Name</label>
                                    <input type="text" placeholder='Elizer' className='select-itemY' />

                                    <label htmlFor="">Middle Name</label>
                                    <input type="text" placeholder='Carpena' className='select-itemY' />

                                    <label htmlFor="">Last Name</label>
                                    <input type="text" placeholder='Carbungco' className='select-itemY' />

                                </div>

                            </div>

                            <div className='panel-row' style={{ gap: '0px',flexDirection:'row',marginBottom:'20px'  }}>

                                <div className='inputLabel'>

                                    <label htmlFor="">Father Name<span>*</span></label>



                                </div>



                                <div className='inputArea' style={{ backgroundColor: '#eee' }}>

                                    <label htmlFor="">First Name</label>
                                    <input type="text" placeholder='Laarni' className='select-itemY' />

                                    <label htmlFor="">Middle Name</label>
                                    <input type="text" placeholder='Umali' className='select-itemY' />

                                    <label htmlFor="">Last Name</label>
                                    <input type="text" placeholder='Carbungco' className='select-itemY' />

                                </div>

                            </div>





                            <div className='footer'>

                                <button>Update </button>


                            </div>

                        </body>


                        <header onClick={() => showBodyClick(3)}> <FontAwesomeIcon icon={faUserEdit} />
                            Add Documents</header>

  

                            <body className={`panel-body ${showBody[3] ? 'show' : ''}`}>


                                <div className='add-document-btn'>

                                    <button> <FontAwesomeIcon icon={faPlusCircle} />Add Document </button>

                                </div>

                                <table >

                                    <thead>

                                        <th>#</th>
                                        <th>Title</th>
                                        <th>Document Type</th>
                                        <th>File</th>
                                        <th>Remarks</th>
                                        <th>Created At</th>
                                        <th>Actions</th>


                                    </thead>

                                    <tbody>
                                        <td colSpan={7}>
                                            No Information Available
                                        </td>
                                    </tbody>

                                </table>


                            </body>

                      


                    </div>




                </div>


            </div>

        </div>
    )
}

export default Profile