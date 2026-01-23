import { driver } from "driver.js";
import "driver.js/dist/driver.css";
import { useState } from "react";

const TOUR_COMPLETED_KEY = "huinspector_tour_completed";

export const useAppTour = () => {
    const [tourCompleted, setTourCompleted] = useState(() => {
        return localStorage.getItem(TOUR_COMPLETED_KEY) === "true";
    });

    const startTour = () => {
        const driverObj = driver({
            showProgress: true,
            showButtons: ['next', 'previous', 'close'],
            steps: [
                {
                    element: 'body',
                    popover: {
                        title: '¡Bienvenido a HU Inspector! 🎉',
                        description: 'Te guiaremos por las funcionalidades principales de la aplicación para que puedas comenzar a analizar tus historias de usuario.',
                        side: "over",
                        align: 'center'
                    }
                },
                {
                    element: '[data-tour="new-chat"]',
                    popover: {
                        title: 'Nuevo Chat',
                        description: 'Haz clic aquí para comenzar un nuevo análisis de HU. Esto limpiará el chat actual y te permitirá empezar desde cero.',
                        side: "right",
                        align: 'start'
                    }
                },
                {
                    element: '[data-tour="search-chats"]',
                    popover: {
                        title: 'Buscar Chats',
                        description: 'Busca entre tus chats guardados por nombre o contenido. Perfecto para encontrar análisis anteriores rápidamente.',
                        side: "right",
                        align: 'start'
                    }
                },
                {
                    element: '[data-tour="first-steps"]',
                    popover: {
                        title: 'Primeros Pasos',
                        description: 'Si necesitas ver este tour nuevamente, siempre puedes hacer clic aquí para volver a iniciarlo.',
                        side: "right",
                        align: 'start'
                    }
                },
                {
                    element: '[data-tour="chat-history"]',
                    popover: {
                        title: 'Historial de HUs',
                        description: 'Aquí verás todas tus historias de usuario analizadas. Haz clic en cualquiera para ver su análisis completo.',
                        side: "right",
                        align: 'start'
                    }
                },
                {
                    element: '[data-tour="chat-area"]',
                    popover: {
                        title: 'Área de Análisis',
                        description: 'Aquí ingresarás tu historia de usuario y verás los resultados del análisis. El agente identificará vacíos, ambigüedades, riesgos y te dará recomendaciones.',
                        side: "top",
                        align: 'center'
                    }
                },
                {
                    element: 'body',
                    popover: {
                        title: '¡Listo para empezar! 🚀',
                        description: 'Ya estás listo para comenzar a analizar tus historias de usuario. ¡Buena suerte!',
                        side: "over",
                        align: 'center'
                    }
                }
            ],
            onDestroyStarted: () => {
                driverObj.destroy();
                markTourAsCompleted();
            },
        });

        driverObj.drive();
    };

    const markTourAsCompleted = () => {
        localStorage.setItem(TOUR_COMPLETED_KEY, "true");
        setTourCompleted(true);
    };

    const resetTour = () => {
        localStorage.removeItem(TOUR_COMPLETED_KEY);
        setTourCompleted(false);
    };

    // Comentado: auto-start deshabilitado para no molestar al usuario
    // useEffect(() => {
    //     // Auto-start tour on first visit
    //     if (!tourCompleted) {
    //         // Pequeño delay para que se cargue la UI
    //         const timer = setTimeout(() => {
    //             startTour();
    //         }, 500);
    //         return () => clearTimeout(timer);
    //     }
    // }, [tourCompleted]);

    return {
        startTour,
        resetTour,
        tourCompleted,
    };
};
