
import React, { useState, useEffect, useRef } from 'react';
import { User } from '../types';
import Icon from './Icon';
import { ICONS } from '../constants';

interface MeetingLobbyProps {
  user: User;
  meetingId: string;
  onJoin: (stream: MediaStream) => void;
  onLeave: () => void;
}

const MeetingLobby: React.FC<MeetingLobbyProps> = ({ user, meetingId, onJoin, onLeave }) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const getMedia = async () => {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (err) {
        console.error('Error accessing media devices.', err);
        setError('Could not access your camera or microphone. Please check permissions.');
      }
    };

    getMedia();

    return () => {
      stream?.getTracks().forEach(track => track.stop());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (stream) {
      stream.getAudioTracks().forEach(track => track.enabled = !isMuted);
      stream.getVideoTracks().forEach(track => track.enabled = !isCameraOff);
    }
  }, [isMuted, isCameraOff, stream]);
  
  const handleJoin = () => {
    if (stream) {
      onJoin(stream);
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-900">
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <div className="w-full max-w-2xl aspect-video bg-black rounded-xl shadow-2xl relative overflow-hidden">
          {error ? (
            <div className="flex items-center justify-center h-full text-center text-red-400 p-4">{error}</div>
          ) : (
            <video ref={videoRef} autoPlay muted className="w-full h-full object-cover transform -scale-x-100"></video>
          )}
           {!isCameraOff && !error && (
            <div className="absolute bottom-4 left-4 bg-black/50 text-white px-3 py-1 rounded-md">{user.name}</div>
           )}
           {isCameraOff && !error && (
            <div className="flex items-center justify-center h-full">
                <img src={user.avatarUrl} alt={user.name} className="w-32 h-32 rounded-full"/>
            </div>
           )}
        </div>
        <div className="flex mt-6 space-x-4">
          <button onClick={() => setIsMuted(!isMuted)} className={`p-4 rounded-full transition ${isMuted ? 'bg-red-600' : 'bg-gray-700 hover:bg-gray-600'}`}>
            <Icon path={isMuted ? ICONS.MIC_OFF : ICONS.MIC} />
          </button>
          <button onClick={() => setIsCameraOff(!isCameraOff)} className={`p-4 rounded-full transition ${isCameraOff ? 'bg-red-600' : 'bg-gray-700 hover:bg-gray-600'}`}>
            <Icon path={isCameraOff ? ICONS.VIDEOCAM_OFF : ICONS.VIDEOCAM} />
          </button>
        </div>
      </div>
      <div className="w-full md:w-96 bg-gray-800 p-8 flex flex-col justify-center items-center md:items-start text-center md:text-left">
        <h2 className="text-3xl font-bold">Ready to join?</h2>
        <p className="text-gray-400 mt-2">Meeting ID: {meetingId}</p>
        <div className="mt-8 space-y-4 w-full">
           <button onClick={handleJoin} disabled={!stream} className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition">
            Join now
          </button>
          <button onClick={onLeave} className="w-full bg-gray-600 hover:bg-gray-700 text-white font-semibold py-3 px-4 rounded-lg transition">
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default MeetingLobby;
