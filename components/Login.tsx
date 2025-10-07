
import React from 'react';
import { User } from '../types';

interface LoginProps {
  users: User[];
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ users, onLogin }) => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 to-slate-800">
      <div className="w-full max-w-md p-8 space-y-8 bg-gray-800 rounded-2xl shadow-2xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white tracking-tight">ConnectSphere</h1>
          <p className="mt-2 text-lg text-gray-400">Select a profile to sign in</p>
        </div>
        <div className="space-y-4">
          {users.map((user) => (
            <button
              key={user.id}
              onClick={() => onLogin(user)}
              className="w-full flex items-center p-4 bg-gray-700 rounded-xl hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 transition-all duration-300 transform hover:scale-105"
            >
              <img className="w-12 h-12 rounded-full" src={user.avatarUrl} alt={user.name} />
              <div className="ml-4 text-left">
                <p className="text-lg font-semibold text-white">{user.name}</p>
                <p className="text-sm text-gray-400">{user.email}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Login;
