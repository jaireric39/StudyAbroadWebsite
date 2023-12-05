import React, { useState } from 'react';

function Comment({ comment, onUpdate }) {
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
                    <button className="btn btn-secondary" onClick={() => setEditMode(true)}>Edit</button>
                    <p>Date: {new Date(comment.DateTime).toLocaleString()}</p>
                    {showLastEdited && <p>Last Edited: {new Date(comment.LastEdited).toLocaleString()}</p>}
                </>
            )}
        </div>
    );
}

export default Comment;
