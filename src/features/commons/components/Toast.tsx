import { useEffect } from "react";

export type ToastTypes = "success" | "error" | "warning";

interface ToastProps {
    index: number;
    message: string;
    type: ToastTypes;
    onClose: (index: number) => void;
}

const ICONS: Record<ToastTypes, { label: string; path: string; iconWrapperClasses: string }> = {
    success: {
        label: "Notificación de éxito",
        path: "M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z",
        iconWrapperClasses: "text-green-500 bg-green-100 dark:bg-green-800 dark:text-green-200",
    },
    error: {
        label: "Notificación de error",
        path: "M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 11.793a1 1 0 1 1-1.414 1.414L10 11.414l-2.293 2.293a1 1 0 0 1-1.414-1.414L8.586 10 6.293 7.707a1 1 0 0 1 1.414-1.414L10 8.586l2.293-2.293a1 1 0 0 1 1.414 1.414L11.414 10l2.293 2.293Z",
        iconWrapperClasses: "text-red-500 bg-red-100 dark:bg-red-800 dark:text-red-200",
    },
    warning: {
        label: "Notificación de advertencia",
        path: "M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM10 15a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm1-4a1 1 0 0 1-2 0V6a1 1 0 0 1 2 0v5Z",
        iconWrapperClasses: "text-orange-500 bg-orange-100 dark:bg-orange-700 dark:text-orange-200",
    },
};

export const Toast = ({ index, message, type, onClose }: ToastProps) => {
    useEffect(() => {
        const timeout = setTimeout(() => {
            onClose(index);
        }, 5000);

        return () => {
            clearTimeout(timeout);
        };
    }, [index, onClose]);

    const iconData = ICONS[type];

    return (
        <div
            className="flex items-center w-full max-w-xs p-4 mb-4 text-gray-500 bg-white rounded-lg shadow dark:text-gray-400 dark:bg-gray-800"
            role="alert"
            aria-live="assertive"
        >
            <div
                className={`inline-flex items-center justify-center flex-shrink-0 w-8 h-8 rounded-lg ${iconData.iconWrapperClasses}`}
            >
                <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                    <path d={iconData.path} />
                </svg>
                <span className="sr-only">{iconData.label}</span>
            </div>
            <div className="ms-3 text-sm font-normal">{message}</div>
            <button
                type="button"
                onClick={() => onClose(index)}
                className="ms-auto inline-flex h-8 w-8 items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400"
                aria-label="Cerrar notificación"
            >
                <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1l12 12M13 1 1 13" />
                </svg>
            </button>
        </div>
    );
};
