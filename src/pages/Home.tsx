import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { ThemeToggle } from '../components/ThemeToggle';
import './Home.css';

export const Home: React.FC = () => {
    const navigate = useNavigate();
    const isScreenShareSupported =
        navigator.mediaDevices &&
        typeof navigator.mediaDevices.getDisplayMedia === 'function';

    const handleStartTest = () => {
        if (isScreenShareSupported) {
            navigate('/screen-test');
        }
    };

    return (
        <div className="home-container">
            <ThemeToggle />
            <div className="home-content">
                <h1 className="home-title">Screen Share Test App</h1>
                <p className="home-description">
                    Test your browser's screen sharing capabilities
                </p>

                {isScreenShareSupported ? (
                    <Button onClick={handleStartTest}>
                        Start Screen Test
                    </Button>
                ) : (
                    <div className="unsupported-message">
                        <p>⚠️ Browser does not support screen sharing</p>
                        <p className="unsupported-details">
                            Please use a modern browser like Chrome or Edge
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};
