
import React from 'react';
import { User } from '../types';
import Icon from './Icon';
import { ICONS } from '../constants';

interface UserManagementProps {
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  onBack: () => void;
}

const UserManagement: React.FC<UserManagementProps> = ({ users, setUsers, onBack }) => {

  const toggleUserStatus = (userId: string) => {
    setUsers(users.map(user =>
      user.id === userId
        ? { ...user, status: user.status === 'active' ? 'disabled' : 'active' }
        : user
    ));
  };
  
  return (
    <div className="min-h-screen p-4 sm:p-6 md:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-8">
            <button onClick={onBack} className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition">
                <Icon path={ICONS.ARROW_LEFT} className="w-5 h-5"/>
                Back to Dashboard
            </button>
            <h1 className="text-3xl font-bold text-center">User Management</h1>
            <div/>
        </header>

        <div className="bg-gray-800 rounded-xl shadow-lg">
          <ul className="divide-y divide-gray-700">
            {users.map(user => (
              <li key={user.id} className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img src={user.avatarUrl} alt={user.name} className="w-12 h-12 rounded-full" />
                  <div>
                    <p className="font-semibold text-lg">{user.name}</p>
                    <p className="text-gray-400">{user.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                   <span className={`px-3 py-1 text-sm font-medium rounded-full ${user.status === 'active' ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
                    {user.status}
                  </span>
                  <button
                    onClick={() => toggleUserStatus(user.id)}
                    className={`px-4 py-2 rounded-lg transition ${
                      user.status === 'active' 
                        ? 'bg-yellow-600 hover:bg-yellow-700' 
                        : 'bg-green-600 hover:bg-green-700'
                    }`}
                  >
                    {user.status === 'active' ? 'Disable' : 'Enable'}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
