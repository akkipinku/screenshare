import { useState, useEffect, useRef } from 'react';

interface ScreenMetadata {
    resolution: string;
    displayType: string;
    isStreamActive: boolean;
}

interface UseScreenShareReturn {
    stream: MediaStream | null;
    isRequesting: boolean;
    error: string | null;
    isActive: boolean;
    metadata: ScreenMetadata | null;
    startScreenShare: () => Promise<void>;
    stopScreenShare: () => void;
    retryScreenShare: () => Promise<void>;
}

export const useScreenShare = (): UseScreenShareReturn => {
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [isRequesting, setIsRequesting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isActive, setIsActive] = useState(false);
    const [metadata, setMetadata] = useState<ScreenMetadata | null>(null);
    const streamRef = useRef<MediaStream | null>(null);

    const cleanup = () => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach((track) => {
                track.stop();
            });
            streamRef.current = null;
            setStream(null);
            setIsActive(false);
            setMetadata(null);
        }
    };

    const extractMetadata = (mediaStream: MediaStream): ScreenMetadata => {
        const videoTrack = mediaStream.getVideoTracks()[0];
        const settings = videoTrack.getSettings();

        const resolution = settings.width && settings.height
            ? `${settings.width} × ${settings.height}`
            : 'Unknown';

        // Try to determine display surface type
        const displaySurface = (settings as any).displaySurface || 'unknown';
        let displayType = 'Unknown';

        if (displaySurface === 'monitor') {
            displayType = 'Screen';
        } else if (displaySurface === 'window') {
            displayType = 'Window';
        } else if (displaySurface === 'browser') {
            displayType = 'Tab';
        }

        return {
            resolution,
            displayType,
            isStreamActive: videoTrack.readyState === 'live',
        };
    };

    const startScreenShare = async () => {
        setIsRequesting(true);
        setError(null);

        try {
            const mediaStream = await navigator.mediaDevices.getDisplayMedia({
                video: { frameRate: { ideal: 30 } },
                audio: false,
            });

            streamRef.current = mediaStream;
            setStream(mediaStream);
            setIsActive(true);
            setMetadata(extractMetadata(mediaStream));

            // Handle when user stops sharing via browser controls
            const videoTrack = mediaStream.getVideoTracks()[0];
            videoTrack.onended = () => {
                setIsActive(false);
                setError('Screen sharing stopped');
                cleanup();
            };
        } catch (err: any) {
            if (err.name === 'NotAllowedError') {
                setError('Permission denied. Please allow screen sharing to continue.');
            } else if (err.name === 'NotFoundError') {
                setError('No screen sharing source selected.');
            } else if (err.name === 'AbortError') {
                setError('Screen sharing was cancelled.');
            } else {
                setError(`An error occurred: ${err.message || 'Unknown error'}`);
            }
            cleanup();
        } finally {
            setIsRequesting(false);
        }
    };

    const stopScreenShare = () => {
        cleanup();
        setError('Screen sharing stopped');
    };

    const retryScreenShare = async () => {
        cleanup();
        setError(null);
        await startScreenShare();
    };

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            cleanup();
        };
    }, []);

    return {
        stream,
        isRequesting,
        error,
        isActive,
        metadata,
        startScreenShare,
        stopScreenShare,
        retryScreenShare,
    };
};
