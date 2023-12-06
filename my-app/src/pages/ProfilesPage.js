import React, { useState, useEffect } from 'react';
import NavBar from '../components/NavBar';
import ProfileCard from '../components/ProfileCard';
import Pagination from '../components/Pagination';

function ProfilesPage() {
    const [profiles, setProfiles] = useState([]);
    const [totalProfiles, setTotalProfiles] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [profilesPerPage] = useState(100); // You can adjust this value
    const paginate = pageNumber => setCurrentPage(pageNumber);

    useEffect(() => {
        fetch(`/api/profiles?page=${currentPage}&limit=${profilesPerPage}`)
            .then(response => response.json())
            .then(data => {
                setProfiles(data.profiles);
                setTotalProfiles(data.totalProfiles);
            });
    }, [currentPage, profilesPerPage]);

    return (
        <div>
            <NavBar />
            <h1 className="text-center my-4">Faculty Profiles</h1>
            <div className="container">
                <div className="row">
                    {profiles.map(profile => (
                        <div key={profile.UserId} className="col-md-4 mb-3">
                            <ProfileCard profile={profile} />
                        </div>
                    ))}
                </div>
            </div>
            <Pagination 
                itemsPerPage={profilesPerPage} 
                totalItems={totalProfiles} 
                paginate={paginate} 
            />
        </div>
    );
}


export default ProfilesPage;