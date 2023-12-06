import React from 'react';

function DeleteProgramButton({ programId, onDelete }) {
    const handleDelete = () => {
        fetch(`/api/programs/${programId}`, {
            method: 'DELETE',
        })
        .then(response => response.json())
        .then(data => {
            console.log(data);
            if (onDelete) {
                onDelete();
            }
        })
        .catch(error => console.error('Error:', error));
        window.location.href='/programs'
    };

    return (
        <button onClick={handleDelete}>Delete Program</button>
    );
}

export default DeleteProgramButton;