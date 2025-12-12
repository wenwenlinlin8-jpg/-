import React, { useState, useEffect, useRef } from 'react';
import { HashRouter, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';
import { Search, Music, Calendar, ArrowRight, User, Globe, ChevronLeft, Sparkles, Menu, X as XIcon, Play, Pause, Plus, Check, ListMusic } from 'lucide-react';
import { MUSICIANS, ERAS } from './constants';
import { Musician, Era, PlaylistItem, Work } from './types';
import { Button } from './components/Button';
import { AIChatDrawer } from './components/AIChatDrawer';
import { PlaylistDrawer } from './components/PlaylistDrawer';
import { suggestListening } from './services/geminiService';

// --- Helper Components ---

const NavBar = ({ toggleChat, togglePlaylist, playlistCount }: { toggleChat: () => void, togglePlaylist: () => void, playlistCount: number }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 bg-wenzhen-paper/90 backdrop-blur-md border-b border-stone-200 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 text-wenzhen-ink">
          <div className="w-8 h-8 bg-wenzhen-ink text-wenzhen-paper rounded-full flex items-center justify-center font-serif font-bold text-lg">文</div>
          <span className="font-display font-bold text-xl tracking-wider">文臻集</span>
        </Link>
        
        <div className="hidden md:flex items-center space-x-6">
          <Link to="/" className="text-stone-600 hover:text-wenzhen-ink transition font-serif">首页</Link>
          <Link to="/explore" className="text-stone-600 hover:text-wenzhen-ink transition font-serif">名家名录</Link>
          <button onClick={togglePlaylist} className="relative text-stone-600 hover:text-wenzhen-ink transition p-2">
            <ListMusic className="w-5 h-5" />
            {playlistCount > 0 && (
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-wenzhen-accent rounded-full">
                {playlistCount}
              </span>
            )}
          </button>
          <Button variant="outline" size="sm" onClick={toggleChat} className="space-x-2">
             <Sparkles className="w-4 h-4" />
             <span>唤醒文臻</span>
          </Button>
        </div>

        <div className="md:hidden flex items-center space-x-4">
           <button onClick={togglePlaylist} className="relative text-stone-600 p-2">
             <ListMusic className="w-5 h-5" />
             {playlistCount > 0 && (
               <span className="absolute top-0 right-0 block w-2 h-2 bg-wenzhen-accent rounded-full ring-2 ring-white transform translate-x-1/2 -translate-y-1/2"></span>
             )}
           </button>
           <Button variant="ghost" size="sm" onClick={toggleChat}>
             <Sparkles className="w-5 h-5 text-wenzhen-gold" />
           </Button>
           <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-stone-800">
             {isMenuOpen ? <XIcon /> : <Menu />}
           </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-wenzhen-paper border-b border-stone-200 p-4 space-y-4">
          <Link to="/" onClick={() => setIsMenuOpen(false)} className="block text-stone-700 font-serif">首页</Link>
          <Link to="/explore" onClick={() => setIsMenuOpen(false)} className="block text-stone-700 font-serif">名家名录</Link>
        </div>
      )}
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-wenzhen-ink text-stone-400 py-10 mt-auto">
    <div className="container mx-auto px-4 text-center">
      <div className="mb-4">
        <span className="font-display text-2xl text-stone-200">文臻集</span>
      </div>
      <p className="font-serif text-sm mb-6">致敬经典，聆听永恒。</p>
      <div className="text-xs text-stone-600">
        &copy; {new Date().getFullYear()} Wenzhen Collection. All rights reserved.
      </div>
    </div>
  </footer>
);

// --- Pages ---

