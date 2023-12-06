import React, { useState } from 'react';

function Comment({ comment, onUpdate, onDelete }) {
    const [editMode, setEditMode] = useState(false);
    const [editedContent, setEditedContent] = useState(comment.CommentContent);
    const showLastEdited = comment.DateTime !== comment.LastEdited;

    const handleSave = () => {
        setEditMode(false);
        onUpdate(comment.CommentId, editedContent);
    };

    return (
        <div className="edit-container">
            {editMode ? (
                <>
                    <textarea className="editable-textarea" value={editedContent} onChange={(e) => setEditedContent(e.target.value)} />
                    <button className="btn btn-primary edit-button" onClick={handleSave}>Save</button>
                </>
            ) : (
                <>
                    <p>{comment.CommentContent}</p>
                    <div className="comment-actions">
                        <button className="btn btn-secondary" onClick={() => setEditMode(true)}>Edit</button>
                        <button className="btn btn-danger" onClick={() => onDelete(comment.CommentId)} style={{ marginLeft: '10px' }}>Delete</button>
                    </div>
                    <p>Date: {new Date(comment.DateTime).toLocaleString()}</p>
                    {showLastEdited && <p>Last Edited: {new Date(comment.LastEdited).toLocaleString()}</p>}
                </>
            )}
        </div>
    );
}

export default Comment;
