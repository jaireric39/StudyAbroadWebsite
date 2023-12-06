import React from 'react';

function DeleteBlogButton({ blogId, onDelete }) {
    const handleDelete = () => {
        fetch(`/api/blogs/${blogId}`, {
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
        window.location.href='/blog'
    };

    return (
        <button onClick={handleDelete}>Delete Blog Post</button>
    );
}

export default DeleteBlogButton;