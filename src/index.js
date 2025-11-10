import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter as Router } from 'react-router-dom';
import './index.css'  
import PortalAuth from './Study/PORTRAL/portalAuth';   
ReactDOM.render(
  <Router>
    <React.StrictMode>

    
      <PortalAuth/>
  

    </React.StrictMode>
  </Router>,
  document.getElementById('root')
);
 