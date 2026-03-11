import { useCallback, useEffect, useState } from "react";

interface UseSuccessTimerResult {
    startTimer: (callback: () => void, delayMs: number) => void;
}

export const useSuccessTimer = (): UseSuccessTimerResult => {
    const [timerId, setTimerId] = useState<number | null>(null);

    const clearTimer = useCallback(() => {
        if (timerId === null) {
            return;
        }

        window.clearTimeout(timerId);
    }, [timerId]);

    useEffect(() => {
        return () => {
            clearTimer();
        };
    }, [clearTimer]);

    const startTimer = (callback: () => void, delayMs: number) => {
        clearTimer();
        const nextTimerId = window.setTimeout(callback, delayMs);
        setTimerId(nextTimerId);
    };

    return { startTimer };
};
