import React, { useState } from 'react';
import NavBar from '../components/NavBar';
import { Link } from 'react-router-dom';

function CreateAccount() {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        firstName: '',
        lastName: '',
        role: '',
        department: '',
        courses: '',
        contact: '',
        interestArea: '',
    });

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));
    };

    const handleSubmit = (event) => { // not working (404 error)
        event.preventDefault();
        
        console.log('Submitting the following data:', formData);

        fetch('/api/profiles', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData),
        })
        .then(response => response.json())
        .then(data => console.log(data))
        .catch(error => console.error('Error:', error));
    };

    return (
        <div>
            <NavBar />
            <br />
            <form onSubmit={handleSubmit}>
                <h2>Create Your Account</h2>
                <label>Username:</label>
                <input type="text" name="username" value={formData.username} onChange={handleChange} />
                <br />
                <label>Email:</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} />
                <br />
                <label>Password:</label>
                <input type="password" name="password" value={formData.password} onChange={handleChange} />
                <br />
                <label>First Name:</label>
                <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} />
                <br />
                <label>Last Name:</label>
                <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} />
                <br />
                <label>Role:</label>
                <input type="text" name="role" value={formData.role} onChange={handleChange} />
                <br />
                <label>Department:</label>
                <input type="text" name="department" value={formData.department} onChange={handleChange} />
                <br />
                <label>Courses:</label>
                <input type="text" name="courses" value={formData.courses} onChange={handleChange} />
                <br />
                <label>Contact:</label>
                <input type="tel" name="contact" value={formData.contact} onChange={handleChange} />
                <br />
                <label>Interest Area:</label>
                <input type="text" name="interestArea" value={formData.interestArea} onChange={handleChange} />
                <br />
                <input type="submit" />
                {/* Back button */}
                <div className="form-group">
                    <Link to="/login">Back to Login</Link>
                </div>
            </form>
        </div>
    );
}

export default CreateAccount;


                        // <div>
                        //     <div className="mb-3">
                        //         <label htmlFor="firstName" className="form-label">First Name</label>
                        //         <input
                        //             type="text"
                        //             className="form-control"
                        //             id="firstName"
                        //             value={firstName}
                        //             onChange={(e) => setFirstName(e.target.value)}
                        //         />
                        //     </div>
                        //     <div className="mb-3">
                        //         <label htmlFor="lastName" className="form-label">Last Name</label>
                        //         <input
                        //             type="text"
                        //             className="form-control"
                        //             id="lastName"
                        //             value={lastName}
                        //             onChange={(e) => setLastName(e.target.value)}
                        //         />
                        //     </div>
                        //     <div className="mb-3">
                        //         <label htmlFor="role" className="form-label">Role</label>
                        //         <input
                        //             type="text"
                        //             className="form-control"
                        //             id="role"
                        //             value={role}
                        //             onChange={(e) => setRole(e.target.value)}
                        //         />
                        //     </div>
                        //     <div className="mb-3">
                        //         <label htmlFor="department" className="form-label">Department</label>
                        //         <input
                        //             type="text"
                        //             className="form-control"
                        //             id="department"
                        //             value={department}
                        //             onChange={(e) => setDepartment(e.target.value)}
                        //         />
                        //     </div>
                        //     <div className="mb-3">
                        //         <label htmlFor="courses" className="form-label">Courses</label>
                        //         <input
                        //             type="text"
                        //             className="form-control"
                        //             id="courses"
                        //             value={courses}
                        //             onChange={(e) => setCourses(e.target.value)}
                        //         />
                        //     </div>
                        //     <div className="mb-3">
                        //         <label htmlFor="phoneNumber" className="form-label">Phone Number</label>
                        //         <input
                        //             type="tel"
                        //             className="form-control"
                        //             id="phoneNumber"
                        //             value={phoneNumber}
                        //             onChange={(e) => setPhoneNumber(e.target.value)}
                        //         />
                        //     </div>
                        //     <div className="mb-3">
                        //         <label htmlFor="interestArea" className="form-label">Interest Area</label>
                        //         <select
                        //             className="form-select"
                        //             id="interestArea"
                        //             value={interestArea}
                        //             onChange={(e) => setInterestArea(e.target.value)}
                        //         >
                        //             <option value="">Select Interest Area</option>
                        //             <option value="option1">Option 1</option>
                        //             <option value="option2">Option 2</option>
                        //         </select>
                        //     </div>
                        //     <div className="mb-3">
                        //         <label htmlFor="email" className="form-label">Email</label>
                        //         <input
                        //             type="email"
                        //             className="form-control"
                        //             id="email"
                        //             value={email}
                        //             onChange={(e) => setEmail(e.target.value)}
                        //         />
                        //     </div>
                        // </div>