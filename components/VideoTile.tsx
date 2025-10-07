
import React, { useRef, useEffect } from 'react';
import { Participant } from '../types';
import Icon from './Icon';
import { ICONS } from '../constants';

interface VideoTileProps {
  participant: Participant;
}

const VideoTile: React.FC<VideoTileProps> = ({ participant }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current && participant.stream) {
      videoRef.current.srcObject = participant.stream;
    }
  }, [participant.stream]);
  
  const showAvatar = participant.isCameraOff || !participant.stream;

  return (
    <div className="relative aspect-video bg-gray-800 rounded-lg overflow-hidden shadow-lg flex items-center justify-center">
      {showAvatar ? (
        <div className="flex flex-col items-center gap-2">
            <img src={participant.user.avatarUrl} alt={participant.user.name} className="w-24 h-24 rounded-full"/>
            <p className="text-lg font-semibold">{participant.user.name}</p>
        </div>
      ) : (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted={participant.isLocal}
          className={`w-full h-full object-cover ${participant.isLocal ? 'transform -scale-x-100' : ''}`}
        />
      )}
      
      <div className="absolute bottom-2 left-2 flex items-center bg-black/50 p-1.5 rounded-md text-sm">
        {participant.isMuted ? (
            <Icon path={ICONS.MIC_OFF} className="w-4 h-4 text-red-500 mr-2" />
        ) : (
            <Icon path={ICONS.MIC} className="w-4 h-4 text-green-400 mr-2" />
        )}
        <span>{participant.user.name}</span>
      </div>
    </div>
  );
};

export default VideoTile;
