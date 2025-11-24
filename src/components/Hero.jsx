import React from 'react';

const Hero = () => {
    return (
        <section id="home" className="relative bg-gray-900 text-white pt-24 pb-16 md:pt-32 md:pb-24">
            <div className="absolute inset-0 overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1486262715619-01b8c2297605?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                    alt="Oficina Mecânica"
                    className="w-full h-full object-cover opacity-30"
                />
            </div>
            <div className="container mx-auto px-4 relative z-10 text-center md:text-left">
                <div className="md:w-2/3">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        Cuidamos do seu carro com <span className="text-primary">Excelência</span>
                    </h1>
                    <p className="text-xl text-gray-300 mb-8">
                        Serviços de mecânica profissional, diagnóstico computadorizado e manutenção preventiva. Qualidade e confiança que você merece.
                    </p>
                    <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start">
                        <a href="#contact" className="bg-primary hover:bg-green-700 text-white px-8 py-3 rounded-md text-lg font-semibold transition-colors text-center">
                            Agendar Serviço
                        </a>
                        <a href="#services" className="bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 text-white px-8 py-3 rounded-md text-lg font-semibold transition-colors text-center">
                            Nossos Serviços
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
