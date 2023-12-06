import React, { useState } from 'react';
import NavBar from '../components/NavBar';
import { Link } from 'react-router-dom';


function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    // const [firstName, setFirstName] = useState('');
    // const [lastName, setLastName] = useState('');
    // const [role, setRole] = useState('');
    // const [department, setDepartment] = useState('');
    // const [courses, setCourses] = useState('');
    // const [phoneNumber, setPhoneNumber] = useState('');
    // const [interestArea, setInterestArea] = useState('');
    // const [email, setEmail] = useState('');
    const [isNewAccount, setIsNewAccount] = useState(false);

    const handleLogin = () => {
        // Login logic

        // if (isNewAccount) {
        //     // new account creation
        //     console.log(`Creating new account with the following details:
        //         Username: ${username}
        //         Password: ${password}
        //         First Name: ${firstName}
        //         Last Name: ${lastName}
        //         Role: ${role}
        //         Department: ${department}
        //         Courses: ${courses}
        //         Phone Number: ${phoneNumber}
        //         Interest Area: ${interestArea}
        //         Email: ${email}`);
        // } else {
            // existing user login
            console.log(`Logging in with username: ${username} and password: ${password}`);
    // }        // logic to send data to your server for authentication!!
    };

    return (
        <div>
            <NavBar />
            <h1 className="text-center my-4">{isNewAccount ? 'Create Account' : 'Login'}</h1>

            {/* login form */}
            <div className="container">
                <form>
                    <div className="mb-3">
                        <label htmlFor="username" className="form-label">Username</label>
                        <input
                            type="text"
                            className="form-control"
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="password" className="form-label">Password</label>
                        <input
                            type="password"
                            className="form-control"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <Link to={`/create-account`}>Create new account</Link>

                    {/* redirect to create account page for new account creation */}
                    {isNewAccount}

                    <div className="mb-3 form-check">
                    </div>
                    <button type="button" className="btn btn-primary" onClick={handleLogin}>
                        {isNewAccount ? 'Create Account' : 'Login'}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default LoginPage;


