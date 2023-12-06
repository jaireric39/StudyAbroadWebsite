import React, { useState } from 'react';
import NavBar from '../components/NavBar';

function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isNewAccount, setIsNewAccount] = useState(false);

    const handleLogin = () => {
        // Implement your login logic here
        if (isNewAccount) {
            // Handle new account creation
            console.log(`Creating new account with username: ${username} and password: ${password}`);
        } else {
            // Handle existing user login
            console.log(`Logging in with username: ${username} and password: ${password}`);
        }

        // You can add further logic to send data to your server for authentication
    };

    return (
        <div>
            {/* Your existing components like NavBar and heading */}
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
