import React from 'react';
import DeleteProgramButton from './DeleteProgramButton';

function ProgramCard({ program }) {
    return (
        <div className="card mb-3">
            <div className="card-body">
                <h5 className="card-title">{program.ProgramName}</h5>
                <p className="card-text">Country: {program.Country}</p>
                <p className="card-text">University: {program.University}</p>
            </div>
            <DeleteProgramButton programId={program.ProgramId}/>
        </div>
    );
}

export default ProgramCard;