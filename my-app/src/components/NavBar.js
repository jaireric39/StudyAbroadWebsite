import React from 'react';
import { Link } from 'react-router-dom';
import SearchBar from './SearchBar';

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
                        <Link className="nav-link" to="/login">Login (will be removed)</Link>
                    </li>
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
                </ul>
                <SearchBar />
                <Link className="nav-link" to="/account">My Account</Link>
            </div>
        </nav>
    );
}

export default NavBar;