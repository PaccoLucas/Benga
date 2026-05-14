import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Zap, Shield, Flame, Wrench, ArrowRight, Instagram, Youtube, MapPin } from 'lucide-react';
import { ChatBot } from '@/components/ChatBot';
import { Agendamento } from '@/components/Agendamento';

import img1 from "@assets/Screenshot_20260514_113954_Instagram_1778770238895.jpg";
import img2 from "@assets/Screenshot_20260514_113943_Instagram_1778770238979.jpg";
import img3 from "@assets/Screenshot_20260514_113935_Instagram_1778770239012.jpg";
import img4 from "@assets/Screenshot_20260514_113930_Instagram_1778770239053.jpg";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  const WHATSAPP_URL = "https://wa.me/5519999823239";

  const services = [
    { title: "Remap / Reprogramação", desc: "Ajuste fino da ECU para ganhos extremos de potência e torque com segurança.", icon: Zap },
    { title: "Difusor Estilo Golf GTI", desc: "Instalação profissional de difusores traseiros para um visual agressivo.", icon: Shield },
    { title: "Catback UP TSI", desc: "Sistemas de escapamento dimensionados para melhor fluxo e ronco inconfundível.", icon: Flame },
    { title: "Stage 3 com Turbina", desc: "Upgrades completos de turbocompressor para quem busca o limite da performance.", icon: Wrench },
    { title: "Preparação Completa", desc: "Projetos sob medida montados do zero para rua ou pista.", icon: Zap },
    { title: "Diagnóstico Automotivo", desc: "Análise computadorizada profunda para detectar qualquer anomalia no projeto.", icon: Shield },
  ];

  return (
    <div className="bg-background min-h-screen text-foreground selection:bg-primary selection:text-white font-sans overflow-x-hidden">
      
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-40 bg-background/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-display font-black text-2xl tracking-tighter uppercase text-white">
              BENGA<span className="text-primary">TV</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 font-medium text-sm tracking-wider uppercase">
            <a href="#servicos" className="hover:text-primary transition-colors">Serviços</a>
            <a href="#sobre" className="hover:text-primary transition-colors">Sobre</a>
            <a href="#resultados" className="hover:text-primary transition-colors">Resultados</a>
            <a href="#agendamento" className="hover:text-primary transition-colors">Agendar</a>
          </div>
          <a 
            href={WHATSAPP_URL} 
            target="_blank" 
            rel="noreferrer"
            className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-none font-bold uppercase tracking-widest text-sm transition-transform hover:scale-105"
          >
            Agendar Projeto
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background z-10" />
          <motion.img 
            style={{ y }}
            src={img1} 
            className="w-full h-[120%] object-cover opacity-30 object-center"
            alt="Oficina Benga TV"
          />
        </div>
        
        <div className="container mx-auto px-6 relative z-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="font-display font-black text-6xl md:text-8xl lg:text-9xl uppercase tracking-tighter leading-none mb-6">
              A Oficina Onde <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">
                Lendas Nascem
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-zinc-400 max-w-3xl mx-auto mb-10 font-medium">
              Especialistas em VW performance. Transformamos seu carro comum em um monstro das ruas. +4.000 remaps feitos.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="bg-primary text-white font-bold uppercase tracking-widest px-8 py-4 w-full sm:w-auto hover:bg-orange-600 transition-all hover:scale-105 flex items-center justify-center gap-2"
              >
                Fazer Orçamento <ArrowRight className="w-5 h-5" />
              </a>
              <a 
                href="#resultados"
                className="bg-zinc-800 text-white font-bold uppercase tracking-widest px-8 py-4 w-full sm:w-auto hover:bg-zinc-700 transition-colors border border-white/10"
              >
                Ver Resultados
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-zinc-500"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-white/5 bg-zinc-950">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center divide-y md:divide-y-0 md:divide-x divide-white/5">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="py-4"
            >
              <div className="font-display font-black text-5xl text-white mb-2">+4 MIL</div>
              <div className="text-primary font-bold uppercase tracking-widest text-sm">Remaps Feitos</div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="py-4"
            >
              <div className="font-display font-black text-5xl text-white mb-2">+5 MIL</div>
              <div className="text-primary font-bold uppercase tracking-widest text-sm">Difusores Instalados</div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="py-4"
            >
              <div className="font-display font-black text-5xl text-white mb-2">506K</div>
              <div className="text-primary font-bold uppercase tracking-widest text-sm">Inscritos no YouTube</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About / Plínio Section */}
      <section id="sobre" className="py-32 relative">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-transparent blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
              <img 
                src={img4} 
                alt="Plínio Palmeira" 
                className="relative w-full h-[600px] object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute bottom-0 left-0 p-8 bg-gradient-to-t from-black via-black/80 to-transparent w-full">
                <div className="font-display font-black text-3xl">Plínio Palmeira</div>
                <div className="text-primary font-bold uppercase tracking-wider text-sm mt-1">Fundador</div>
              </div>
            </div>
            
            <div>
              <h2 className="font-display font-black text-4xl md:text-6xl uppercase tracking-tighter mb-8">
                A Autoridade em <br />
                <span className="text-primary">Performance</span>
              </h2>
              <p className="text-xl text-zinc-400 mb-6 leading-relaxed">
                Nascida do canal de YouTube com mais de meio milhão de apaixonados, a Loja Benga TV não é apenas uma oficina. É um laboratório de potência.
              </p>
              <p className="text-zinc-500 mb-10 leading-relaxed text-lg">
                Somos fanáticos por VW. UP TSI, Golf GTI, Jetta. Conhecemos as entranhas de cada motor e sabemos exatamente como extrair cada cavalo escondido sem comprometer a durabilidade. Nosso compromisso é com o asfalto.
              </p>
              
              <div className="flex gap-4">
                <a href="https://instagram.com/lojabengatv" target="_blank" rel="noreferrer" className="flex items-center justify-center w-14 h-14 bg-zinc-900 border border-white/10 hover:border-primary hover:text-primary transition-colors">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="https://youtube.com/bengatv" target="_blank" rel="noreferrer" className="flex items-center justify-center w-14 h-14 bg-zinc-900 border border-white/10 hover:border-primary hover:text-primary transition-colors">
                  <Youtube className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="servicos" className="py-32 bg-zinc-950 relative border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-display font-black text-4xl md:text-6xl uppercase tracking-tighter mb-4">
              Nossos <span className="text-primary">Serviços</span>
            </h2>
            <p className="text-zinc-400 text-xl max-w-2xl mx-auto">Trabalhos executados com precisão cirúrgica por quem entende de verdade.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-zinc-900 border border-white/5 p-8 hover:border-primary/50 transition-colors group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full group-hover:bg-primary/20 transition-colors"></div>
                <service.icon className="w-12 h-12 text-primary mb-6" />
                <h3 className="font-display font-bold text-xl uppercase mb-3">{service.title}</h3>
                <p className="text-zinc-400">{service.desc}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <a 
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest hover:text-white transition-colors"
            >
              Agendar serviço pelo WhatsApp <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Results / Gallery */}
      <section id="resultados" className="py-32 relative">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="font-display font-black text-4xl md:text-6xl uppercase tracking-tighter mb-4">
                Asfalto <span className="text-primary">Fervendo</span>
              </h2>
              <p className="text-zinc-400 text-xl max-w-xl">Resultados reais medidos no dinamômetro e comprovados na pista.</p>
            </div>
            <a href="https://instagram.com/lojabengatv" target="_blank" rel="noreferrer" className="flex items-center gap-2 font-bold uppercase tracking-widest text-sm hover:text-primary transition-colors border-b border-primary pb-1">
              Ver mais no Instagram <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden aspect-[4/5] bg-zinc-900"
            >
              <img src={img2} alt="Velocímetros marcando altas velocidades" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-black via-black/40 to-transparent">
                <div className="font-display font-black text-3xl mb-2">257 KM/H</div>
                <p className="text-primary font-bold uppercase tracking-wider text-sm">Limites Quebrados</p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="group relative overflow-hidden aspect-[4/5] bg-zinc-900"
            >
              <img src={img3} alt="Oficina por dentro" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-black via-black/40 to-transparent">
                <div className="font-display font-black text-3xl mb-2">ESTRUTURA DE PONTA</div>
                <p className="text-primary font-bold uppercase tracking-wider text-sm">Dinamômetro próprio</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Agendamento />

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 bg-primary/10 z-0"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background to-background z-10"></div>
        
        <div className="container mx-auto px-6 relative z-20 text-center">
          <h2 className="font-display font-black text-5xl md:text-7xl uppercase tracking-tighter mb-8 max-w-4xl mx-auto">
            Pronto para colocar o pé no <span className="text-primary">fundo?</span>
          </h2>
          <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto">
            Não importa se é para uso diário ou para track days. Nós temos a receita certa para o seu motor.
          </p>
          <a 
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex bg-primary text-white font-bold uppercase tracking-widest px-10 py-5 hover:bg-orange-600 transition-all hover:scale-105 items-center gap-3 text-lg"
          >
            Falar com a equipe <ArrowRight className="w-6 h-6" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 border-t border-white/10 py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 lg:col-span-2">
              <span className="font-display font-black text-3xl tracking-tighter uppercase text-white mb-6 block">
                BENGA<span className="text-primary">TV</span>
              </span>
              <p className="text-zinc-500 max-w-sm mb-6">
                A loja oficial do canal Benga TV. Especialistas em remap, difusores e preparação completa de veículos em Campinas - SP.
              </p>
              <div className="flex gap-4">
                <a href="https://instagram.com/lojabengatv" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-primary transition-colors">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="https://youtube.com/bengatv" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-primary transition-colors">
                  <Youtube className="w-6 h-6" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-white">Contato</h4>
              <ul className="space-y-4 text-zinc-400">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Av. Anton Von Zuben, 2453<br/>Campinas - SP</span>
                </li>
                <li>
                  <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="hover:text-primary transition-colors flex items-center gap-2">
                    (19) 99982-3239
                  </a>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold uppercase tracking-widest text-sm mb-6 text-white">Links</h4>
              <ul className="space-y-3 text-zinc-400 uppercase text-sm font-bold tracking-wider">
                <li><a href="#servicos" className="hover:text-primary transition-colors">Serviços</a></li>
                <li><a href="#sobre" className="hover:text-primary transition-colors">Sobre</a></li>
                <li><a href="#resultados" className="hover:text-primary transition-colors">Resultados</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-600 text-sm">
            <p>&copy; {new Date().getFullYear()} Loja Benga TV. Todos os direitos reservados.</p>
            <p>Built for Speed.</p>
          </div>
        </div>
      </footer>

      <ChatBot />
    </div>
  );
}
