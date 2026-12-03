
import { useState, useEffect } from "react";

const DigitalClock = () => {

    const [time, setTime] = useState(
        new Date().toLocaleTimeString()
    );

    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {

        if (!isRunning) {
            return;
        }

        const timer = setInterval(() => {
            setTime(new Date().toLocaleTimeString());
        }, 1000);




        return () => {
            clearInterval(timer);
        };

    }, [isRunning]);

    const handleStart = () => {
        setIsRunning(true);
    };

    const handleStop = () => {
        setIsRunning(false);
    };

    return (
        <div>
            <h2>Digital Clock</h2>

            <h1>{time}</h1>

            <button onClick={handleStart}>
                Start
            </button>

            <button onClick={handleStop}>
                Stop
            </button>

        </div>
    );
};

export default DigitalClock;




