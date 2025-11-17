import React from 'react';
import img1 from '../../assets/Images/img.jpg'
import {link} from 'react-router-dom'
import './Header.css'

    const Header =() => {
        return(
            <div>
                <div className="header">
                    <div className="header-logo">
                        <img src={img1}alt="" />
                        </div>
                        <div className="navbar">
                            <link to="/">Home</link>
                            <link to="/about">About</link>
                            <link to="/blog">Blog</link>
                            <link to="/contact">Contact</link>
                            <link to="/services">Service</link>
                        </div>
                     </div>
                 </div>
             
                             
        )
    }

export default Header;