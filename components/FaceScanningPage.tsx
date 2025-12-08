
import React, { useEffect, useRef, useState } from 'react';
import { CameraPreview } from '@capacitor-community/camera-preview';

interface FaceScanningPageProps {
  onScanComplete: () => void;
}

const FaceScanningPage: React.FC<FaceScanningPageProps> = ({ onScanComplete }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const cameraContainerRef = useRef<HTMLDivElement | null>(null);
  const startedRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    let stream: MediaStream | null = null;
    let cancelled = false;

    const startCountdown = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      timerRef.current = window.setTimeout(() => {
        onScanComplete();
      }, 5000);
    };

    const startCamera = async () => {
      try {
        // Prefer in-webview video so we can mask it to a circle.
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user' },
          audio: false,
        });
        if (videoRef.current && !cancelled) {
          videoRef.current.srcObject = stream;
          // Ensure inline muted playback to avoid overlay.
          videoRef.current.muted = true;
          videoRef.current.playsInline = true;
          await videoRef.current.play().catch(() => {});
        }
        startCountdown();
        return;
      } catch (innerErr) {
        // Fall back to native CameraPreview overlay if getUserMedia fails.
        try {
          if (cameraContainerRef.current) {
            const rect = cameraContainerRef.current.getBoundingClientRect();
            await CameraPreview.start({
              position: 'front',
              disableAudio: true,
              width: Math.floor(rect.width),
              height: Math.floor(rect.height),
              x: Math.floor(rect.left),
              y: Math.floor(rect.top),
              toBack: false,
            });
            startCountdown();
          } else {
            await CameraPreview.start({
              position: 'front',
              disableAudio: true,
              toBack: false,
            });
            startCountdown();
          }
        } catch (fallbackErr) {
          console.error('camera error', fallbackErr);
        }
      }
    };

    startCamera();

    return () => {
      cancelled = true;
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      CameraPreview.stop().catch(() => {});
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
      }
    };
  }, [onScanComplete]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    const handlePlaying = () => setVideoReady(true);
    const handleLoaded = () => setVideoReady(true);

    vid.addEventListener('playing', handlePlaying);
    vid.addEventListener('loadeddata', handleLoaded);

    return () => {
      vid.removeEventListener('playing', handlePlaying);
      vid.removeEventListener('loadeddata', handleLoaded);
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-white z-[190] flex flex-col items-center pt-24">
      {/* Top Text */}
      <h2 className="text-[20px] text-[#191919] font-normal mb-3 text-center px-4">
        验证后将导出你在本微信号的账单
      </h2>
      <p className="text-[16px] text-[#191919] font-normal mb-12">
        请保持静止不动
      </p>

      {/* Camera Circle Preview */}
      <div
        ref={cameraContainerRef}
        className="w-[300px] h-[300px] rounded-full overflow-hidden bg-gray-100 relative shadow-inner"
        id="camera-preview"
      >
        <video
          ref={videoRef}
          className="w-full h-full object-cover transform scale-110"
          autoPlay
          muted
          playsInline
          style={{ opacity: videoReady ? 1 : 0 }}
        />
      </div>
    </div>
  );
};

export default FaceScanningPage;
