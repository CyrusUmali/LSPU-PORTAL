import React from 'react'

import './css/profile.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faKey, faUnlockAlt } from '@fortawesome/free-solid-svg-icons'

function ProfilePassword() {
    return (
        <div>

            <div className='password-Container'>

                <header>
                    <div> <FontAwesomeIcon icon={faUnlockAlt} /> Change Password </div>
                </header>

                <body>

                    <div className='password-body-cont'>

                        <div className='row'>

                            <div className='label'> Current Password <span>*</span></div>

                            <div className='input-div'>
                                <input type="text" name="" id="" />
                                <span>The Current Password field is required.</span>
                            </div>

                        </div>


                        <div className='row'>

                            <div className='label'> New Password <span>*</span></div>

                            <div className='input-div'>
                                <input type="text" name="" id="" />
                                <span>The Current Password field is required.</span>
                            </div>

                        </div>


                        <div className='row'>

                            <div className='label'> Confirm Password <span>*</span></div>

                            <div className='input-div'>
                                <input type="text" name="" id="" />
                                <span>The Current Password field is required.</span>
                            </div>

                        </div>

                    </div>

                </body>

                <footer>
                    <div  >  </div>
                    <button><i> <FontAwesomeIcon icon={faKey} />Update </i></button>
                </footer>


            </div>



        </div>
    )
}

export default ProfilePassword