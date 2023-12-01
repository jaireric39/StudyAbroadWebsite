import React from 'react';
import { Link } from 'react-router-dom';

function BlogCard({ blog }) {
    return (
        <div className="card mb-3">
            <div className="card-body">
                <h3>{blog.BlogTitle}</h3>
                <p>{blog.BlogContent.substring(0, 200)}...</p> {/* Truncate content */}
                <p>Country: {blog.Country}</p>
                <p>Date: {blog.DateTime}</p>
                <Link to={`/blog/${blog.BlogId}`}>Read More</Link>
            </div>
        </div>
    );
}
export default BlogCard;