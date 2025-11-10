
import React from 'react'
import "./css/portalAuth.css"
import { useNavigate } from 'react-router-dom';
import { BrowserRouter as Router, Route, Routes, Link, } from "react-router-dom"; 
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faLinkedinIn, faTwitter, faYoutube } from '@fortawesome/free-brands-svg-icons';
import { faFingerprint, faLongArrowAltLeft, faUnlockAlt } from '@fortawesome/free-solid-svg-icons';
import { faPaperPlane } from '@fortawesome/free-regular-svg-icons';
import { useState, useEffect } from 'react';
import logo from "./css/lspu-logo.png";

import PortalHome from './portalHome';



function PortalAuth() { 
    const [showPortal, setShowPortal] = useState(false);
    const [showForm, setShowForm] = useState(true);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const currentUrl = window.location.href;
        const loginUrl = 'http://localhost:3000/authentication';
        const forgotUrl = 'http://localhost:3000/authentication/forgot';

        setShowForm(currentUrl === loginUrl);
        setShowPortal(currentUrl !== loginUrl && currentUrl !== forgotUrl);
        setLoading(false);
       
    }, [ ]);
 

    const returnClick = () => {

        const currentUrl = window.location.href;


        console.log('Current URL:', currentUrl);
        setShowForm(false);


    }

    const loginClick = () => {


        setShowPortal(true);
        window.location.href = 'http://localhost:3000/dashboard';

    }

    if (loading) {
        return null;  
    }

 
 
    return (

       

        <div >

            {showPortal ? (
                <PortalHome />


            ) : (null)}



            {!showPortal ? (

                <div className={showPortal ? 'portal-auth-cont-hide':'portal-auth-cont'}>

                    <div className='portal-auth-main'>

                        <div className='auth-welcome'>

                            <div className='auth-welcome-bgc'>




                            </div>

                            <h3>WELCOME TO

                                <span></span>
                            </h3>


                            <div>
                                <img src={logo} style={{ height: "60px", width: "60px" }} />
                            </div>

                            {showForm ? (
                                <div>

                                    <h3>LSPU ONLINE

                                        <span></span>
                                    </h3>

                                </div>

                            ) : (null)}


                            {!showForm ? (

                                <div className='redirect-links'>


                                    <span>   <FontAwesomeIcon icon={faFacebookF} /></span>
                                    <span>    <FontAwesomeIcon icon={faTwitter} /></span>
                                    <span>     <FontAwesomeIcon icon={faLinkedinIn} /></span>
                                    <span>      <FontAwesomeIcon icon={faYoutube} />  </span>


                                </div>

                            ) : (null)}




                        </div>

                        <div className='auth-signIn'>

                            <div className='auth-signArea'>



                                <div  >
                                    <img src={logo} style={{ height: "60px", width: "60px" }} />
                                </div>

                                <h3>LSPU</h3>


                                {showForm ? (

                                    <div className='auth-form'>
                                        <input type="text" placeholder='Username' />
                                        <input type="text" placeholder='Password' />

                                        <div className='auth-remember'>

                                            <div  >  <input type="checkbox" style={{ color: "red", backgroundColor: "red" }} />
                                                <label ><b>Remember</b></label></div>

                                            <a href="http://localhost:3000/authentication/forgot" style={{ color: "#444" }}  >Forgot Password?</a>

                                        </div>

                                        <div>

                                            <button onClick={loginClick}>  Login </button>

                                        </div>

                                        <div style={{
                                            width: "100%",
                                            textAlign: "center"

                                        }}>
                                            <label style={{ color: "#444" }} >© 2020 Laguna State Polytechnic University - Developed by NETLINK, Inc.</label>

                                        </div>

                                    </div>

                                ) : (null)}



                                {!showForm ? (

                                    <div className='auth-form-2'>

                                        <div className='forgot-header'>

                                            <b>   <FontAwesomeIcon icon={faFingerprint} />Password Restoration </b>

                                            <label  >
                                                Enter your username and you will receive reset instructions to your registered email.</label>

                                        </div>

                                        <div className='input'>

                                            <span>   <FontAwesomeIcon icon={faUnlockAlt} /> </span>
                                            <input type="text" placeholder='Username' />

                                        </div>

                                        <div className='forgot-btn'>
                                            <button> <span> <FontAwesomeIcon icon={faPaperPlane} /> </span> Forgot</button>

                                        </div>

                                        <div className='return' onClick={returnClick}>

                                            <a href="http://localhost:3000/authentication" > <FontAwesomeIcon icon={faLongArrowAltLeft} /> Back To Login</a>


                                        </div>

                                        <div className='copyright'>
                                            <label htmlFor="">© 2020 Laguna State Polytechnic University -
                                                Developed by NETLINK, Inc.</label>
                                        </div>


                                    </div>

                                ) : (null)}



                            </div>


                        </div>


                    </div>


                </div>

            ) : (null)}





        </div>


    )
}

export default PortalAuth