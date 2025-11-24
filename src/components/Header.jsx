import React, { useState } from 'react';
import { Menu, X, Wrench } from 'lucide-react';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="bg-white shadow-md fixed w-full z-50">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <div className="flex items-center space-x-2">
                    <Wrench className="text-primary h-8 w-8" />
                    <span className="text-2xl font-bold text-gray-800">Mecânica <span className="text-primary">Pro</span></span>
                </div>

                {/* Desktop Menu */}
                <nav className="hidden md:flex space-x-8">
                    <a href="#home" className="text-gray-600 hover:text-primary transition-colors">Início</a>
                    <a href="#services" className="text-gray-600 hover:text-primary transition-colors">Serviços</a>
                    <a href="#about" className="text-gray-600 hover:text-primary transition-colors">Sobre</a>
                    <a href="#contact" className="bg-primary text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors">Contato</a>
                </nav>

                {/* Mobile Menu Button */}
                <button className="md:hidden text-gray-600" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t">
                    <div className="flex flex-col p-4 space-y-4">
                        <a href="#home" className="text-gray-600 hover:text-primary" onClick={() => setIsOpen(false)}>Início</a>
                        <a href="#services" className="text-gray-600 hover:text-primary" onClick={() => setIsOpen(false)}>Serviços</a>
                        <a href="#about" className="text-gray-600 hover:text-primary" onClick={() => setIsOpen(false)}>Sobre</a>
                        <a href="#contact" className="text-primary font-semibold" onClick={() => setIsOpen(false)}>Contato</a>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
