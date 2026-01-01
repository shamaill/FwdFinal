/**
 * App Component - Main Application Container
 * 
 * This is the root component that manages the overall application state
 * and renders the BookForm and BookList components.
 */

import React, { useState, useEffect } from 'react';
import BookForm from './components/BookForm';
import BookList from './components/BookList';

// Backend API URL - change this if your backend runs on a different port
const API_URL = 'http://localhost:5000/api/books';

function App() {
  // State to store the list of all books
  const [books, setBooks] = useState([]);
  
  // State to track loading status
  const [loading, setLoading] = useState(true);
  
  // State to store error messages
  const [error, setError] = useState(null);
  
  // State to show success messages
  const [successMessage, setSuccessMessage] = useState('');

  /**
   * useEffect Hook - Fetch books from backend on component mount
   * This runs once when the component first renders
   */
  useEffect(() => {
    fetchBooks();
  }, []);

  /**
   * Function to fetch all books from the backend API
   */
  const fetchBooks = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Make GET request to backend
      const response = await fetch(API_URL);
      const data = await response.json();
      
      if (data.success) {
        setBooks(data.data);
      } else {
        setError('Failed to fetch books');
      }
    } catch (err) {
      // Handle network or server errors
      setError('Unable to connect to server. Make sure the backend is running.');
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Function to add a new book via the backend API
   * @param {Object} bookData - The book data from the form
   */
  const addBook = async (bookData) => {
    try {
      setError(null);
      
      // Make POST request to backend
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookData),
      });
      
      const data = await response.json();
      
      if (data.success) {
        // Add new book to state without page reload
        setBooks(prevBooks => [data.data, ...prevBooks]);
        setSuccessMessage('Book added successfully!');
        
        // Clear success message after 3 seconds
        setTimeout(() => setSuccessMessage(''), 3000);
        return true;
      } else {
        setError(data.message || 'Failed to add book');
        return false;
      }
    } catch (err) {
      // Handle network or server errors
      setError('Failed to add book. Please try again.');
      console.error('Add book error:', err);
      return false;
    }
  };

  /**
   * Function to delete a book via the backend API
   * @param {string} id - The ID of the book to delete
   */
  const deleteBook = async (id) => {
    try {
      setError(null);
      
      // Make DELETE request to backend
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      
      const data = await response.json();
      
      if (data.success) {
        // Remove book from state without page reload
        setBooks(prevBooks => prevBooks.filter(book => book._id !== id));
        setSuccessMessage('Book deleted successfully!');
        
        // Clear success message after 3 seconds
        setTimeout(() => setSuccessMessage(''), 3000);
      } else {
        setError(data.message || 'Failed to delete book');
      }
    } catch (err) {
      // Handle network or server errors
      setError('Failed to delete book. Please try again.');
      console.error('Delete book error:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-library-950 via-library-900 to-library-800">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>
      
      <div className="relative z-10 container mx-auto px-4 py-8 max-w-6xl">
        {/* Header Section */}
        <header className="text-center mb-12">
          <div className="inline-flex items-center justify-center mb-4">
            <svg className="w-12 h-12 text-accent-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.18l6.9 3.45L12 11.08 5.1 7.63 12 4.18zM4 8.82l7 3.5v7.86l-7-3.5V8.82zm9 11.36v-7.86l7-3.5v7.86l-7 3.5z"/>
            </svg>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">
            Smart Library System
          </h1>
          <p className="text-library-300 text-lg font-light">
            Manage your book collection with ease
          </p>
        </header>

        {/* Success Message */}
        {successMessage && (
          <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-300 text-center animate-pulse">
            ✓ {successMessage}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 text-center">
            ⚠ {error}
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Book Entry Form - Left Column */}
          <div className="lg:col-span-1">
            <BookForm onAddBook={addBook} />
          </div>

          {/* Book List - Right Column */}
          <div className="lg:col-span-2">
            <BookList 
              books={books} 
              onDeleteBook={deleteBook} 
              loading={loading} 
            />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-library-400 text-sm">
          <p>Smart Library System © 2026 | MERN Stack Application</p>
        </footer>
      </div>
    </div>
  );
}

export default App;

