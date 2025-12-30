"use client";
import LiveStream from '../../../components/LiveStream';

export default function StreamPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Live Stream Demo</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-800">Camera 1 - Main Hall</h2>
            <LiveStream 
              streamUrl="http://localhost:8888/live/index.m3u8"
              className="aspect-video"
            />
          </div>
          
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-800">Camera 2 - Classroom A</h2>
            <LiveStream 
              streamUrl="http://localhost:8888/live/index.m3u8"
              className="aspect-video"
            />
          </div>
        </div>
        
        <div className="mt-8 p-6 bg-white rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Stream Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <strong>Protocol:</strong> HLS (HTTP Live Streaming)
            </div>
            <div>
              <strong>Latency:</strong> Low latency mode enabled
            </div>
            <div>
              <strong>Auto-reconnect:</strong> 3 second retry on errors
            </div>
            <div>
              <strong>Browser Support:</strong> Safari (native), Chrome/Firefox (hls.js)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}