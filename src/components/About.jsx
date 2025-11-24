import React from 'react';

const About = () => {
    return (
        <section id="about" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center gap-12">
                    <div className="md:w-1/2">
                        <img
                            src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                            alt="Mecânico trabalhando"
                            className="rounded-lg shadow-xl w-full h-auto object-cover"
                        />
                    </div>
                    <div className="md:w-1/2">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Sobre a <span className="text-primary">Mecânica Pro</span></h2>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            Há mais de 15 anos no mercado, a Mecânica Pro se destaca pela excelência no atendimento e qualidade técnica. Nossa equipe é formada por profissionais altamente qualificados e apaixonados por carros.
                        </p>
                        <p className="text-gray-600 mb-6 leading-relaxed">
                            Utilizamos equipamentos de última geração para diagnósticos precisos, garantindo que seu veículo receba o melhor tratamento possível. Transparência e honestidade são os pilares do nosso trabalho.
                        </p>
                        <ul className="space-y-3 mb-8">
                            <li className="flex items-center text-gray-700">
                                <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                                Equipe certificada e experiente
                            </li>
                            <li className="flex items-center text-gray-700">
                                <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                                Garantia em todos os serviços
                            </li>
                            <li className="flex items-center text-gray-700">
                                <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                                Peças originais e de primeira linha
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
