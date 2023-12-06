import React, { useState } from 'react';
import NavBar from '../components/NavBar';

function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [role, setRole] = useState('');
    const [department, setDepartment] = useState('');
    const [courses, setCourses] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [interestArea, setInterestArea] = useState('');
    const [email, setEmail] = useState('');
    const [isNewAccount, setIsNewAccount] = useState(false);

    const handleLogin = () => {
        // Login logic

        if (isNewAccount) {
            // New account creation
            console.log(`Creating new account with the following details:
                Username: ${username}
                Password: ${password}
                First Name: ${firstName}
                Last Name: ${lastName}
                Role: ${role}
                Department: ${department}
                Courses: ${courses}
                Phone Number: ${phoneNumber}
                Interest Area: ${interestArea}
                Email: ${email}`);
        } else {
            // Existing user login
            console.log(`Logging in with username: ${username} and password: ${password}`);
        }

        // Logic to send data to your server for authentication
    };

    return (
        <div>
            <NavBar />
            <h1 className="text-center my-4">{isNewAccount ? 'Create Account' : 'Login'}</h1>

            {/* Login or Create Account form */}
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

                    {/* Additional fields for new account creation */}
                    {isNewAccount && (
                        <div>
                            <div className="mb-3">
                                <label htmlFor="firstName" className="form-label">First Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="firstName"
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="lastName" className="form-label">Last Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="lastName"
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="role" className="form-label">Role</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="role"
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="department" className="form-label">Department</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="department"
                                    value={department}
                                    onChange={(e) => setDepartment(e.target.value)}
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="courses" className="form-label">Courses</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="courses"
                                    value={courses}
                                    onChange={(e) => setCourses(e.target.value)}
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="phoneNumber" className="form-label">Phone Number</label>
                                <input
                                    type="tel"
                                    className="form-control"
                                    id="phoneNumber"
                                    value={phoneNumber}
                                    onChange={(e) => setPhoneNumber(e.target.value)}
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="interestArea" className="form-label">Interest Area</label>
                                <select
                                    className="form-select"
                                    id="interestArea"
                                    value={interestArea}
                                    onChange={(e) => setInterestArea(e.target.value)}
                                >
                                    <option value="">Select Interest Area</option>
                                    <option value="option1">Option 1</option>
                                    <option value="option2">Option 2</option>
                                </select>
                            </div>
                            <div className="mb-3">
                                <label htmlFor="email" className="form-label">Email</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    id="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>
                    )}

                    <div className="mb-3 form-check">
                        <input
                            type="checkbox"
                            className="form-check-input"
                            id="isNewAccount"
                            checked={isNewAccount}
                            onChange={() => setIsNewAccount(!isNewAccount)}
                        />
                        <label className="form-check-label" htmlFor="isNewAccount">
                            Create New Account
                        </label>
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


