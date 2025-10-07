
import React from 'react';
import Icon from './Icon';
import { ICONS } from '../constants';

interface ControlBarProps {
  isMuted: boolean;
  isCameraOff: boolean;
  onToggleMute: () => void;
  onToggleCamera: () => void;
  onLeave: () => void;
}

const ControlBar: React.FC<ControlBarProps> = ({
  isMuted,
  isCameraOff,
  onToggleMute,
  onToggleCamera,
  onLeave,
}) => {
  return (
    <div className="flex items-center space-x-2 md:space-x-4 bg-gray-800/80 backdrop-blur-sm p-3 rounded-2xl">
      <button
        onClick={onToggleMute}
        className={`p-3 md:p-4 rounded-full transition-colors duration-200 ${isMuted ? 'bg-red-600' : 'bg-gray-600 hover:bg-gray-500'}`}
        aria-label={isMuted ? 'Unmute' : 'Mute'}
      >
        <Icon path={isMuted ? ICONS.MIC_OFF : ICONS.MIC} className="w-6 h-6" />
      </button>
      <button
        onClick={onToggleCamera}
        className={`p-3 md:p-4 rounded-full transition-colors duration-200 ${isCameraOff ? 'bg-red-600' : 'bg-gray-600 hover:bg-gray-500'}`}
        aria-label={isCameraOff ? 'Start video' : 'Stop video'}
      >
        <Icon path={isCameraOff ? ICONS.VIDEOCAM_OFF : ICONS.VIDEOCAM} className="w-6 h-6" />
      </button>
      
       <div className="w-px h-8 bg-gray-600 mx-2"></div>

      <button
        onClick={onLeave}
        className="px-6 py-3 md:py-4 bg-red-600 hover:bg-red-700 rounded-xl transition-colors duration-200 flex items-center gap-2"
        aria-label="Leave meeting"
      >
        <Icon path={ICONS.PHONE_DISCONNECT} className="w-6 h-6" />
        <span className="hidden md:inline font-semibold">Leave</span>
      </button>
    </div>
  );
};

export default ControlBar;
