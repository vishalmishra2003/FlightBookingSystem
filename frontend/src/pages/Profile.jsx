import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const Profile = () => {
    const [profileImage, setProfileImage] = useState('https://i.pravatar.cc/40');
    const [uploadError, setUploadError] = useState('');
    const navigate = useNavigate()

    const userInfo = JSON.parse(localStorage.getItem('userInfo')).user
    // console.log(userInfo)
    const [userData] = useState({
        name: userInfo.fullName,
        email: userInfo.email,
        displayEmail: userInfo.email,
        password: '************',
        phone: '+1 000-000-0000',
        address: 'St 32 main downtown, Los Angeles, California, USA',
        dateOfBirth: '01-01-1992'
    });

    const handleImageUpload = (event) => {
        const file = event.target.files[0];
        setUploadError('');

        if (file) {
            // Check file size (5MB = 5 * 1024 * 1024 bytes)
            const maxSize = 5 * 1024 * 1024;
            if (file.size > maxSize) {
                setUploadError('File size must be less than 5MB');
                return;
            }

            // Check file type
            const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
            if (!validTypes.includes(file.type)) {
                setUploadError('Please upload a valid image file (JPEG, PNG, GIF)');
                return;
            }

            // Create preview
            const reader = new FileReader();
            reader.onload = (e) => {
                setProfileImage(e.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const triggerFileInput = () => {
        document.getElementById('profile-image-input').click();
    };

    const handleLogout = () => {
        localStorage.removeItem('userInfo')
        navigate('/')
    }

    return (
        <div className="account-profile-container">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-8 col-md-10">
                        <div className="profile-header text-center mb-5">
                            <div className="profile-image-wrapper">
                                <img
                                    src={profileImage}
                                    alt="Profile"
                                    className="profile-image"
                                />
                                <div className="edit-icon" onClick={triggerFileInput}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M3 17.25V21H6.75L17.81 9.94L14.06 6.19L3 17.25ZM20.71 7.04C21.1 6.65 21.1 6.02 20.71 5.63L18.37 3.29C17.98 2.9 17.35 2.9 16.96 3.29L15.13 5.12L18.88 8.87L20.71 7.04Z" fill="currentColor" />
                                    </svg>
                                </div>
                                <input
                                    type="file"
                                    id="profile-image-input"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    style={{ display: 'none' }}
                                />
                            </div>

                            {uploadError && (
                                <div className="alert alert-danger mt-3" role="alert">
                                    {uploadError}
                                </div>
                            )}

                            <h2 className="profile-name">{userData.name}</h2>
                            <p className="profile-email">{userData.email}</p>
                            <button className='btn btn-danger' onClick={handleLogout}>Logout</button>
                        </div>

                        {/* Account Section */}
                        <div className="account-section">
                            <h3 className="section-title">Account</h3>

                            <div className="account-fields">

                                {/* Name Field */}
                                <div className="account-field">
                                    <div className="field-content">
                                        <label className="field-label">Name</label>
                                        <div className="field-value">{userData.name}</div>
                                    </div>
                                    <button className="change-btn">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M3 17.25V21H6.75L17.81 9.94L14.06 6.19L3 17.25ZM20.71 7.04C21.1 6.65 21.1 6.02 20.71 5.63L18.37 3.29C17.98 2.9 17.35 2.9 16.96 3.29L15.13 5.12L18.88 8.87L20.71 7.04Z" fill="currentColor" />
                                        </svg>
                                        Change
                                    </button>
                                </div>

                                {/* Email Field */}
                                <div className="account-field">
                                    <div className="field-content">
                                        <label className="field-label">Email</label>
                                        <div className="field-value">{userData.displayEmail}</div>
                                    </div>
                                    <button className="add-email-btn">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M19 13H13V19H11V13H5V11H11V5H13V11H19V13Z" fill="currentColor" />
                                        </svg>
                                        Add another email
                                    </button>
                                </div>

                                {/* Password Field */}
                                <div className="account-field">
                                    <div className="field-content">
                                        <label className="field-label">Password</label>
                                        <div className="field-value">{userData.password}</div>
                                    </div>
                                    <button className="change-btn">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M3 17.25V21H6.75L17.81 9.94L14.06 6.19L3 17.25ZM20.71 7.04C21.1 6.65 21.1 6.02 20.71 5.63L18.37 3.29C17.98 2.9 17.35 2.9 16.96 3.29L15.13 5.12L18.88 8.87L20.71 7.04Z" fill="currentColor" />
                                        </svg>
                                        Change
                                    </button>
                                </div>

                                {/* Phone Number Field */}
                                <div className="account-field">
                                    <div className="field-content">
                                        <label className="field-label">Phone number</label>
                                        <div className="field-value">{userData.phone}</div>
                                    </div>
                                </div>

                                {/* Address Field */}
                                <div className="account-field">
                                    <div className="field-content">
                                        <label className="field-label">Address</label>
                                        <div className="field-value">{userData.address}</div>
                                    </div>
                                    <button className="change-btn">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M3 17.25V21H6.75L17.81 9.94L14.06 6.19L3 17.25ZM20.71 7.04C21.1 6.65 21.1 6.02 20.71 5.63L18.37 3.29C17.98 2.9 17.35 2.9 16.96 3.29L15.13 5.12L18.88 8.87L20.71 7.04Z" fill="currentColor" />
                                        </svg>
                                        Change
                                    </button>
                                </div>

                                {/* Date of Birth Field */}
                                <div className="account-field">
                                    <div className="field-content">
                                        <label className="field-label">Date of birth</label>
                                        <div className="field-value">{userData.dateOfBirth}</div>
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};