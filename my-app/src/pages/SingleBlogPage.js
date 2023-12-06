import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import NavBar from '../components/NavBar';
import Comment from '../components/Comment';
import BlogContent from '../components/BlogContent';
import DeleteBlogButton from '../components/DeleteBlogButton';

function SingleBlogPage() {
    const [blog, setBlog] = useState(null);
    const [comments, setComments] = useState([]);
    const [hashtags, setHashtags] = useState([]);
    const [newComment, setNewComment] = useState('');
    const { id } = useParams();

    useEffect(() => {
        fetch(`/api/blogs/${id}`)
            .then(response => response.json())
            .then(data => {
                setBlog(data.blog);
                setComments(data.comments);
                setHashtags(data.hashtags);
            });
    }, [id]);

    const updateBlogContent = (newContent) => {
        fetch(`/api/blogs/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ BlogContent: newContent })
        })
        .then(response => response.json())
        .then(data => {
            setBlog({ ...blog, BlogContent: newContent });
        })
        .catch(error => console.error('Error:', error));
    };
    
    const updateComment = (commentId, newContent) => {
        fetch(`/api/comments/${commentId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ CommentContent: newContent })
        })
        .then(response => response.json())
        .then(data => {
            setComments(comments.map(comment => 
                comment.CommentId === commentId ? { ...comment, CommentContent: newContent } : comment
            ));
        })
        .catch(error => console.error('Error:', error));
    };

    const handleNewCommentSubmit = () => {
        const commentData = {
            UserId: 0,
            BlogId: id,
            CommentContent: newComment,
        };
    
        fetch('/api/comments', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(commentData),
        })
        .then(response => response.json())
        .then(data => {
            console.log('New comment added:', data);
            setComments([...comments, data.comment]);
            setNewComment('');
        })
        .catch(error => console.error('Error:', error));
    };

    const deleteComment = (commentId) => {
        fetch(`/api/comments/${commentId}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' }
        })
        .then(response => response.json())
        .then(data => {
            // Remove the comment from the comments array
            setComments(comments.filter(comment => comment.CommentId !== commentId));
        })
        .catch(error => console.error('Error:', error));
    };

    return (
        <div>
            <NavBar />
            <div className="container mt-4">
                {blog && (
                    <div>
                        <h2>{blog.BlogTitle}</h2>
                        <BlogContent blog={blog} onUpdate={updateBlogContent} />
                        <div>
                            {hashtags.map(hashtag => (
                                <span key={hashtag.HashtagId} className="badge badge-secondary mr-2">{hashtag.HashtagText}</span>
                            ))}
                        </div>
                    </div>
                )}
                <DeleteBlogButton blogId ={id}/>
                <h3>Comments</h3>
                {comments.map(comment => (
                    <div className="border rounded" key={comment.CommentId}>
                        <Comment comment={comment} onUpdate={updateComment} onDelete={deleteComment} />
                    </div>
                ))}
                <div className="add-comment-section">
                    <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Write a comment..."
                    />
                    <button onClick={handleNewCommentSubmit}>Add Comment</button>
                </div>
            </div>
        </div>  
    );
}

export default SingleBlogPage;