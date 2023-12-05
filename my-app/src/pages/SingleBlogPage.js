import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import NavBar from '../components/NavBar';
import Comment from '../components/Comment';
import DeleteBlogButton from '../components/DeleteBlogButton';

function SingleBlogPage() {
    const [blog, setBlog] = useState(null);
    const [comments, setComments] = useState([]);
    const [hashtags, setHashtags] = useState([]); // State for hashtags
    const { id } = useParams();

    useEffect(() => {
        fetch(`/api/blogs/${id}`)
            .then(response => response.json())
            .then(data => {
                setBlog(data.blog);
                setComments(data.comments);
                setHashtags(data.hashtags); // Set hashtags state
            });
    }, [id]);

    return (
        <div>
            <NavBar />
            <div className="container mt-4">
                {blog && (
                    <div>
                        <h2>{blog.BlogTitle}</h2>
                        <p>{blog.BlogContent}</p>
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
                    <Comment key={comment.CommentId} comment={comment} />
                ))}
            </div>
        </div>  
    );
}

export default SingleBlogPage;
