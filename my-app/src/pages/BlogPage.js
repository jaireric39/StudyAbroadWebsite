import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import NavBar from '../components/NavBar';
import BlogCard from '../components/BlogCard';
import Pagination from '../components/Pagination';

function BlogPage() {
    const [blogs, setBlogs] = useState([]);
    const [totalBlogs, setTotalBlogs] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [blogsPerPage] = useState(100);
    const paginate = pageNumber => setCurrentPage(pageNumber);

    useEffect(() => {
        fetch(`/api/blogs?page=${currentPage}&limit=${blogsPerPage}`)
            .then(response => response.json())
            .then(data => {
                setBlogs(data.blogs);
                setTotalBlogs(data.totalBlogs);
            });
    }, [currentPage, blogsPerPage]);

    return (
        <div>
            <NavBar />
            <div className="container my-4">
                <h1 className="text-center mb-4">Blog</h1>
                <div className="text-center mb-3">
                    <Link to={`/addblog`} className="btn btn-primary">Add Blog Post</Link>
                </div>
                <div className="row">
                    {blogs.map(blog => (
                        <div key={blog.BlogId} className="col-md-4 mb-3">
                            <BlogCard blog={blog} />
                        </div>
                    ))}
                </div>
                <Pagination 
                    itemsPerPage={blogsPerPage} 
                    totalItems={totalBlogs} 
                    paginate={paginate} 
                />
            </div>
        </div>
    );
}

export default BlogPage;