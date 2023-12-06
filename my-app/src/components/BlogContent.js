import React, { useState } from 'react';

function BlogContent({ blog, onUpdate }) {
    const [editMode, setEditMode] = useState(false);
    const [editedContent, setEditedContent] = useState(blog.BlogContent);
    const showLastEdited = blog.DateTime !== blog.LastEdited;

    const handleSave = () => {
        setEditMode(false);
        onUpdate(editedContent);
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
                    <p>{blog.BlogContent}</p>
                    <button className="btn btn-secondary" onClick={() => setEditMode(true)}>Edit</button>
                    <p>Date: {new Date(blog.DateTime).toLocaleString()}</p>
                    {showLastEdited && <p>Last Edited: {new Date(blog.LastEdited).toLocaleString()}</p>}
                </>
            )}
        </div>
    );
}

export default BlogContent;