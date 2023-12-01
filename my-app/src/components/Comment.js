import React from 'react';

function Comment({ comment }) {
    return (
        <div className="comment">
            <p>{comment.CommentContent}</p>
            <p>Date: {comment.DateTime}</p>
        </div>
    );
}

export default Comment;
