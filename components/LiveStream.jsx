"use client";
import { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Wifi, WifiOff, Loader2 } from 'lucide-react';

const LiveStream = ({ streamUrl, className = "" }) => {
  const videoRef = useRef(null);
  const hlsRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [status, setStatus] = useState('connecting');
  const [error, setError] = useState('');

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !streamUrl) return;

    const initializeStream = async () => {
      setStatus('loading');
      setError('');
      
      // Clean up previous instance
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }

      try {
        // Check if browser supports HLS natively (Safari)
        if (video.canPlayType('application/vnd.apple.mpegurl')) {
          video.src = streamUrl;
          video.load();
        } else {
          // Use hls.js for other browsers
          const { default: Hls } = await import('hls.js');
          
          if (Hls.isSupported()) {
            const hls = new Hls({
              lowLatencyMode: true,
              backBufferLength: 10,
              maxBufferLength: 30,
              maxMaxBufferLength: 60,
              liveSyncDurationCount: 3,
              liveMaxLatencyDurationCount: 5,
              enableWorker: false,
              debug: false,
              fragLoadingTimeOut: 20000,
              manifestLoadingTimeOut: 10000,
              levelLoadingTimeOut: 10000
            });

            hlsRef.current = hls;
            hls.loadSource(streamUrl);
            hls.attachMedia(video);
            
            hls.on(Hls.Events.MANIFEST_PARSED, () => {
              console.log('HLS manifest parsed');
              setStatus('connecting');
              video.play().catch(e => console.log('Auto-play prevented:', e));
            });

            hls.on(Hls.Events.ERROR, (event, data) => {
              console.error('HLS Error:', data);
              if (data.fatal) {
                setStatus('error');
                setError(`Stream error: ${data.details}`);
                
                // Auto-reconnect logic
                setTimeout(() => {
                  console.log('Attempting to recover...');
                  if (data.type === Hls.ErrorTypes.NETWORK_ERROR) {
                    hls.startLoad();
                  } else if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
                    hls.recoverMediaError();
                  } else {
                    // Recreate HLS instance
                    initializeStream();
                  }
                }, 3000);
              }
            });

            hls.on(Hls.Events.FRAG_LOADED, () => {
              if (status !== 'live') {
                setStatus('live');
              }
            });
          } else {
            setStatus('error');
            setError('HLS not supported in this browser');
          }
        }

        // Video event listeners
        const handleLoadStart = () => {
          console.log('Video load start');
          setStatus('connecting');
        };
        
        const handleCanPlay = () => {
          console.log('Video can play');
          setStatus('live');
        };
        
        const handlePlaying = () => {
          console.log('Video playing');
          setIsPlaying(true);
          setStatus('live');
        };
        
        const handlePause = () => {
          setIsPlaying(false);
        };
        
        const handleError = (e) => {
          console.log('Full error event:', e);
          console.log('Video element:', e.target);
          console.log('Video error object:', e.target?.error);
          console.log('Video networkState:', e.target?.networkState);
          console.log('Video readyState:', e.target?.readyState);
          
          const videoError = e.target?.error;
          let errorMessage = 'Stream not available';
          
          if (videoError) {
            switch (videoError.code) {
              case 1: errorMessage = 'Video loading aborted'; break;
              case 2: errorMessage = 'Network error - stream may be offline'; break;
              case 3: errorMessage = 'Video decode error'; break;
              case 4: errorMessage = 'Video format not supported'; break;
              default: errorMessage = `Video error code: ${videoError.code}`;
            }
          }
          
          setStatus('error');
          setError(errorMessage);
        };

        video.addEventListener('loadstart', handleLoadStart);
        video.addEventListener('canplay', handleCanPlay);
        video.addEventListener('playing', handlePlaying);
        video.addEventListener('pause', handlePause);
        video.addEventListener('error', handleError);

        return () => {
          video.removeEventListener('loadstart', handleLoadStart);
          video.removeEventListener('canplay', handleCanPlay);
          video.removeEventListener('playing', handlePlaying);
          video.removeEventListener('pause', handlePause);
          video.removeEventListener('error', handleError);
        };

      } catch (err) {
        console.error('Stream initialization error:', err);
        setStatus('error');
        setError('Failed to initialize stream');
      }
    };

    initializeStream();

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [streamUrl]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
    } else {
      video.play().catch((e) => {
        console.error('Play failed:', e);
        setStatus('error');
        setError('Playback failed - user interaction may be required');
      });
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'live': return <Wifi className="w-4 h-4 text-green-500" />;
      case 'error': return <WifiOff className="w-4 h-4 text-red-500" />;
      case 'loading':
      case 'connecting': return <Loader2 className="w-4 h-4 text-yellow-500 animate-spin" />;
      default: return null;
    }
  };

  return (
    <div className={`relative bg-black rounded-lg overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        className="w-full h-full object-contain bg-black"
        muted={isMuted}
        playsInline
        controls={false}
        preload="metadata"
        crossOrigin="anonymous"
      />
      

      
      {/* Loading overlay */}
      {status === 'loading' && (
        <div className="absolute inset-0 bg-black bg-opacity-75 flex items-center justify-center">
          <div className="text-center text-white">
            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2" />
            <p className="text-sm">Loading stream...</p>
          </div>
        </div>
      )}

      {/* Error overlay */}
      {status === 'error' && (
        <div className="absolute inset-0 bg-black bg-opacity-75 flex items-center justify-center">
          <div className="text-center text-white">
            <WifiOff className="w-8 h-8 mx-auto mb-2 text-red-500" />
            <p className="text-sm">{error}</p>
            <p className="text-xs text-gray-400 mt-1">Attempting to reconnect...</p>
            <button 
              onClick={() => window.location.reload()} 
              className="mt-2 px-3 py-1 bg-red-600 rounded text-xs"
            >
              Refresh Page
            </button>
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <button
              onClick={togglePlay}
              className="p-2 rounded-full bg-white bg-opacity-20 hover:bg-opacity-30 transition-all"
            >
              {isPlaying ? 
                <Pause className="w-4 h-4 text-white" /> : 
                <Play className="w-4 h-4 text-white" />
              }
            </button>
            
            <button
              onClick={toggleMute}
              className="p-2 rounded-full bg-white bg-opacity-20 hover:bg-opacity-30 transition-all"
            >
              {isMuted ? 
                <VolumeX className="w-4 h-4 text-white" /> : 
                <Volume2 className="w-4 h-4 text-white" />
              }
            </button>
          </div>

          <div className="flex items-center space-x-2">
            {getStatusIcon()}
            <span className="text-white text-xs capitalize">{status}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveStream;