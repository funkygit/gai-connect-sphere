
import React, { useState, useCallback } from 'react';
import { User, Page } from './types';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import UserManagement from './components/UserManagement';
import MeetingLobby from './components/MeetingLobby';
import MeetingRoom from './components/MeetingRoom';

const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Alex Johnson', email: 'alex@example.com', avatarUrl: 'https://picsum.photos/seed/u1/200', status: 'active' },
  { id: 'u2', name: 'Maria Garcia', email: 'maria@example.com', avatarUrl: 'https://picsum.photos/seed/u2/200', status: 'active' },
  { id: 'u3', name: 'Chen Wei', email: 'chen@example.com', avatarUrl: 'https://picsum.photos/seed/u3/200', status: 'disabled' },
];


const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.LOGIN);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [meetingId, setMeetingId] = useState<string | null>(null);
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setCurrentPage(Page.DASHBOARD);
  };
  
  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage(Page.LOGIN);
    if(localStream) {
      localStream.getTracks().forEach(track => track.stop());
      setLocalStream(null);
    }
  };

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
  };

  const startMeeting = () => {
    const newMeetingId = `meeting-${Date.now()}`;
    setMeetingId(newMeetingId);
    setCurrentPage(Page.MEETING_LOBBY);
  };
  
  const joinMeeting = (stream: MediaStream) => {
    setLocalStream(stream);
    setCurrentPage(Page.MEETING_ROOM);
  };

  const leaveMeeting = () => {
    if (localStream) {
        localStream.getTracks().forEach(track => track.stop());
        setLocalStream(null);
    }
    setMeetingId(null);
    setCurrentPage(Page.DASHBOARD);
  };

  const renderPage = () => {
    switch (currentPage) {
      case Page.LOGIN:
        return <Login users={users.filter(u => u.status === 'active')} onLogin={handleLogin} />;
      case Page.DASHBOARD:
        return currentUser && <Dashboard user={currentUser} onStartMeeting={startMeeting} onManageUsers={() => navigateTo(Page.USER_MANAGEMENT)} onLogout={handleLogout}/>;
      case Page.USER_MANAGEMENT:
        return <UserManagement users={users} setUsers={setUsers} onBack={() => navigateTo(Page.DASHBOARD)} />;
      case Page.MEETING_LOBBY:
        return currentUser && meetingId && <MeetingLobby user={currentUser} meetingId={meetingId} onJoin={joinMeeting} onLeave={leaveMeeting} />;
      case Page.MEETING_ROOM:
        return currentUser && meetingId && localStream && <MeetingRoom user={currentUser} meetingId={meetingId} localStream={localStream} onLeave={leaveMeeting} />;
      default:
        return <Login users={users.filter(u => u.status === 'active')} onLogin={handleLogin} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      {renderPage()}
    </div>
  );
};

export default App;
