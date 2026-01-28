import { useState, useRef, useCallback } from 'react';

interface UseRecordingReturn {
    isRecording: boolean;
    recordingDuration: number;
    startRecording: (stream: MediaStream) => void;
    stopRecording: () => void;
    downloadRecording: () => void;
    hasRecording: boolean;
}

export const useRecording = (): UseRecordingReturn => {
    const [isRecording, setIsRecording] = useState(false);
    const [recordingDuration, setRecordingDuration] = useState(0);
    const [hasRecording, setHasRecording] = useState(false);

    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const chunksRef = useRef<Blob[]>([]);
    const timerRef = useRef<number | null>(null);
    const recordingBlobRef = useRef<Blob | null>(null);

    const startRecording = useCallback((stream: MediaStream) => {
        try {
            // Reset previous recording
            chunksRef.current = [];
            recordingBlobRef.current = null;
            setHasRecording(false);
            setRecordingDuration(0);

            // Create MediaRecorder
            const mediaRecorder = new MediaRecorder(stream, {
                mimeType: 'video/webm;codecs=vp9',
            });

            mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    chunksRef.current.push(event.data);
                }
            };

            mediaRecorder.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: 'video/webm' });
                recordingBlobRef.current = blob;
                setHasRecording(true);
                setIsRecording(false);

                // Stop timer
                if (timerRef.current) {
                    clearInterval(timerRef.current);
                    timerRef.current = null;
                }
            };

            mediaRecorder.start(100); // Collect data every 100ms
            mediaRecorderRef.current = mediaRecorder;
            setIsRecording(true);

            // Start duration timer
            timerRef.current = window.setInterval(() => {
                setRecordingDuration((prev) => prev + 1);
            }, 1000);
        } catch (error) {
            console.error('Failed to start recording:', error);
        }
    }, []);

    const stopRecording = useCallback(() => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
        }
    }, [isRecording]);

    const downloadRecording = useCallback(() => {
        if (recordingBlobRef.current) {
            const url = URL.createObjectURL(recordingBlobRef.current);
            const a = document.createElement('a');
            a.href = url;
            a.download = `screen-recording-${Date.now()}.webm`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }
    }, []);

    return {
        isRecording,
        recordingDuration,
        startRecording,
        stopRecording,
        downloadRecording,
        hasRecording,
    };
};
