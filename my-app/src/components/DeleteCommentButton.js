import React from 'react';

function DeleteCommentButton({ commentId, onDelete }) {
    const handleDelete = () => {
        fetch(`/api/programs/${commentId}`, {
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

        window.location.href='/blogs'
    };

    return (
        <button onClick={handleDelete}>Delete Comment</button>
    );
}

export default DeleteCommentButton;