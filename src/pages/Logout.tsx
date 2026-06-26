import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { logout } from '../features/authSlice';
import { useNavigate } from 'react-router-dom';

const Logout: React.FC = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {

        // Logout user
        dispatch(logout());

        // Redirect after 2 sec
        setTimeout(() => {
            navigate('/login');
        }, 2000);

    }, [dispatch, navigate]);

    return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center">

            <div className="text-center">

                <h1 className="text-3xl font-bold mb-4">
                    Logged Out
                </h1>

                <p className="text-gray-400">
                    Redirecting to login page...
                </p>

            </div>

        </div>
    );
};

export default Logout;