import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';

const SearchBar = () =>{
    const [query, setQuery] = useState("");

    const navigate = useNavigate();

    const handleInputChange = (e) => setQuery(e.target.value);

    const handleSearch = () => {
        const trimmed = query.trim();
        if (trimmed != "") {
            navigate(`/search/${encodeURIComponent(trimmed)}`)
        }; 
    };
    const handlekeyPress = (e) => {
        if (e.key === 'Enter') handleSearch();
    }
    return(
        <div className="search-bar">
            <input 
            type="text"
            value={query}
            onChange={handleInputChange}
            onKeyDown={handlekeyPress}
            placeholder="Search recipes...."
            />
            <button className="sButn" onClick={handleSearch}>
                <FontAwesomeIcon icon={faMagnifyingGlass} />
            </button>
        </div>
    );
};

export default SearchBar;