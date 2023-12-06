import React from 'react';
import { Link } from 'react-router-dom';
import SearchBar from './SearchBar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons';

function NavBar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <Link className="navbar-brand" to="/">Study Abroad Platform</Link>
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
                        <Link className="nav-link" to="/blog">Blog</Link>
                    </li>
                </ul>
                <SearchBar />
                {/* <Link className="nav-link" to="/account">My Account</Link> */}
                <Link to="/account" className="btn btn-secondary" style={{ background: 'none', border: 'none' }}>
                    <FontAwesomeIcon icon={faUser} style={{ marginLeft: '10px' }} />
                </Link>
            </div>
        </nav>
    );
}

export default NavBar;


// import React from 'react';
// import { Link } from 'react-router-dom';
// import SearchBar from './SearchBar';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faUser } from '@fortawesome/free-solid-svg-icons';

// function NavBar() {
//     return (
//         <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
//             <Link className="navbar-brand" to="/">Study Abroad Platform</Link>
//             <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
//                 <span className="navbar-toggler-icon"></span>
//             </button>
//             <div className="collapse navbar-collapse" id="navbarNav">
//                 <ul className="navbar-nav mr-auto">
//                     <li className="nav-item">
//                         <Link className="nav-link" to="/login">Login (will be removed)</Link>
//                     </li>
//                     <li className="nav-item">
//                         <Link className="nav-link" to="/profiles">Profiles</Link>
//                     </li>
//                     <li className="nav-item">
//                         <Link className="nav-link" to="/programs">Programs</Link>
//                     </li>
//                     <li className="nav-item">
//                         <Link className="nav-link" to="/blog">Blog</Link>
//                     </li>
//                 </ul>
//                 <SearchBar />
//                 <Link to="/account" className="btn btn-secondary">
//                     <FontAwesomeIcon icon={faUser} style={{ marginRight: '5px' }} />
                    
//                 </Link>
//                 {/* <Link className="nav-link" to="/account">My Account</Link> */}
//             </div>
//         </nav>
//     );
// }

// export default NavBar;