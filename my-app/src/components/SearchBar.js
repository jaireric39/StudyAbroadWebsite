import React, { useState, useEffect } from 'react';

function SearchBar() {
    const [searchTerm, setSearchTerm] = useState('');
    const [searchResults, setSearchResults] = useState({ blogs: [], programs: [], profiles: [] });
    const [showResults, setShowResults] = useState(false);
    const [resultLimits, setResultLimits] = useState({ blogs: 5, programs: 5, profiles: 5 });

    useEffect(() => {
        if (searchTerm) {
            setShowResults(true);
            fetch(`/api/search?term=${encodeURIComponent(searchTerm)}`)
                .then(response => response.json())
                .then(data => setSearchResults(data));
        } else {
            setShowResults(false);
        }
    }, [searchTerm]);

    const showMore = (category) => {
        setResultLimits(prevLimits => ({
            ...prevLimits,
            [category]: prevLimits[category] + 5
        }));
    };

    const renderItem = (category, item) => {
        switch (category) {
            case 'blogs':
                return <div key={item.id}>{item.BlogTitle}</div>;
            case 'programs':
                return <div key={item.id}>{item.ProgramName}</div>;
            case 'profiles':
                return <div key={item.id}>{item.FirstName} {item.LastName}</div>;
            default:
                return null;
        }
    };

    const renderCategoryResults = (category) => {
        const results = searchResults[category];
        if (results.length === 0) return null;

        return (
            <>
                <h5>{category.charAt(0).toUpperCase() + category.slice(1)}:</h5>
                {results.slice(0, resultLimits[category]).map(item => renderItem(category, item))}
                {results.length > resultLimits[category] && (
                    <div className="show-more" onClick={() => showMore(category)}>Show more</div>

                )}
            </>
        );
    };

    return (
        <div className="search-bar">
            <input 
                type="text" 
                placeholder=" Search..." 
                value={searchTerm} 
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            {showResults && (
                <div className="search-results-overlay">
                    <div className="search-results">
                        {renderCategoryResults('blogs')}
                        {renderCategoryResults('programs')}
                        {renderCategoryResults('profiles')}
                    </div>
                </div>
            )}
        </div>
    );
}

export default SearchBar;