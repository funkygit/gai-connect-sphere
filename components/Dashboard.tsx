
import React from 'react';
import { User } from '../types';
import Icon from './Icon';
import { ICONS } from '../constants';

interface DashboardProps {
  user: User;
  onStartMeeting: () => void;
  onManageUsers: () => void;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onStartMeeting, onManageUsers, onLogout }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-900">
       <header className="absolute top-0 right-0 p-6 flex items-center space-x-4">
          <div className="text-right">
              <p className="font-semibold">{user.name}</p>
              <p className="text-sm text-gray-400">{user.email}</p>
          </div>
          <img src={user.avatarUrl} alt={user.name} className="w-12 h-12 rounded-full" />
          <button onClick={onLogout} className="p-2 rounded-full hover:bg-gray-700 transition">
             <Icon path={ICONS.LOGOUT} className="w-6 h-6 text-gray-400"/>
          </button>
      </header>

      <main className="text-center">
        <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl">
          Welcome to <span className="text-indigo-400">ConnectSphere</span>
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-xl text-gray-300">
          High-quality video conferencing, simplified. Start your meeting with a single click.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
          <button
            onClick={onStartMeeting}
            className="flex items-center gap-3 w-full sm:w-auto justify-center px-8 py-4 text-lg font-semibold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50 transition-transform transform hover:scale-105"
          >
            <Icon path={ICONS.VIDEOCAM} />
            New Meeting
          </button>
          <button
            onClick={onManageUsers}
            className="flex items-center gap-3 w-full sm:w-auto justify-center px-8 py-4 text-lg font-semibold text-white bg-gray-700 rounded-xl hover:bg-gray-600 focus:outline-none focus:ring-4 focus:ring-gray-500 focus:ring-opacity-50 transition-transform transform hover:scale-105"
          >
            <Icon path={ICONS.USERS} />
            Manage Users
          </button>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
