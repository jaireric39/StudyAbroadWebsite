import React from 'react';
import { Link } from 'react-router-dom';

function NavBar() {
    const navStyle = {
        listStyleType: 'none',
        margin: 0,
        padding: 0,
        overflow: 'hidden',
        backgroundColor: '#333',
    };

    const linkStyle = {
        float: 'left',
        display: 'block',
        color: 'white',
        textAlign: 'center',
        padding: '14px 16px',
        textDecoration: 'none',
    };

    return (
        <nav>
            <ul style={navStyle}>
                <li style={linkStyle}><Link to="/" style={linkStyle}>Home</Link></li>
                <li style={linkStyle}><Link to="/profiles" style={linkStyle}>Profiles</Link></li>
                <li style={linkStyle}><Link to="/programs" style={linkStyle}>Programs</Link></li>
                <li style={linkStyle}><Link to="/blog" style={linkStyle}>Blog</Link></li>
            </ul>
        </nav>
    );
}

export default NavBar;
