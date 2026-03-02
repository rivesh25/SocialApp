import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

const AVATAR_COLORS = [
    ['#6366f1', '#8b5cf6'],
    ['#ec4899', '#f43f5e'],
    ['#14b8a6', '#06b6d4'],
    ['#f59e0b', '#f97316'],
    ['#22c55e', '#10b981'],
    ['#8b5cf6', '#a855f7'],
]

const getInitials = (id) => {
    const names = ['AJ', 'BK', 'CL', 'DM', 'EN', 'FO']
    return names[(id - 1) % names.length] || 'U'
}

const getAvatarGradient = (id) => {
    const [start, end] = AVATAR_COLORS[(id - 1) % AVATAR_COLORS.length]
    return `linear-gradient(135deg, ${start} 0%, ${end} 100%)`
}

const getRelativeTime = (id) => {
    const times = ['2m ago', '15m ago', '1h ago', '3h ago', '6h ago', 'Yesterday']
    return times[(id - 1) % times.length]
}

const PostCard = ({ post }) => {
    const [liked, setLiked] = useState(false)
    const [likes, setLikes] = useState(Math.floor(Math.random() * 120) + 1)
    const [imgLoaded, setImgLoaded] = useState(false)

    const handleLike = () => {
        setLiked(prev => !prev)
        setLikes(prev => liked ? prev - 1 : prev + 1)
    }

    const handleDoubleClick = () => {
        if (!liked) {
            setLiked(true)
            setLikes(prev => prev + 1)
        }
    }

    return (
        <div className='post-card'>
            <div className='post-header'>
                <div
                    className='post-avatar'
                    style={{ background: getAvatarGradient(post.id || 1) }}
                >
                    {getInitials(post.id || 1)}
                </div>
                <div className='post-user-info'>
                    <span className='post-username'>user_{post.id || 1}</span>
                    <span className='post-time'>{getRelativeTime(post.id || 1)}</span>
                </div>
            </div>
            <div className='post-image-wrapper' onDoubleClick={handleDoubleClick}>
                {!imgLoaded && (
                    <div style={{
                        width: '100%',
                        height: 300,
                        background: 'linear-gradient(135deg, #f0f2f5 25%, #e8eaed 50%, #f0f2f5 75%)',
                        backgroundSize: '200% 100%',
                        animation: 'shimmer 1.5s infinite',
                    }} />
                )}
                <img
                    src={post.image}
                    alt='Post'
                    onLoad={() => setImgLoaded(true)}
                    style={{ display: imgLoaded ? 'block' : 'none' }}
                />
            </div>
            <div className='post-footer'>
                <div className='post-actions'>
                    <button
                        className={`action-btn${liked ? ' liked' : ''}`}
                        onClick={handleLike}
                        aria-label='Like'
                    >
                        <span className='heart-icon'>{liked ? '♥' : '♡'}</span>
                        <span>{likes}</span>
                    </button>
                </div>
                <div className='post-caption'>
                    <p><strong>user_{post.id || 1}</strong>{post.caption}</p>
                </div>
            </div>
        </div>
    )
}

const Feed = () => {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        axios.get('http://localhost:3000/posts')
            .then((res) => {
                setPosts(res.data.posts)
                setLoading(false)
            })
            .catch(() => {
                setLoading(false)
            })
    }, [])

    if (loading) {
        return (
            <section className='feed-section'>
                <div className='loading-container'>
                    <div className='spinner' />
                    <span className='loading-text'>Loading posts...</span>
                </div>
            </section>
        )
    }

    return (
        <section className='feed-section'>
            {posts.length > 0 ? (
                posts.map((post, idx) => (
                    <PostCard key={post._id || post.id || idx} post={{ ...post, id: post.id || idx + 1 }} />
                ))
            ) : (
                <div className='empty-feed'>
                    <div className='empty-feed-icon'>&#128248;</div>
                    <p>No posts yet.<br />Be the first to share something!</p>
                    <Link to="/create-post" className='empty-feed-cta'>
                        &#43; Create Post
                    </Link>
                </div>
            )}
        </section>
    )
}

export default Feed
