import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../app/store';
import { logout } from '../features/authSlice';
import { LogOut} from 'lucide-react';
import { Link } from 'react-router-dom';
import img4 from "../assets/img4.png"

const Profile: React.FC = () => {
    const dispatch = useDispatch();

    const { user, isLoggedIn } = useSelector(
        (state: RootState) => state.auth
    );

    if (!isLoggedIn) {
        return (
            <div className="min-h-screen flex items-center justify-center text-white bg-black">
                <p>Please login to view your profile.</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white pt-24 px-6">

            <div className="max-w-3xl mx-auto bg-zinc-900 p-8 rounded-xl shadow-lg">

                {/* Header */}
                <div className="flex items-center space-x-4 border-b border-zinc-700 pb-6">
                    {/* <div className="w-14 h-14 rounded-full bg-yellow-500 flex items-center justify-center">
                        <User className="text-black" />
                    </div> */}
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-yellow-500">

     {/* <img
        src={img4}
        alt="Profile"
        className="w-full h-full object-cover"
    /> */}
    {/* <img
  src={user?.avatar || '/default-avatar.png'}
  alt="Profile"
  className="w-16 h-16 rounded-full object-cover border-2 border-yellow-500"
/> */}

<div className="w-16 h-16 rounded-full bg-yellow-500 flex items-center justify-center text-black text-2xl font-bold border-2 border-yellow-500">
  {user?.name?.charAt(0).toUpperCase()}
</div>




</div>

                    <div>
                        <h1 className="text-2xl font-bold">
                            {user?.name || 'User'}
                        </h1>
                        <p className="text-gray-400">{user?.email}</p>
                    </div>
                </div>

                {/* Profile Details */}
                <div className="mt-6 space-y-4">

                    <div className="bg-zinc-800 p-4 rounded-lg">
                        <p className="text-gray-400 text-sm">Full Name</p>
                        <p className="text-lg">{user?.name}</p>
                    </div>

                    <div className="bg-zinc-800 p-4 rounded-lg">
                        <p className="text-gray-400 text-sm">Email</p>
                        <p className="text-lg">{user?.email}</p>
                    </div>

                    <div className="bg-zinc-800 p-4 rounded-lg">
                        <p className="text-gray-400 text-sm">Account Status</p>
                        <p className="text-green-400">Active</p>
                    </div>
                </div>

                {/* Actions */}
                <div className="mt-8 flex flex-col sm:flex-row gap-4">

                    <Link
                        to="/wishlist"
                        className="bg-yellow-500 text-black px-5 py-2 rounded-md text-center font-medium hover:bg-yellow-400 transition"
                    >
                        Go to Wishlist
                    </Link>

                    <Link
                        to="/shop"
                        className="bg-zinc-700 px-5 py-2 rounded-md text-center hover:bg-zinc-600 transition"
                    >
                        Continue Shopping
                    </Link>

                    <button
                        onClick={() => dispatch(logout())}
                        className="flex items-center justify-center gap-2 bg-red-600 px-5 py-2 rounded-md hover:bg-red-500 transition"
                    >
                        <LogOut size={18} />
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Profile;