import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getUserProfile, getUserRepos } from '../services/githubApi.jsx';
import UserDetails from '../components/UserDetails.jsx';
import RepoList from '../components/RepoList.jsx';
import Loading from '../components/Loading.jsx';
import ErrorMessage from '../components/ErrorMessage.jsx';
import './UserDetailsPage.css';

const UserDetailsPage = () => {
  const { username } = useParams();
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const [userData, reposData] = await Promise.all([
          getUserProfile(username),
          getUserRepos(username)
        ]);
        setUser(userData);
        setRepos(reposData);
      } catch (err) {
        setError(err.message || 'Failed to load user data');
        setUser(null);
        setRepos([]);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [username]);

  if (loading) {
    return <Loading message={`Loading ${username}'s profile...`} />;
  }

  if (error) {
    return (
      <div className="user-details-page">
        <ErrorMessage 
          message={error}
          onRetry={() => window.location.reload()}
        />
        <div className="back-link-container">
          <Link to="/search" className="back-link">
            ← Back to Search
          </Link>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="user-details-page">
        <div className="not-found">
          <h2>👤 User Not Found</h2>
          <p>We couldn't find a GitHub user with the username "{username}"</p>
          <Link to="/search" className="back-link">
            ← Back to Search
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="user-details-page">
      <div className="user-details-container">
        <Link to="/search" className="back-link">
          ← Back to Search
        </Link>
        <UserDetails user={user} />
        <RepoList repos={repos} />
      </div>
    </div>
  );
};

export default UserDetailsPage;