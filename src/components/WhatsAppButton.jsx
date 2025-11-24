import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = () => {
    const phoneNumber = "5511999999999"; // Replace with actual number
    const message = "Olá! Gostaria de agendar um serviço.";

    return (
        <a
            href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg z-50 transition-transform hover:scale-110 flex items-center justify-center"
            aria-label="Contato via WhatsApp"
        >
            <MessageCircle className="h-8 w-8" />
        </a>
    );
};

export default WhatsAppButton;
