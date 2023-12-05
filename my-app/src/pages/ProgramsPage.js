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
            <h1 className="text-center my-4">Study Abroad Programs</h1>
            <Link to={`/addprograms`}>Add Program</Link>
            <div className="container">
                <div className="row">
                    {programs.map(program => (
                        <div key={program.ProgramId} className="col-md-4 mb-3">
                            <ProgramCard program={program} />
                        </div>
                    ))}
                </div>
            </div>
            <Pagination 
                itemsPerPage={programsPerPage} 
                totalItems={totalPrograms} 
                paginate={paginate} 
            />
        </div>
    );
}

export default ProgramsPage;