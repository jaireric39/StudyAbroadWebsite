import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import NavBar from '../components/NavBar';
import ProfileContent from '../components/ProfileContent';  // Assuming you have a ProfileContent component
// import DeleteProfileButton from '../components/DeleteProfileButton';

function SingleProfilePage() {
    const [profile, setProfile] = useState(null);
    const [editedUserData, setEditedUserData] = useState({});  // Add this line

    const { id } = useParams();

    useEffect(() => {
        console.log("hit endpt");
        fetch(`/api/profiles/${id}`)
            
            .then(response => response.json())
            .then(data => setProfile(data.profile))
            .catch(error => console.error('Error:', error));
    }, [id]);

    // useEffect(() => {
    //     fetch(`/api/profiles/${id}`)
    //         .then(response => response.json())
    //         .then(data => {
    //             // set(profile.UserId);
    //             // setComments(profile.LastName);
    //             // setHashtags(profile.FirstName);
    //         });
    // }, [id]);

    const updateProfileContent = (event) => {
        event.preventDefault();
    
        console.log('Submitting the following data:', editedUserData);
    
        fetch(`/api/profiles/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(editedUserData),
        })
            .then((response) => response.json())
            .then((data) => console.log(data))
            .catch((error) => console.error('Error:', error));
    };
    
    // const updateProfileContent = (newContent) => {
    //     event.preventDefault();
    
    //     console.log('Submitting the following data:', editedUserData);
    
    //     fetch(`/api/profiles/${id}`, {
    //         method: 'PUT',
    //         headers: {
    //             'Content-Type': 'application/json',
    //         },
    //         body: JSON.stringify(editedUserData),
    //     })
    //         .then((response) => response.json())
    //         .then((data) => console.log(data))
    //         .catch((error) => console.error('Error:', error));
    
    //     // setIsEditing(false);
    //     // fetch(`/api/profiles/${id}`, {
    //     //     method: 'PUT',
    //     //     headers: { 'Content-Type': 'application/json' },
    //     //     body: JSON.stringify({ ProfileContent: newContent })
    //     // })
    //     // .then(response => response.json())
    //     // .then(data => {
    //     //     setProfile({ ...profile, ProfileContent: newContent });
    //     // })
    //     // .catch(error => console.error('Error:', error));
    // };

    return (
        <div>
            <NavBar />
            <div className="container mt-4">
                {profile && (
                    <div>
                        <h2>{profile.FirstName} {profile.LastName}'s Profile</h2>
                        <ProfileContent profile={profile} onUpdate={updateProfileContent} />
                        {/* Other profile details can be displayed here */}
                    </div>
                )}
                {/* <DeleteProfileButton profileId={id} /> */}
            </div>
        </div>
    );
}

export default SingleProfilePage;
