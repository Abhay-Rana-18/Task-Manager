import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaExclamationTriangle } from 'react-icons/fa';

const NotFoundPage = () => {
  return (
    <div className="app">
      <div className="container" style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center' 
      }}>
        <div style={{ 
          textAlign: 'center', 
          maxWidth: '500px',
          background: 'var(--white)',
          padding: 'var(--spacing-2xl)',
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-md)',
          border: '1px solid var(--border-light)'
        }}>
          <FaExclamationTriangle style={{ 
            fontSize: '4rem', 
            color: 'var(--gray-400)',
            marginBottom: 'var(--spacing-lg)'
          }} />
          
          <h1 style={{ 
            fontSize: '3rem', 
            fontWeight: '500',
            color: 'var(--text-primary)',
            marginBottom: 'var(--spacing-md)',
            letterSpacing: '-1px'
          }}>
            404
          </h1>
          
          <h2 style={{ 
            fontSize: '1.25rem',
            fontWeight: '500',
            color: 'var(--text-primary)',
            marginBottom: 'var(--spacing-sm)'
          }}>
            Page Not Found
          </h2>
          
          <p style={{ 
            color: 'var(--text-secondary)',
            marginBottom: 'var(--spacing-xl)',
            lineHeight: '1.6',
            fontSize: '0.875rem'
          }}>
            The page you're looking for doesn't exist or has been moved.
          </p>
          
          <Link 
            to="/" 
            className="btn btn-primary"
            style={{ textDecoration: 'none' }}
          >
            <FaHome />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
