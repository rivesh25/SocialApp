import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const CreatePost = () => {
    const [preview, setPreview] = useState(null)
    const [loading, setLoading] = useState(false)
    const [caption, setCaption] = useState('')
    const [file, setFile] = useState(null)
    const navigate = useNavigate()

    const handleImageChange = (e) => {
        const f = e.target.files[0]
        if (f) {
            setFile(f)
            setPreview(URL.createObjectURL(f))
        }
    }

    const handleRemoveImage = (e) => {
        e.preventDefault()
        e.stopPropagation()
        setPreview(null)
        setFile(null)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!file || !caption.trim()) return
        setLoading(true)
        try {
            const formData = new FormData(e.target)
            await axios.post('http://localhost:3000/create-post', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            })
            navigate('/feed')
        } catch (err) {
            setLoading(false)
        }
    }

    const isValid = file && caption.trim().length > 0

    return (
        <section className='create-post-section'>
            <div className='create-post-card'>
                <div className='create-post-header'>
                    <div className='create-post-icon'>&#10024;</div>
                    <div className='create-post-text'>
                        <h2 className='create-post-title'>New Post</h2>
                        <p className='create-post-subtitle'>Share a moment with the world</p>
                    </div>
                </div>
                <form className='create-post-form' onSubmit={handleSubmit}>
                    <label className='file-label'>
                        {preview
                            ? <div style={{ position: 'relative' }}>
                                <img src={preview} alt='Preview' className='image-preview' />
                                <button
                                    type="button"
                                    onClick={handleRemoveImage}
                                    style={{
                                        position: 'absolute',
                                        top: 10,
                                        right: 10,
                                        width: 30,
                                        height: 30,
                                        borderRadius: '50%',
                                        background: 'rgba(0,0,0,0.6)',
                                        color: '#fff',
                                        border: 'none',
                                        cursor: 'pointer',
                                        fontSize: '0.9rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        backdropFilter: 'blur(4px)',
                                    }}
                                    aria-label="Remove image"
                                >&#10005;</button>
                            </div>
                            : <div className='file-placeholder'>
                                <div className='file-icon'>&#128247;</div>
                                <div className='file-placeholder-text'>
                                    Click to upload a photo
                                    <span>PNG, JPG, WEBP up to 10MB</span>
                                </div>
                            </div>
                        }
                        <input type="file" name='image' accept='image/*' onChange={handleImageChange} hidden />
                    </label>
                    <textarea
                        name='caption'
                        placeholder='Write a caption...'
                        required
                        className='caption-input'
                        rows={3}
                        value={caption}
                        onChange={(e) => setCaption(e.target.value)}
                        maxLength={500}
                    />
                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <span style={{ fontSize: '0.75rem', color: caption.length >= 480 ? '#ef4444' : '#8b949e' }}>
                            {caption.length}/500
                        </span>
                    </div>
                    <button
                        type="submit"
                        className='submit-btn'
                        disabled={!isValid || loading}
                    >
                        {loading ? 'Sharing...' : 'Share Post'}
                    </button>
                </form>
            </div>
        </section>
    )
}

export default CreatePost
