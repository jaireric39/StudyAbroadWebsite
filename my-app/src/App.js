import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ProfilesPage from './pages/ProfilesPage';
import ProgramsPage from './pages/ProgramsPage';
import BlogPage from './pages/BlogPage';
import SingleBlogPage from './pages/SingleBlogPage';
import AddProgramsPage from './pages/AddProgramsPage';
import AddBlogPage from './pages/AddBlogPage';
import SingleProfilePage from './pages/SingleProfilePage';
import CreateProfilePage from './pages/CreateProfilePage';
import LoginPage from './pages/Login';
import AccountPage from './pages/Account';
import RecommendationsPage from './pages/RecommendationsPage';
import UserEngagementPage from './pages/UserEngagementPage';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/create-account" element={<CreateProfilePage />} />
                <Route path="/profiles" element={<ProfilesPage />} />
                <Route path="/programs" element={<ProgramsPage />} />
                <Route path="/addprograms" element={<AddProgramsPage />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/addblog" element={<AddBlogPage />} />
                <Route path="/blog/:id" element={<SingleBlogPage />} />
                <Route path="/profiles/:id" element={<SingleProfilePage />} />
                <Route path="/account" element={<AccountPage/>} />
                <Route path="/recommendations" element={<RecommendationsPage />}/>
                <Route path="/user-engagement" element={<UserEngagementPage />} />
            </Routes>
        </Router>
    );
}

export default App;