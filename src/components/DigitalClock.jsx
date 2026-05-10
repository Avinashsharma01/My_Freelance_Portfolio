/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";

const DigitalClock = ({ className = "", showIcon = true, size = "sm" }) => {
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const formatTime = (date) => {
        return date.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
        });
    };

    const formatDayName = (date) => {
        return date.toLocaleDateString("en-US", {
            weekday: "short",
        });
    };

    const sizeClasses = {
        xs: {
            container: "px-2 py-1",
            icon: 12,
            text: "text-xs",
        },
        sm: {
            container: "px-3 py-1.5",
            icon: 14,
            text: "text-sm",
        },
        md: {
            container: "px-4 py-2",
            icon: 16,
            text: "text-base",
        },
        lg: {
            container: "px-5 py-2.5",
            icon: 18,
            text: "text-lg",
        },
    };

    const currentSize = sizeClasses[size] || sizeClasses.sm;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className={`flex items-center gap-2 ${currentSize.container} bg-gray-800 rounded-lg border border-gray-700 ${className}`}
        >
            {showIcon && (
                <Clock
                    size={currentSize.icon}
                    className="text-teal-400 shrink-0"
                />
            )}
            <div className="flex items-center gap-2 leading-none">
                <span
                    className={`${currentSize.text} font-mono tabular-nums text-gray-300 leading-none`}
                >
                    {formatTime(currentTime)}
                </span>
                <span className="h-3 w-px bg-gray-600" aria-hidden="true" />
                <span
                    className={`${currentSize.text} text-gray-400 uppercase tracking-wide leading-none`}
                >
                    {formatDayName(currentTime)}
                </span>
            </div>
        </motion.div>
    );
};

export default DigitalClock;
