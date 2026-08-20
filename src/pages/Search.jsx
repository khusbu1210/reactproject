import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchForm from '../components/SearchForm.jsx';
import Loading from '../components/Loading.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import { searchUsers } from '../services/githubApi.jsx';
import './Search.css';

const Search = () => {
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async (username) => {
    setLoading(true);
    setError(null);
    setHasSearched(true);
    
    try {
      const results = await searchUsers(username);
      setSearchResults(results);
      if (results.length === 0) {
        setError('No users found');
      }
    } catch (err) {
      setError(err.message || 'Failed to search users');
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-page">
      <div className="search-header">
        <h2 className="search-title">🔍 Search GitHub Users</h2>
        <SearchForm onSearch={handleSearch} />
      </div>

      {loading && <Loading message="Searching users..." />}
      
      {error && (
        <ErrorMessage 
          message={error} 
          onRetry={() => handleSearch('')}
        />
      )}

      {!loading && !error && searchResults.length > 0 && (
        <div className="search-results">
          <p className="results-count">Found {searchResults.length} users</p>
          <div className="results-grid">
            {searchResults.map((user) => (
              <div 
                key={user.id} 
                className="result-item"
                onClick={() => navigate(`/users/${user.login}`)}
              >
                <img src={user.avatar_url} alt={user.login} className="result-avatar" />
                <div className="result-info">
                  <h4 className="result-name">{user.login}</h4>
                  <a 
                    href={user.html_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="result-link"
                    onClick={(e) => e.stopPropagation()}
                  >
                    View Profile →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!loading && !error && hasSearched && searchResults.length === 0 && (
        <div className="no-results">
          <p>No users found. Try searching with a different username.</p>
        </div>
      )}

      {!hasSearched && (
        <div className="search-placeholder">
          <p>Enter a username to search for GitHub users</p>
        </div>
      )}
    </div>
  );
};

export default Search;