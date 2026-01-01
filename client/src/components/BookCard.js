/**
 * BookCard Component - Individual Book Display
 * 
 * A reusable component that displays a single book's information
 * in a card format with a delete button.
 * 
 * Props:
 * - book: Object containing book details (title, author, isbn, year)
 * - onDelete: Function to call when delete button is clicked
 */

import React, { useState } from 'react';

function BookCard({ book, onDelete }) {
  // State to track if delete is in progress
  const [isDeleting, setIsDeleting] = useState(false);

  /**
   * Handle delete button click
   * Calls the onDelete prop with the book's ID
   */
  const handleDelete = async () => {
    setIsDeleting(true);
    await onDelete(book._id);
    setIsDeleting(false);
  };

  // Generate a color based on the book title for visual variety
  const colors = [
    'from-rose-500/20 to-rose-600/20 border-rose-500/30',
    'from-blue-500/20 to-blue-600/20 border-blue-500/30',
    'from-emerald-500/20 to-emerald-600/20 border-emerald-500/30',
    'from-violet-500/20 to-violet-600/20 border-violet-500/30',
    'from-amber-500/20 to-amber-600/20 border-amber-500/30',
    'from-cyan-500/20 to-cyan-600/20 border-cyan-500/30',
  ];
  const colorIndex = book.title.length % colors.length;
  const cardColor = colors[colorIndex];

  return (
    <div className={`group relative bg-gradient-to-br ${cardColor} backdrop-blur-sm rounded-xl p-5 border transition-all duration-300 hover:scale-[1.02] hover:shadow-lg`}>
      {/* Book Information */}
      <div className="pr-12">
        {/* Book Title */}
        <h3 className="font-display text-lg font-semibold text-white mb-2 line-clamp-2">
          {book.title}
        </h3>
        
        {/* Author */}
        <p className="text-library-200 text-sm mb-3 flex items-center gap-2">
          <svg className="w-4 h-4 text-library-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          {book.author}
        </p>
        
        {/* ISBN and Year */}
        <div className="flex flex-wrap gap-3 text-xs">
          <span className="px-2.5 py-1 bg-library-900/50 rounded-md text-library-300">
            ISBN: {book.isbn}
          </span>
          <span className="px-2.5 py-1 bg-library-900/50 rounded-md text-library-300">
            Year: {book.year}
          </span>
        </div>
      </div>

      {/* Delete Button - Positioned in top right corner */}
      <button
        onClick={handleDelete}
        disabled={isDeleting}
        className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center bg-red-500/20 text-red-400 rounded-lg border border-red-500/30 opacity-60 group-hover:opacity-100 hover:bg-red-500 hover:text-white hover:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
        title="Delete this book"
        aria-label="Delete book"
      >
        {isDeleting ? (
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        ) : (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        )}
      </button>
    </div>
  );
}

export default BookCard;

