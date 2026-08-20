import React from 'react';
import './RepoList.css';

const RepoList = ({ repos }) => {
  if (!repos || repos.length === 0) {
    return (
      <div className="repo-list-empty">
        <p>No repositories found</p>
      </div>
    );
  }

  return (
    <div className="repo-list">
      <h3 className="repo-list-title">📁 Latest Repositories</h3>
      <div className="repo-grid">
        {repos.map((repo) => (
          <div key={repo.id} className="repo-card">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="repo-name"
            >
              {repo.name}
            </a>
            {repo.description && (
              <p className="repo-description">{repo.description}</p>
            )}
            <div className="repo-meta">
              {repo.language && (
                <span className="repo-language">
                  <span className="language-dot"></span>
                  {repo.language}
                </span>
              )}
              {repo.stargazers_count > 0 && (
                <span className="repo-stars">⭐ {repo.stargazers_count}</span>
              )}
              {repo.forks_count > 0 && (
                <span className="repo-forks">🔀 {repo.forks_count}</span>
              )}
            </div>
            <div className="repo-license">
              {repo.license && <span>📄 {repo.license.name}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RepoList;