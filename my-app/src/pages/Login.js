import React, { useState } from 'react';
import NavBar from '../components/NavBar';
import { Link } from 'react-router-dom';


function LoginPage() {
    const [userid, setuserid] = useState('');
    const [password, setPassword] = useState('');
    const [isNewAccount, setIsNewAccount] = useState(false);

    const handleLogin = () => {
            // login logic
            console.log(`Logging in with user id: ${userid} and password: ${password}`);
            // logic to send data to your server for authentication!!
    };

    return (
        <div>
            <NavBar />
            <h1 className="text-center my-4">{isNewAccount ? 'Create Account' : 'Login'}</h1>

            {/* login form */}
            <div className="container">
                <form>
                    <div className="mb-3">
                        <label htmlFor="userid" className="form-label">User Id</label>
                        <input
                            type="text"
                            className="form-control"
                            id="userid"
                            value={userid}
                            onChange={(e) => setuserid(e.target.value)}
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


