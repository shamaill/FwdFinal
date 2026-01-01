/**
 * BookList Component - Display All Books
 * 
 * A functional component that displays all books in a card format.
 * Each book card has a delete button with hover effects.
 * 
 * Props:
 * - books: Array of book objects to display
 * - onDeleteBook: Function to call when delete button is clicked
 * - loading: Boolean indicating if books are being fetched
 */

import React from 'react';
import BookCard from './BookCard';

function BookList({ books, onDeleteBook, loading }) {
  // Show loading spinner while fetching books
  if (loading) {
    return (
      <div className="bg-library-800/50 backdrop-blur-sm rounded-2xl p-8 border border-library-700/50 shadow-xl">
        <div className="flex flex-col items-center justify-center py-12">
          <svg className="animate-spin h-12 w-12 text-accent-400 mb-4" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <p className="text-library-300 text-lg">Loading books...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-library-800/50 backdrop-blur-sm rounded-2xl p-6 border border-library-700/50 shadow-xl">
      {/* Header with book count */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-2xl font-semibold text-white flex items-center gap-3">
          <span className="w-10 h-10 bg-library-600 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-library-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </span>
          Library Collection
        </h2>
        <span className="px-4 py-2 bg-library-700/50 rounded-full text-library-200 text-sm font-medium">
          {books.length} {books.length === 1 ? 'Book' : 'Books'}
        </span>
      </div>

      {/* Empty state when no books */}
      {books.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-24 h-24 mx-auto mb-6 bg-library-700/50 rounded-full flex items-center justify-center">
            <svg className="w-12 h-12 text-library-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h3 className="text-xl font-medium text-library-200 mb-2">No Books Yet</h3>
          <p className="text-library-400">Start by adding your first book to the library!</p>
        </div>
      ) : (
        /* Book cards grid - responsive layout */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {books.map((book) => (
            <BookCard 
              key={book._id} 
              book={book} 
              onDelete={onDeleteBook} 
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default BookList;

