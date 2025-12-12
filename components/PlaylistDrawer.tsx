import React from 'react';
import { X, Music, Trash2, PlayCircle } from 'lucide-react';
import { Button } from './Button';
import { PlaylistItem } from '../types';

interface PlaylistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  playlist: PlaylistItem[];
  onRemove: (index: number) => void;
  onPlay: (item: PlaylistItem) => void;
}

export const PlaylistDrawer: React.FC<PlaylistDrawerProps> = ({ 
  isOpen, 
  onClose, 
  playlist, 
  onRemove,
  onPlay 
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-[60] w-full md:w-96 bg-wenzhen-paper shadow-2xl flex flex-col border-l border-stone-200 transform transition-transform duration-300 ease-in-out">
      {/* Header */}
      <div className="p-4 border-b border-stone-200 flex items-center justify-between bg-white">
        <div className="flex items-center space-x-2">
          <Music className="w-5 h-5 text-wenzhen-ink" />
          <h2 className="font-serif font-bold text-lg text-wenzhen-ink">我的播放列表</h2>
          <span className="bg-stone-200 text-stone-600 text-xs px-2 py-0.5 rounded-full">{playlist.length}</span>
        </div>
        <button onClick={onClose} className="text-stone-400 hover:text-wenzhen-ink">
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {playlist.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-stone-400 space-y-2">
            <Music className="w-12 h-12 opacity-20" />
            <p className="font-serif text-sm">暂无收藏曲目</p>
            <p className="text-xs">去探索并添加您喜爱的作品吧</p>
          </div>
        ) : (
          playlist.map((item, idx) => (
            <div key={idx} className="bg-white p-3 rounded border border-stone-200 shadow-sm hover:shadow-md transition-shadow group flex items-center justify-between">
              <div className="flex-1 min-w-0 mr-4">
                <h4 className="font-bold text-stone-800 font-serif text-sm truncate">{item.work.title}</h4>
                <p className="text-xs text-stone-500 truncate">{item.musicianName} · {item.work.year}</p>
              </div>
              
              <div className="flex items-center space-x-1">
                 {item.work.audioSrc && (
                   <button 
                     onClick={() => onPlay(item)}
                     className="p-1.5 text-wenzhen-gold hover:bg-stone-50 rounded-full transition-colors"
                     title="播放预览"
                   >
                     <PlayCircle className="w-5 h-5" />
                   </button>
                 )}
                 <button 
                   onClick={() => onRemove(idx)}
                   className="p-1.5 text-stone-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                   title="移除"
                 >
                   <Trash2 className="w-4 h-4" />
                 </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="p-4 bg-white border-t border-stone-200">
        <Button variant="outline" className="w-full" onClick={onClose}>
          关闭列表
        </Button>
      </div>
    </div>
  );
};