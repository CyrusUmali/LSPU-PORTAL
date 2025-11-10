import React from 'react'
import "./other.css"
import { useState } from 'react'
import Study from './study'

const Other = (props) => {


let className ="othermain";

if (props.changecolor) {
    className = 'change';
  }

    
  return (
    <div className={className}></div>
  )
}

export default Other
