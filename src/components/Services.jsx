import React from 'react';
import { Wrench, Car, Settings, Battery, Disc, ShieldCheck } from 'lucide-react';

const services = [
    {
        icon: <Wrench className="h-10 w-10 text-primary" />,
        title: 'Mecânica Geral',
        description: 'Manutenção completa de motores, suspensão, freios e transmissão.'
    },
    {
        icon: <Car className="h-10 w-10 text-primary" />,
        title: 'Revisão Preventiva',
        description: 'Check-up completo para garantir a segurança e performance do seu veículo.'
    },
    {
        icon: <Settings className="h-10 w-10 text-primary" />,
        title: 'Injeção Eletrônica',
        description: 'Diagnóstico computadorizado e reparo de sistemas de injeção.'
    },
    {
        icon: <Battery className="h-10 w-10 text-primary" />,
        title: 'Elétrica',
        description: 'Reparos em alternadores, arranques, baterias e iluminação.'
    },
    {
        icon: <Disc className="h-10 w-10 text-primary" />,
        title: 'Freios',
        description: 'Troca de pastilhas, discos e manutenção do sistema ABS.'
    },
    {
        icon: <ShieldCheck className="h-10 w-10 text-primary" />,
        title: 'Troca de Óleo',
        description: 'Substituição de óleo e filtros com produtos de alta qualidade.'
    }
];

const Services = () => {
    return (
        <section id="services" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Nossos <span className="text-primary">Serviços</span></h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Oferecemos uma ampla gama de serviços automotivos para manter seu carro sempre novo.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div key={index} className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow border-b-4 border-transparent hover:border-primary">
                            <div className="mb-6 bg-green-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-3 text-center">{service.title}</h3>
                            <p className="text-gray-600 text-center">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
