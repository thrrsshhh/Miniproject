import "./SearchBar.css";

function SearchBar() {
  return (
    <div className="search-bar">
      <div className="search-input">
        <span>⌕</span>
        <input
          type="text"
          placeholder="Job title, skills or keywords"
        />
      </div>

      <div className="search-input location-input">
        <input
          type="text"
          placeholder="Location"
        />
      </div>

      <button className="search-button">
        Search Jobs
      </button>
    </div>
  );
}

export default SearchBar;