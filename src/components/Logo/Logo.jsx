import React from "react";
import Tilt from 'react-parallax-tilt';
import './Logo.css';
import brain from './brain.png'

const Logo = () => {
    return (
      <div className="ma4 mt0">
        <Tilt className="Tilt br2 shadow-2" style={{height: 150, width: 150}}>
          <img className="Tilt-inner pa3" src={brain} alt="brain" style={{paddingTop: '5px'}}/>
        </Tilt>
      </div>
    );
}

export default Logo;