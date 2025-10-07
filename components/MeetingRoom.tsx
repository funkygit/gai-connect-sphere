
import React, { useState, useEffect } from 'react';
import { User, Participant } from '../types';
import VideoTile from './VideoTile';
import ControlBar from './ControlBar';

interface MeetingRoomProps {
  user: User;
  meetingId: string;
  localStream: MediaStream;
  onLeave: () => void;
}

const MOCK_PARTICIPANTS_INFO: User[] = [
    { id: 'u4', name: 'John Doe', email: 'john@example.com', avatarUrl: 'https://picsum.photos/seed/u4/200', status: 'active' },
    { id: 'u5', name: 'Jane Smith', email: 'jane@example.com', avatarUrl: 'https://picsum.photos/seed/u5/200', status: 'active' },
    { id: 'u6', name: 'Sam Wilson', email: 'sam@example.com', avatarUrl: 'https://picsum.photos/seed/u6/200', status: 'active' },
];


const MeetingRoom: React.FC<MeetingRoomProps> = ({ user, meetingId, localStream, onLeave }) => {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(false);

  useEffect(() => {
    const localParticipant: Participant = {
      user,
      stream: localStream,
      isMuted: false,
      isCameraOff: false,
      isLocal: true,
    };

    const remoteParticipants: Participant[] = MOCK_PARTICIPANTS_INFO.map(u => ({
        user: u,
        isMuted: Math.random() > 0.5,
        isCameraOff: Math.random() > 0.3,
    }));
    
    setParticipants([localParticipant, ...remoteParticipants]);
  }, [user, localStream]);

  const toggleMute = () => {
    const newMutedState = !isMuted;
    setIsMuted(newMutedState);
    localStream.getAudioTracks().forEach(track => (track.enabled = !newMutedState));
    setParticipants(prev => prev.map(p => p.isLocal ? { ...p, isMuted: newMutedState } : p));
  };
  
  const toggleCamera = () => {
    const newCameraState = !isCameraOff;
    setIsCameraOff(newCameraState);
    localStream.getVideoTracks().forEach(track => (track.enabled = !newCameraState));
    setParticipants(prev => prev.map(p => p.isLocal ? { ...p, isCameraOff: newCameraState } : p));
  };

  const getGridClasses = (count: number) => {
    if (count <= 1) return 'grid-cols-1';
    if (count <= 2) return 'grid-cols-2';
    if (count <= 4) return 'grid-cols-2';
    if (count <= 9) return 'grid-cols-3';
    return 'grid-cols-4';
  };

  return (
    <div className="flex flex-col h-screen bg-black">
      <header className="p-4 bg-gray-900/50 absolute top-0 left-0 z-10">
        <h1 className="text-xl font-semibold">Meeting: {meetingId}</h1>
      </header>
      <main className="flex-1 p-4 pt-20 pb-28">
         <div className={`grid ${getGridClasses(participants.length)} gap-4 h-full w-full`}>
            {participants.map(p => (
                <VideoTile key={p.user.id} participant={p} />
            ))}
         </div>
      </main>
      <footer className="absolute bottom-0 left-0 right-0 z-10 flex justify-center p-4">
        <ControlBar
            isMuted={isMuted}
            isCameraOff={isCameraOff}
            onToggleMute={toggleMute}
            onToggleCamera={toggleCamera}
            onLeave={onLeave}
        />
      </footer>
    </div>
  );
};

export default MeetingRoom;
