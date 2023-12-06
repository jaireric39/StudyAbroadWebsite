import React, { useState } from 'react';
import NavBar from '../components/NavBar';
import { Link } from 'react-router-dom';

function CreateAccount() {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        lastName: '',
        firstName: '',
        role: '',
        department: '',
        courses: '',
        contact: '',
        interestArea: '',
    });

    // const handleChange = (event) => {
    //     const { name, value } = event.target;
    //     setFormData((prevData) => ({ ...prevData, [name]: value }));
    // };

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prevData) => {
            console.log(`Updating ${name} to: ${value}`);
            const updatedData = { ...prevData, [name]: value };
            return updatedData;
        });
    };
    

    const handleSubmit = (event) => {
        event.preventDefault();

        console.log('Submitting the following data:', formData);

        fetch('/api/profiles', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData),
        })
            .then((response) => response.json())
            .then((data) => console.log(data))
            .catch((error) => console.error('Error:', error));
    };

    return (
        <div>
            <NavBar />
            <div className="container">
                <h2 className="text-center mt-4">Create Your Account</h2>
                <form onSubmit={handleSubmit} className="mt-4">
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">
                            Email
                        </label>
                        <input
                            type="email"
                            className="form-control"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="password" className="form-label">
                            Password
                        </label>
                        <input
                            type="password"
                            className="form-control"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>
                    
                    <div className="mb-3 row">
                        <div className="col-md-6">
                            <label htmlFor="lastName" className="form-label">Last Name</label>
                            <input
                                type="text"
                                name="lastName"
                                value={formData.lastName}
                                onChange={handleChange}
                                className="form-control"
                            />
                        </div>
                        <div className="col-md-6">
                            <label htmlFor="firstName" className="form-label">First Name</label>
                            <input
                                type="text"
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleChange}
                                className="form-control"
                            />
                        </div>
                        {/* <div className="col-md-6">
                            <label htmlFor="last" className="form-label">Last Name</label>
                            <input
                                type="text"
                                name="last"
                                value={formData.lastName}
                                onChange={handleChange}
                                className="form-control"
                            />
                        </div>
                        <div className="col-md-6">
                            <label htmlFor="first" className="form-label">First Name</label>
                            <input
                                type="text"
                                name="first"
                                value={formData.firstName}
                                onChange={handleChange}
                                className="form-control"
                            />
                        </div> */}
                    </div>
                    <div className="mb-3">
                        <label htmlFor="role" className="form-label">Role</label>
                        <div className="mb-3"> 
                            <select
                                className="form-select"
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                            >
                                <option value="">Select Role</option>
                                <option value="Professor">Professor</option>
                                <option value="Associate Professor">Associate Professor</option>
                                <option value="Assistant Professor">Assistant Professor</option>
                                <option value="Instructor">Instructor</option>
                                <option value="Lecturer">Lecturer</option>
                                <option value="Academic Professional">Academic Professional</option>
                            </select>
                        </div>
                    </div>
                    <div className="mb-3">
                        <label htmlFor="department" className="form-label">
                            Department
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            name="department"
                            value={formData.department}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="courses" className="form-label">
                            Courses
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            name="courses"
                            value={formData.courses}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="contact" className="form-label">
                            Contact
                        </label>
                        <input
                            type="tel"
                            className="form-control"
                            name="contact"
                            value={formData.contact}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="interestArea" className="form-label">
                            Interest Area
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            name="interestArea"
                            value={formData.interestArea}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="mb-3 form-group">
                        <button type="submit" className="btn btn-primary">
                            Create Account
                        </button>
                    </div>
                    <div className="mb-3 form-group">
                        <p className="text-center">
                            Already have an account?{' '}
                            <Link to="/login">
                                Back to Login
                            </Link>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default CreateAccount;