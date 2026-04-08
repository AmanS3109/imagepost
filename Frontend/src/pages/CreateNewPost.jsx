import React, { useState, useRef } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const MAX_CAPTION_LENGTH = 2200;

export const CreatePost = () => {
  const navigate = useNavigate();
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [caption, setCaption] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onload = (event) => setImagePreview(event.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onload = (event) => setImagePreview(event.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = (e) => {
    e.stopPropagation();
    setImagePreview(null);
    setImageFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleCaptionChange = (e) => {
    if (e.target.value.length <= MAX_CAPTION_LENGTH) {
      setCaption(e.target.value);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!imageFile || isSubmitting) return;

    setIsSubmitting(true);

    const formData = new FormData();
    formData.append('image', imageFile);
    formData.append('caption', caption);

    try {
      await axios.post('http://localhost:3000/api/posts', formData);
      navigate('/');
    } catch (err) {
      console.error('Error creating post:', err);
      alert(err.response?.data?.message || 'Error creating post. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isValid = imageFile !== null;

  return (
    <div className="create-page" id="create-post-page">
      <h1 className="create-page__title">Create new post</h1>

      <form className="create-page__form" onSubmit={handleSubmit}>
        {/* Drop zone / Image preview */}
        <div
          className={`create-page__dropzone ${isDragging ? 'create-page__dropzone--active' : ''} ${imagePreview ? 'create-page__dropzone--has-image' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          {imagePreview ? (
            <div className="create-page__preview">
              <img src={imagePreview} alt="Preview" />
              <button
                type="button"
                className="create-page__preview-remove"
                onClick={handleRemoveImage}
                aria-label="Remove image"
                id="remove-image-btn"
              >
                <svg viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          ) : (
            <>
              <div className="create-page__dropzone-icon">
                <svg viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M1.5 6a2.25 2.25 0 0 1 2.25-2.25h16.5A2.25 2.25 0 0 1 22.5 6v12a2.25 2.25 0 0 1-2.25 2.25H3.75A2.25 2.25 0 0 1 1.5 18V6ZM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0 0 21 18v-1.94l-2.69-2.689a1.5 1.5 0 0 0-2.12 0l-.88.879.97.97a.75.75 0 1 1-1.06 1.06l-5.16-5.159a1.5 1.5 0 0 0-2.12 0L3 16.061Zm10.125-7.81a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="create-page__dropzone-text">
                Drag photos here
              </span>
              <span className="create-page__dropzone-hint">or click to browse</span>
            </>
          )}
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleFileChange}
            ref={fileInputRef}
            id="image-file-input"
          />
        </div>

        {/* Caption */}
        <div className="create-page__caption-wrapper">
          <textarea
            className="create-page__caption"
            name="caption"
            placeholder="Write a caption..."
            value={caption}
            onChange={handleCaptionChange}
            id="caption-input"
          />
          <span
            className={`create-page__char-count ${caption.length > MAX_CAPTION_LENGTH - 100 ? 'create-page__char-count--warn' : ''}`}
          >
            {caption.length}/{MAX_CAPTION_LENGTH}
          </span>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="create-page__submit"
          disabled={!isValid || isSubmitting}
          id="submit-post-btn"
        >
          {isSubmitting ? (
            <>
              <div className="spinner"></div>
              Sharing...
            </>
          ) : (
            'Share'
          )}
        </button>
      </form>
    </div>
  );
};