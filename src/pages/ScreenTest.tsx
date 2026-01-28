import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useScreenShare } from '../hooks/useScreenShare';
import { useRecording } from '../hooks/useRecording';
import { Button } from '../components/Button';
import { ThemeToggle } from '../components/ThemeToggle';
import './ScreenTest.css';

export const ScreenTest: React.FC = () => {
    const navigate = useNavigate();
    const videoRef = useRef<HTMLVideoElement>(null);
    const {
        stream,
        isRequesting,
        error,
        isActive,
        metadata,
        startScreenShare,
        stopScreenShare,
        retryScreenShare,
    } = useScreenShare();

    const {
        isRecording,
        recordingDuration,
        startRecording,
        stopRecording,
        downloadRecording,
        hasRecording,
    } = useRecording();

    useEffect(() => {
        if (videoRef.current && stream) {
            videoRef.current.srcObject = stream;
        }
    }, [stream]);

    const handleBack = () => {
        navigate('/');
    };

    const handleStartRecording = () => {
        if (stream) {
            startRecording(stream);
        }
    };

    const handleStopRecording = () => {
        stopRecording();
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="screen-test-container">
            <ThemeToggle />
            <div className="screen-test-content">
                <h1 className="screen-test-title">Screen Sharing Test</h1>

                {!isActive && !error && !isRequesting && (
                    <div className="idle-state">
                        <p className="instruction">Click the button below to start sharing your screen</p>
                        <Button onClick={startScreenShare} loading={isRequesting}>
                            Start Screen Share
                        </Button>
                    </div>
                )}

                {isRequesting && (
                    <div className="requesting-state">
                        <div className="loading-spinner-large"></div>
                        <p className="status-message">Requesting permission...</p>
                        <p className="status-detail">Please select a screen, window, or tab to share</p>
                    </div>
                )}

                {isActive && stream && (
                    <div className="active-state">
                        <div className="status-badge success">
                            <span className="status-dot"></span>
                            Screen sharing active
                        </div>

                        <div className="video-container">
                            <video
                                ref={videoRef}
                                autoPlay
                                playsInline
                                muted
                                className="video-preview"
                            />
                        </div>

                        {metadata && (
                            <div className="metadata-container">
                                <h3 className="metadata-title">Stream Information</h3>
                                <div className="metadata-grid">
                                    <div className="metadata-item">
                                        <span className="metadata-label">Resolution:</span>
                                        <span className="metadata-value">{metadata.resolution}</span>
                                    </div>
                                    <div className="metadata-item">
                                        <span className="metadata-label">Display Type:</span>
                                        <span className="metadata-value">{metadata.displayType}</span>
                                    </div>
                                    <div className="metadata-item">
                                        <span className="metadata-label">Stream Status:</span>
                                        <span className="metadata-value">
                                            {metadata.isStreamActive ? '🟢 Active' : '🔴 Inactive'}
                                        </span>
                                    </div>
                                    {isRecording && (
                                        <div className="metadata-item">
                                            <span className="metadata-label">Recording:</span>
                                            <span className="metadata-value recording-indicator">
                                                🔴 {formatTime(recordingDuration)}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        <div className="recording-controls">
                            {!isRecording ? (
                                <Button onClick={handleStartRecording} variant="primary">
                                    Start Recording
                                </Button>
                            ) : (
                                <Button onClick={handleStopRecording} variant="secondary">
                                    Stop Recording
                                </Button>
                            )}
                            {hasRecording && !isRecording && (
                                <Button onClick={downloadRecording} variant="primary">
                                    Download Recording
                                </Button>
                            )}
                        </div>

                        <div className="button-group">
                            <Button onClick={stopScreenShare} variant="secondary">
                                Stop Sharing
                            </Button>
                            <Button onClick={handleBack} variant="secondary">
                                Back to Home
                            </Button>
                        </div>
                    </div>
                )}

                {error && !isActive && (
                    <div className="error-state">
                        <div className="status-badge error">
                            <span className="status-dot"></span>
                            {error}
                        </div>

                        <div className="button-group">
                            <Button onClick={retryScreenShare}>
                                Retry Screen Test
                            </Button>
                            <Button onClick={handleBack} variant="secondary">
                                Back to Home
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
