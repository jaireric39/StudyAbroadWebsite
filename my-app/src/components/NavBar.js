import React from 'react';
import { Link } from 'react-router-dom';
import SearchBar from './SearchBar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons';


function NavBar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

            <Link className="navbar-brand" to="/">Faculty Abroad Connect</Link>
            <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav mr-auto">
                    <li className="nav-item">
                        <Link className="nav-link" to="/profiles">Profiles</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/programs">Programs</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/recommendations">Recommendations</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/user-engagement">User Engagement</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/blog">Blog</Link>
                    </li>
                    {/* <li className="nav-item">
                        <Link className="nav-link" to="/create-account">Create Profile</Link>
                    </li> */}
                </ul>
                <SearchBar />
                {/* <Link className="nav-link" to="/account">My Account</Link>  */}
                <Link to="/create-account" className="btn btn-secondary" style={{ background: 'none', border: 'none' }}>
                    <FontAwesomeIcon icon={faUser} style={{ marginLeft: '10px' }} />
                </Link>
            </div>
        </nav>
    );
}

export default NavBar;

