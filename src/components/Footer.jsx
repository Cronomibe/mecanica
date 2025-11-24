import React from 'react';
import { Wrench, Instagram, Facebook, Linkedin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-950 text-gray-400 py-12 border-t border-gray-800">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center space-x-2 mb-4">
                            <Wrench className="text-primary h-8 w-8" />
                            <span className="text-2xl font-bold text-white">Mecânica <span className="text-primary">Pro</span></span>
                        </div>
                        <p className="mb-4 max-w-md">
                            Sua oficina de confiança. Serviços de alta qualidade com garantia e preço justo. Cuidamos do seu carro como se fosse nosso.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="hover:text-primary transition-colors"><Instagram className="h-6 w-6" /></a>
                            <a href="#" className="hover:text-primary transition-colors"><Facebook className="h-6 w-6" /></a>
                            <a href="#" className="hover:text-primary transition-colors"><Linkedin className="h-6 w-6" /></a>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-white font-bold text-lg mb-4">Links Rápidos</h3>
                        <ul className="space-y-2">
                            <li><a href="#home" className="hover:text-primary transition-colors">Início</a></li>
                            <li><a href="#services" className="hover:text-primary transition-colors">Serviços</a></li>
                            <li><a href="#about" className="hover:text-primary transition-colors">Sobre</a></li>
                            <li><a href="#contact" className="hover:text-primary transition-colors">Contato</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-bold text-lg mb-4">Horário de Funcionamento</h3>
                        <ul className="space-y-2">
                            <li>Seg - Sex: 08:00 - 18:00</li>
                            <li>Sáb: 08:00 - 12:00</li>
                            <li>Dom: Fechado</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-sm">
                    <p>&copy; {new Date().getFullYear()} Mecânica Pro. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
