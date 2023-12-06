import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import NavBar from '../components/NavBar';
import ProgramCard from '../components/ProgramCard';
import Pagination from '../components/Pagination';

function ProgramsPage() {
    const [programs, setPrograms] = useState([]);
    const [totalPrograms, setTotalPrograms] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [programsPerPage] = useState(100);
    const paginate = pageNumber => setCurrentPage(pageNumber);

    useEffect(() => {
        fetch(`/api/programs?page=${currentPage}&limit=${programsPerPage}`)
            .then(response => response.json())
            .then(data => {
                setPrograms(data.programs);
                setTotalPrograms(data.totalPrograms);
            });
    }, [currentPage, programsPerPage]);

    return (
        <div>
            <NavBar />
            <div className="container my-4">
                <h1 className="text-center mb-4">Study Abroad Programs</h1>
                <div className="text-center mb-3">
                    <Link to={`/addprograms`} className="btn btn-primary">Add Program</Link>
                </div>
                <div className="row">
                    {programs.map(program => (
                        <div key={program.ProgramId} className="col-md-4 mb-3">
                            <ProgramCard program={program} />
                        </div>
                    ))}
                </div>
                <Pagination 
                    itemsPerPage={programsPerPage} 
                    totalItems={totalPrograms} 
                    paginate={paginate} 
                />
            </div>
        </div>
    );
}

export default ProgramsPage;