const HomePage = () => {
  const navigate = useNavigate();
  const featuredMusician = MUSICIANS[0]; // Bach
  const [recommendation, setRecommendation] = useState('');
  const [isRecommending, setIsRecommending] = useState(false);

  const handleRecommend = async () => {
    setIsRecommending(true);
    const moods = ['宁静', '激昂', '忧郁', '快乐', '沉思', '浪漫', '史诗', '辉煌'];
    const randomMood = moods[Math.floor(Math.random() * moods.length)];
    try {
        const result = await suggestListening(randomMood);
        setRecommendation(result);
    } catch (error) {
        setRecommendation("文臻似乎在思考中睡着了，请稍后再试。");
    } finally {
        setIsRecommending(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-stone-900 text-stone-100">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507838153414-b4b713384ebd?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent"></div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-6">
          <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight mb-2 text-stone-50">
            聆听<span className="text-wenzhen-gold">历史</span>的回响
          </h1>
          <p className="font-serif text-lg md:text-xl text-stone-300 max-w-2xl mx-auto leading-relaxed">
            穿梭于巴洛克的庄严与浪漫主义的激情之间，探索那些塑造了人类听觉审美的伟大灵魂。
          </p>
          <div className="pt-8">
            <Button variant="secondary" size="lg" onClick={() => navigate('/explore')}>
              探索名家名录
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-20 px-4 bg-wenzhen-paper">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2 relative">
               <div className="absolute top-4 -left-4 w-full h-full border-2 border-wenzhen-gold rounded-sm z-0"></div>
               <img src={featuredMusician.image} alt={featuredMusician.name} className="relative z-10 w-full h-[500px] object-cover rounded-sm shadow-xl grayscale hover:grayscale-0 transition duration-700" />
            </div>
            <div className="w-full md:w-1/2 space-y-6">
              <span className="text-wenzhen-gold font-display tracking-widest uppercase text-sm">每日推荐</span>
              <h2 className="font-display text-4xl text-wenzhen-ink font-bold">{featuredMusician.name}</h2>
              <p className="text-stone-600 font-serif leading-loose text-lg">
                {featuredMusician.shortBio}
              </p>
              <blockquote className="border-l-4 border-wenzhen-gold pl-4 italic text-stone-500 font-serif">
                "{featuredMusician.quote}"
              </blockquote>
              <Button variant="outline" onClick={() => navigate(`/musician/${featuredMusician.id}`)}>
                阅读完整传记
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* AI Recommendation Section */}
      <section className="py-24 bg-stone-800 text-stone-100 px-4 relative overflow-hidden">
         <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
         
         <div className="container mx-auto relative z-10 flex flex-col-reverse md:flex-row items-center gap-12">
             <div className="w-full md:w-1/2 space-y-8">
                <div className="flex items-center space-x-2 text-wenzhen-gold">
                   <Sparkles className="w-6 h-6" />
                   <span className="font-display tracking-[0.2em] uppercase text-sm">AI 灵感</span>
                </div>
                
                <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight">AI 为您推荐</h2>
                
                <p className="font-serif text-stone-300 text-lg leading-relaxed max-w-lg">
                   不知道听什么？让文臻根据音乐的情绪色彩，为您挑选一首触动心灵的古典乐章。每一个建议，都来自对历史与情感的深刻理解。
                </p>
                
                <div className="pt-2">
                   {!recommendation && (
                      <Button variant="secondary" size="lg" onClick={handleRecommend} disabled={isRecommending}>
                        {isRecommending ? (
                            <span className="flex items-center">
                                <span className="animate-pulse mr-2">●</span> 正在聆听文臻的建议...
                            </span>
                        ) : (
                            '随机推荐一首作品'
                        )}
                      </Button>
                   )}
                </div>

                {recommendation && (
                   <div className="bg-white/5 backdrop-blur-md p-8 rounded border border-white/10 animate-[fadeIn_0.5s_ease-out]">
                      <div className="mb-6">
                         <p className="font-serif text-xl md:text-2xl text-wenzhen-gold leading-relaxed italic">
                           {recommendation}
                         </p>
                      </div>
                      <div className="flex flex-wrap gap-4">
                        <Button variant="secondary" onClick={handleRecommend} disabled={isRecommending}>
                           再推荐一首
                        </Button>
                        <Button variant="outline" className="text-stone-300 border-stone-500 hover:border-stone-300 hover:text-stone-100" onClick={() => setRecommendation('')}>
                           关闭
                        </Button>
                      </div>
                   </div>
                )}
             </div>

             <div className="w-full md:w-1/2">
                <div className="relative">
                    <div className="absolute inset-0 border-2 border-wenzhen-gold transform translate-x-4 translate-y-4 rounded-sm"></div>
                    <img 
                      src="https://images.unsplash.com/photo-1552422535-c45813069606?q=80&w=2574&auto=format&fit=crop" 
                      alt="Musician playing Cello" 
                      className="relative z-10 w-full h-[400px] md:h-[500px] object-cover rounded-sm shadow-2xl sepia-[0.3] brightness-90 hover:sepia-0 hover:brightness-100 transition duration-700" 
                    />
                </div>
             </div>
         </div>
      </section>

      {/* Eras Grid */}
      <section className="py-20 bg-white px-4">
        <div className="container mx-auto text-center mb-12">
           <h2 className="font-display text-3xl text-wenzhen-ink">流派与时期</h2>
           <div className="w-16 h-1 bg-wenzhen-gold mx-auto mt-4"></div>
        </div>
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ERAS.map((era) => (
             <div key={era} onClick={() => navigate(`/explore?era=${encodeURIComponent(era)}`)} className="group cursor-pointer border border-stone-200 p-8 text-center hover:border-wenzhen-gold transition-colors duration-300">
                <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4 text-wenzhen-ink group-hover:bg-wenzhen-gold group-hover:text-white transition-colors">
                  <Music className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-lg font-bold text-stone-800">{era}</h3>
                <p className="text-xs text-stone-500 mt-2 font-sans tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity">查看详情</p>
             </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const ExplorePage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEra, setSelectedEra] = useState<string>('all');
  
  // Parse query params for initial era (simple implementation)
  useEffect(() => {
    const params = new URLSearchParams(window.location.hash.split('?')[1]);
    const eraParam = params.get('era');
    if (eraParam) {
      setSelectedEra(decodeURIComponent(eraParam));
    }
  }, []);

  const filteredMusicians = MUSICIANS.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          m.originalName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesEra = selectedEra === 'all' || m.era === selectedEra;
    return matchesSearch && matchesEra;
  });

  return (
    <div className="min-h-screen bg-stone-50 py-10 px-4">
      <div className="container mx-auto">
        <div className="mb-12 text-center space-y-4">
           <h1 className="font-display text-4xl text-wenzhen-ink">名家名录</h1>
           <p className="font-serif text-stone-500">在历史的长河中寻找共鸣</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 space-y-4 md:space-y-0">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="搜索作曲家姓名..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-stone-300 rounded focus:outline-none focus:border-wenzhen-gold bg-white"
            />
          </div>
          
          <div className="flex space-x-2 overflow-x-auto pb-2 w-full md:w-auto">
            <button 
              onClick={() => setSelectedEra('all')}
              className={`px-4 py-1.5 rounded text-sm whitespace-nowrap transition-colors ${selectedEra === 'all' ? 'bg-wenzhen-ink text-white' : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-100'}`}
            >
              全部
            </button>
            {ERAS.map(era => (
              <button 
                key={era}
                onClick={() => setSelectedEra(era)}
                className={`px-4 py-1.5 rounded text-sm whitespace-nowrap transition-colors ${selectedEra === era ? 'bg-wenzhen-ink text-white' : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-100'}`}
              >
                {era}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMusicians.map(musician => (
            <Link to={`/musician/${musician.id}`} key={musician.id} className="group bg-white rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-stone-100">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={musician.image} 
                  alt={musician.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <p className="text-white font-serif text-sm opacity-90">{musician.era}</p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-wenzhen-ink mb-1">{musician.name}</h3>
                <p className="text-xs text-stone-400 mb-4 font-sans">{musician.originalName}</p>
                <p className="text-stone-600 text-sm line-clamp-2 font-serif mb-4">{musician.shortBio}</p>
                <div className="flex items-center text-wenzhen-gold font-bold text-xs uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                  查看详情 <ArrowRight className="w-3 h-3 ml-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredMusicians.length === 0 && (
          <div className="text-center py-20 text-stone-500 font-serif">
            未找到相关音乐家，请尝试更换关键词。
          </div>
        )}
      </div>
    </div>
  );
};

interface MusicianDetailProps {
  onOpenChat: (m: Musician) => void;
  playlist: PlaylistItem[];
  onAddToPlaylist: (work: Work, musicianName: string) => void;
}

const MusicianDetailPage: React.FC<MusicianDetailProps> = ({ onOpenChat, playlist, onAddToPlaylist }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const musician = MUSICIANS.find(m => m.id === id);
  
  // Audio Player State
  const [playingWork, setPlayingWork] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    // Stop audio when switching musicians
    if (audioRef.current) {
        audioRef.current.pause();
        setPlayingWork(null);
    }
  }, [id]);

  const handlePlayToggle = (workTitle: string, audioSrc?: string) => {
    if (!audioSrc) return;

    if (playingWork === workTitle) {
        // Pause
        audioRef.current?.pause();
        setPlayingWork(null);
    } else {
        // Play new
        if (audioRef.current) {
            audioRef.current.src = audioSrc;
            audioRef.current.play();
            setPlayingWork(workTitle);
        }
    }
  };

  const isInPlaylist = (workTitle: string) => {
      return playlist.some(item => item.work.title === workTitle);
  };

  if (!musician) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-stone-50">
        <h2 className="text-2xl font-serif text-stone-600 mb-4">未找到该音乐家</h2>
        <Button onClick={() => navigate('/explore')}>返回目录</Button>
      </div>
    );
  }

  return (
    <div className="bg-wenzhen-paper min-h-screen pb-20">
      {/* Hidden Audio Player */}
      <audio ref={audioRef} onEnded={() => setPlayingWork(null)} />

      {/* Header Image */}
      <div className="relative h-[50vh]">
        <img src={musician.image} alt={musician.name} className="w-full h-full object-cover object-top" />
        <div className="absolute inset-0 bg-stone-900/40 backdrop-blur-[2px]"></div>
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 text-white bg-gradient-to-t from-stone-900 to-transparent">
          <div className="container mx-auto">
             <Button variant="ghost" onClick={() => navigate(-1)} className="text-stone-300 hover:text-white mb-6 pl-0">
                <ChevronLeft className="w-4 h-4 mr-1" /> 返回
             </Button>
             <h1 className="font-display text-4xl md:text-6xl font-bold mb-2">{musician.name}</h1>
             <p className="font-serif text-xl md:text-2xl text-stone-300 italic">{musician.originalName}</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-10 relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Sidebar Info */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded shadow-md border-t-4 border-wenzhen-gold space-y-6">
             <div>
                <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">生卒年</h3>
                <div className="flex items-center text-stone-700 font-serif">
                   <Calendar className="w-4 h-4 mr-2 text-wenzhen-gold" />
                   {musician.dates}
                </div>
             </div>
             <div>
                <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">国籍</h3>
                <div className="flex items-center text-stone-700 font-serif">
                   <Globe className="w-4 h-4 mr-2 text-wenzhen-gold" />
                   {musician.nationality}
                </div>
             </div>
             <div>
                <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">流派</h3>
                <span className="inline-block bg-stone-100 text-stone-700 px-3 py-1 rounded-full text-sm font-serif">{musician.era}</span>
             </div>
             <div>
                <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">擅长乐器</h3>
                <div className="flex flex-wrap gap-2">
                   {musician.instrument.map(inst => (
                     <span key={inst} className="inline-block border border-stone-200 text-stone-600 px-2 py-1 rounded text-xs">{inst}</span>
                   ))}
                </div>
             </div>
             
             <div className="pt-4 border-t border-stone-100">
               <Button onClick={() => onOpenChat(musician)} className="w-full justify-between group">
                  <span>向文臻询问详情</span>
                  <Sparkles className="w-4 h-4 text-wenzhen-gold group-hover:text-white transition-colors" />
               </Button>
             </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          
          <div className="bg-white p-8 rounded shadow-sm">
            <h2 className="font-display text-2xl text-wenzhen-ink mb-6 pb-2 border-b border-stone-100">生平简介</h2>
            
            <img 
               src={musician.image} 
               alt={musician.name} 
               className="md:float-right w-full md:w-72 h-auto mb-6 md:mb-4 md:ml-8 rounded-sm shadow-lg border-4 border-white sepia-[0.1]" 
            />

            <div className="prose prose-stone font-serif text-stone-600 leading-loose max-w-none whitespace-pre-line text-justify">
              {musician.fullBio}
            </div>
            
            <div className="mt-8 bg-stone-50 p-6 rounded-r-lg border-l-4 border-wenzhen-gold clear-both">
               <p className="font-serif italic text-lg text-stone-700">"{musician.quote}"</p>
            </div>
          </div>

          <div className="bg-white p-8 rounded shadow-sm">
             <h2 className="font-display text-2xl text-wenzhen-ink mb-6 pb-2 border-b border-stone-100">经典作品与试听</h2>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {musician.famousWorks.map((work, idx) => {
                  const isPlaying = playingWork === work.title;
                  const added = isInPlaylist(work.title);
                  return (
                    <div key={idx} className={`flex flex-col p-4 rounded border transition-all ${isPlaying ? 'bg-stone-50 border-wenzhen-gold' : 'bg-white border-stone-100 hover:bg-stone-50'}`}>
                       <div className="flex items-start justify-between mb-2">
                           <div className="flex items-center">
                               <div className="bg-wenzhen-ink text-white w-6 h-6 rounded-full flex items-center justify-center font-display text-xs mr-3 flex-shrink-0">
                                {idx + 1}
                               </div>
                               <div>
                                  <h4 className={`font-bold font-serif ${isPlaying ? 'text-wenzhen-gold' : 'text-stone-800'}`}>{work.title}</h4>
                                  <p className="text-xs text-stone-400">{work.year}</p>
                               </div>
                           </div>
                       </div>
                       
                       <p className="text-sm text-stone-500 mb-4 pl-9 line-clamp-2">{work.description}</p>
                       
                       <div className="flex items-center justify-end space-x-2 pl-9">
                          {work.audioSrc ? (
                              <Button 
                                variant={isPlaying ? 'secondary' : 'outline'} 
                                size="sm" 
                                className="text-xs px-2 py-1 h-8"
                                onClick={() => handlePlayToggle(work.title, work.audioSrc)}
                              >
                                {isPlaying ? <Pause className="w-3 h-3 mr-1" /> : <Play className="w-3 h-3 mr-1" />}
                                {isPlaying ? '暂停' : '试听'}
                              </Button>
                          ) : (
                              <span className="text-xs text-stone-300 select-none">暂无试听</span>
                          )}

                          <Button 
                             variant={added ? 'ghost' : 'outline'}
                             size="sm"
                             className={`text-xs px-2 py-1 h-8 ${added ? 'text-green-600 bg-green-50' : ''}`}
                             onClick={() => !added && onAddToPlaylist(work, musician.name)}
                             disabled={added}
                          >
                             {added ? <Check className="w-3 h-3 mr-1" /> : <Plus className="w-3 h-3 mr-1" />}
                             {added ? '已收藏' : '收藏'}
                          </Button>
                       </div>
                    </div>
                  );
                })}
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

// --- App Container ---

const AppContent = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isPlaylistOpen, setIsPlaylistOpen] = useState(false);
  const [chatContext, setChatContext] = useState<Musician | undefined>(undefined);
  const [playlist, setPlaylist] = useState<PlaylistItem[]>([]);

  // Playlist Controls
  const addToPlaylist = (work: Work, musicianName: string) => {
    if (!playlist.some(item => item.work.title === work.title)) {
      setPlaylist([...playlist, { work, musicianName, addedAt: Date.now() }]);
    }
  };

  const removeFromPlaylist = (index: number) => {
    setPlaylist(playlist.filter((_, i) => i !== index));
  };

  const toggleChat = () => setIsChatOpen(!isChatOpen);
  const togglePlaylist = () => setIsPlaylistOpen(!isPlaylistOpen);
  
  const openChatWithContext = (musician: Musician) => {
    setChatContext(musician);
    setIsChatOpen(true);
  };

  const handleCloseChat = () => {
    setIsChatOpen(false);
  };

  // When playing from playlist drawer, navigate to musician page and play? 
  // For simplicity, we can just navigate to the musician's page for now, 
  // or maybe add a global player later. Let's just navigate.
  const handlePlayFromPlaylist = (item: PlaylistItem) => {
      // Find musician ID
      const m = MUSICIANS.find(mus => mus.name === item.musicianName);
      if (m) {
          setIsPlaylistOpen(false); // Close drawer
          // Use hash routing navigation logic from component context (not available here directly unless we move this function inside component or use context)
          // Since we are inside HashRouter -> AppContent, we can use a hook if this was a sub-component, 
          // but here we are in the main layout. 
          // Quick fix: Just let the user read about it, or auto-play logic would require a global context.
          // Let's just close drawer and let user know we are going there.
          window.location.hash = `/musician/${m.id}`;
      }
  };

  return (
    <div className="flex flex-col min-h-screen font-sans text-stone-900 bg-stone-50">
      <NavBar 
        toggleChat={() => { setChatContext(undefined); toggleChat(); }} 
        togglePlaylist={togglePlaylist}
        playlistCount={playlist.length}
      />
      
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route 
             path="/musician/:id" 
             element={
               <MusicianDetailPage 
                 onOpenChat={openChatWithContext} 
                 playlist={playlist}
                 onAddToPlaylist={addToPlaylist}
               />
             } 
          />
        </Routes>
      </main>
      
      <Footer />

      {/* Drawers */}
      <AIChatDrawer 
        isOpen={isChatOpen} 
        onClose={handleCloseChat} 
        musicianContext={chatContext} 
      />

      <PlaylistDrawer 
        isOpen={isPlaylistOpen}
        onClose={() => setIsPlaylistOpen(false)}
        playlist={playlist}
        onRemove={removeFromPlaylist}
        onPlay={handlePlayFromPlaylist}
      />
    </div>
  );
};

const App = () => {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
};

export default App;