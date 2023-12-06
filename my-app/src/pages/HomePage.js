import React from 'react';
import NavBar from '../components/NavBar';
import studyAbroadImage from '../imgs/study-abroad-image.jpg';
import campusImage from '../imgs/campus-image.jpg';

function HomePage() {
    return (
        <div>
            <NavBar />
            <div className="container mt-4">
                <h1 className="text-center">Welcome to the Faculty Abroad Connect</h1>
                <p className="text-center mt-3">Explore and engage in new educational experiences around the world.</p>
                
                <div className="row mt-4">
                    <div className="col-md-6">
                        <img src={studyAbroadImage} alt="Study Abroad" className="img-fluid" />
                    </div>
                    <div className="col-md-6">
                        <h2>Discover New Opportunities</h2>
                        <p>Our platform connects you with numerous study abroad programs, allowing you to expand your horizons and gain international experience.</p>
                    </div>
                </div>

                <div className="row mt-4">
                    <div className="col-md-6">
                        <h2>Connect With Others</h2>
                        <p>Join a community of like-minded individuals who share your passion for global education and cultural exchange.</p>
                    </div>
                    <div className="col-md-6">
                        <img src={campusImage} alt="Campus" className="img-fluid" />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default HomePage;
