import React, { useState } from 'react';

function AddGameForm({ onAddGame }) {
  const [formData, setFormData] = useState({
    name: '',
    genre: '',
    platform: '',
    rating: '',
    year: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.genre.trim()) {
      newErrors.genre = 'Genre is required';
    }

    if (!formData.platform.trim()) {
      newErrors.platform = 'Platform is required';
    }

    const rating = parseFloat(formData.rating);
    if (!formData.rating || isNaN(rating) || rating < 0 || rating > 10) {
      newErrors.rating = 'Rating must be between 0 and 10';
    }

    const year = parseInt(formData.year);
    if (!formData.year || isNaN(year) || year < 1970 || year > 2030) {
      newErrors.year = 'Year must be between 1970 and 2030';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onAddGame({
        name: formData.name.trim(),
        genre: formData.genre.trim(),
        platform: formData.platform.trim(),
        rating: parseFloat(formData.rating),
        year: parseInt(formData.year)
      });
      
      // Reset form
      setFormData({
        name: '',
        genre: '',
        platform: '',
        rating: '',
        year: ''
      });
    }
  };

  return (
    <div className="add-game-section">
      <h2 style={{ marginBottom: '25px', color: '#333' }}>Add New Game</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Game Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            className="form-input"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter game name"
          />
          {errors.name && <span style={{ color: 'red', fontSize: '0.9rem' }}>{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="genre">Genre *</label>
          <input
            type="text"
            id="genre"
            name="genre"
            className="form-input"
            value={formData.genre}
            onChange={handleChange}
            placeholder="e.g., RPG, Action, Adventure"
          />
          {errors.genre && <span style={{ color: 'red', fontSize: '0.9rem' }}>{errors.genre}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="platform">Platform *</label>
          <input
            type="text"
            id="platform"
            name="platform"
            className="form-input"
            value={formData.platform}
            onChange={handleChange}
            placeholder="e.g., PC, PlayStation, Multi"
          />
          {errors.platform && <span style={{ color: 'red', fontSize: '0.9rem' }}>{errors.platform}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="rating">Rating (0-10) *</label>
          <input
            type="number"
            id="rating"
            name="rating"
            className="form-input"
            value={formData.rating}
            onChange={handleChange}
            placeholder="Enter rating (e.g., 9.5)"
            step="0.1"
            min="0"
            max="10"
          />
          {errors.rating && <span style={{ color: 'red', fontSize: '0.9rem' }}>{errors.rating}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="year">Release Year *</label>
          <input
            type="number"
            id="year"
            name="year"
            className="form-input"
            value={formData.year}
            onChange={handleChange}
            placeholder="Enter release year"
            min="1970"
            max="2030"
          />
          {errors.year && <span style={{ color: 'red', fontSize: '0.9rem' }}>{errors.year}</span>}
        </div>

        <button type="submit" className="submit-btn">
          Add Game to Collection
        </button>
      </form>
    </div>
  );
}

export default AddGameForm;
