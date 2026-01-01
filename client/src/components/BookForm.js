/**
 * BookForm Component - Book Entry Form
 * 
 * A functional component that provides a form for adding new books.
 * Uses useState hook to manage form inputs.
 * 
 * Props:
 * - onAddBook: Function to call when form is submitted
 */

import React, { useState } from 'react';

function BookForm({ onAddBook }) {
  // State to manage form input values using useState hook
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    year: ''
  });
  
  // State to track form submission status
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Handle input field changes
   * Updates the corresponding field in formData state
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  /**
   * Handle form submission
   * Prevents default form behavior and calls onAddBook prop
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Call the parent's addBook function
    const success = await onAddBook(formData);
    
    // Clear form if submission was successful
    if (success) {
      setFormData({
        title: '',
        author: '',
        isbn: '',
        year: ''
      });
    }
    
    setIsSubmitting(false);
  };

  return (
    <div className="bg-library-800/50 backdrop-blur-sm rounded-2xl p-6 border border-library-700/50 shadow-xl">
      <h2 className="font-display text-2xl font-semibold text-white mb-6 flex items-center gap-3">
        <span className="w-10 h-10 bg-accent-500 rounded-lg flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </span>
        Add New Book
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Book Title Input */}
        <div>
          <label 
            htmlFor="title" 
            className="block text-library-200 text-sm font-medium mb-2"
          >
            Book Title
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder="Enter book title"
            className="w-full px-4 py-3 bg-library-900/50 border border-library-600/50 rounded-xl text-white placeholder-library-400 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all duration-200"
          />
        </div>

        {/* Author Name Input */}
        <div>
          <label 
            htmlFor="author" 
            className="block text-library-200 text-sm font-medium mb-2"
          >
            Author Name
          </label>
          <input
            type="text"
            id="author"
            name="author"
            value={formData.author}
            onChange={handleChange}
            required
            placeholder="Enter author name"
            className="w-full px-4 py-3 bg-library-900/50 border border-library-600/50 rounded-xl text-white placeholder-library-400 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all duration-200"
          />
        </div>

        {/* ISBN Number Input */}
        <div>
          <label 
            htmlFor="isbn" 
            className="block text-library-200 text-sm font-medium mb-2"
          >
            ISBN Number
          </label>
          <input
            type="text"
            id="isbn"
            name="isbn"
            value={formData.isbn}
            onChange={handleChange}
            required
            placeholder="Enter ISBN number"
            className="w-full px-4 py-3 bg-library-900/50 border border-library-600/50 rounded-xl text-white placeholder-library-400 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all duration-200"
          />
        </div>

        {/* Publication Year Input */}
        <div>
          <label 
            htmlFor="year" 
            className="block text-library-200 text-sm font-medium mb-2"
          >
            Publication Year
          </label>
          <input
            type="number"
            id="year"
            name="year"
            value={formData.year}
            onChange={handleChange}
            required
            min="1000"
            max={new Date().getFullYear()}
            placeholder="Enter publication year"
            className="w-full px-4 py-3 bg-library-900/50 border border-library-600/50 rounded-xl text-white placeholder-library-400 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all duration-200"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 bg-gradient-to-r from-accent-500 to-accent-600 text-white font-semibold rounded-xl shadow-lg hover:from-accent-600 hover:to-accent-700 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:ring-offset-2 focus:ring-offset-library-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Adding Book...
            </span>
          ) : (
            'Add Book to Library'
          )}
        </button>
      </form>
    </div>
  );
}

export default BookForm;

