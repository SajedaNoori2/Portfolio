import React from 'react';
import './Profile.css';

const Profile = ({ photo, title, bio, name }) => {
    return (
        <section className="profile-section">
            <div className="container">
                <div className="profile-card">
                    <div className="profile-image">
                        <img 
                            src={photo || '#'} 
                            alt={name}
                        />
                    </div>
                    <div className="profile-info">
                        <h2>{name}</h2>
                        <h3>{title}</h3>
                        <p>{bio}</p>
                        <div className="profile-stats">
                            <div className="stat">
                                <span className="stat-number">1</span>
                                <span>Years of Learning</span>
                            </div>
                            <div className="stat">
                                <span className="stat-number">5+</span>
                                <span>Projects Completed</span>
                            </div>
                            
                            </div>
                        </div>
                    </div>
                </div>
            
        </section>
    );
};

export default Profile;