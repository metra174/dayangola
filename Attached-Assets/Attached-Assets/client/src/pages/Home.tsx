import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { ContactForm } from "@/components/ContactForm";
import { Section } from "@/components/Section";
import { FaWhatsapp, FaInstagram, FaMapMarkerAlt } from "react-icons/fa";
import { Star, Check, Sparkles, Gem, Utensils, Calendar, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Home() {
  const whatsappNumber = "244925909642";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20 selection:text-secondary">
      <Navigation />

      {/* Floating WhatsApp Button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform duration-300 flex items-center justify-center"
      >
        <FaWhatsapp className="w-8 h-8" />
      </a>

      {/* HERO SECTION */}
      <section id="hero" className="relative h-screen min-h-[700px] flex items-center justify-center text-center px-4 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          {/* luxury wedding hall with crystal chandeliers */}
          <img 
            src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2098&auto=format&fit=crop" 
            alt="Luxurious Wedding Hall" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <p className="text-primary tracking-[0.2em] uppercase text-sm md:text-base mb-4 font-semibold">
              Elegância & Sofisticação
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display text-white mb-6 leading-tight">
              Casamentos Clássicos <br /> <span className="text-primary italic font-serif text-3xl md:text-6xl lg:text-7xl">Inesquecíveis</span>
            </h1>
            <p className="text-gray-200 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed mb-10">
              Transformamos o seu grande dia em uma experiência memorável com decoração requintada e serviço de buffet premium em Talatona.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#contact" className="luxury-button luxury-button-primary w-full sm:w-auto">
                Solicitar Orçamento
              </a>
              <a href="#gallery" className="luxury-button luxury-button-outline w-full sm:w-auto">
                Ver Portfólio
              </a>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-white to-transparent mx-auto" />
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <Section id="about" className="bg-white">
        <div className="container-padding grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-primary/20 z-0 hidden md:block" />
            {/* Elegant wedding details */}
            <img 
              src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop" 
              alt="Casamento de Luxo" 
              className="relative z-10 w-full h-auto shadow-2xl"
            />
          </div>
          
          <div className="order-1 lg:order-2 space-y-6">
            <h2 className="section-title text-left">Sobre a DayAngola</h2>
            <div className="w-20 h-[1px] bg-primary mb-6" />
            <p className="text-muted-foreground leading-relaxed text-lg font-light">
              A <strong className="text-secondary font-medium">DayAngola</strong> é especializada na criação de ambientes luxuosos para casamentos clássicos. Nossa paixão é traduzir sonhos em realidade através de uma estética refinada e atemporal.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg font-light">
              Trabalhamos com decoração de alto padrão e buffet refinado, garantindo um evento sofisticado, organizado e inesquecível para você e seus convidados.
            </p>
            
            <div className="flex items-center space-x-2 text-secondary pt-4">
              <FaMapMarkerAlt className="text-primary w-5 h-5" />
              <span className="text-sm tracking-wide uppercase font-semibold">Talatona – Luanda, Angola</span>
            </div>
            
            <div className="pt-8 grid grid-cols-2 gap-8">
              <div>
                <span className="block text-4xl font-display text-primary mb-2">10+</span>
                <span className="text-sm text-muted-foreground uppercase tracking-wider">Anos de Experiência</span>
              </div>
              <div>
                <span className="block text-4xl font-display text-primary mb-2">500+</span>
                <span className="text-sm text-muted-foreground uppercase tracking-wider">Casamentos Realizados</span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* SERVICES SECTION */}
      <Section id="services" className="bg-muted">
        <div className="container-padding">
          <h2 className="section-title">Nossos Serviços</h2>
          <p className="section-subtitle">
            Cuidamos de cada detalhe para que você possa aproveitar o seu momento.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Sparkles className="w-10 h-10 text-primary" />,
                title: "Decoração Clássica",
                description: "Arranjos florais exuberantes, mobiliário de época e ambientação luxuosa que define o tom do seu evento."
              },
              {
                icon: <Gem className="w-10 h-10 text-primary" />,
                title: "Iluminação Premium",
                description: "Lustres de cristal imponentes e iluminação cênica que criam a atmosfera perfeita para fotografias incríveis."
              },
              {
                icon: <Utensils className="w-10 h-10 text-primary" />,
                title: "Buffet Sofisticado",
                description: "Menu gastronômico completo com entradas, pratos principais e sobremesas que encantam o paladar."
              }
            ].map((service, index) => (
              <div key={index} className="bg-white p-8 md:p-12 shadow-sm hover:shadow-lg transition-all duration-300 border-b-2 border-transparent hover:border-primary group">
                <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-display mb-4 text-secondary">{service.title}</h3>
                <p className="text-muted-foreground font-light leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* PACKAGE HIGHLIGHT */}
      <Section className="bg-secondary text-white relative">
        <div className="absolute inset-0 opacity-10 pattern-dots" />
        <div className="container-padding relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block px-4 py-1 border border-primary text-primary text-xs uppercase tracking-[0.2em]">
                Destaque
              </div>
              <h2 className="text-4xl md:text-6xl font-display">Pacote Paraíso</h2>
              <p className="text-white/70 text-lg leading-relaxed max-w-md">
                A solução completa para quem busca excelência sem preocupações. Ideal para celebrações grandiosas.
              </p>
              
              <ul className="space-y-4">
                {[
                  "Decoração completa de luxo",
                  "Mesa de honra personalizada",
                  "Buffet premium com bebidas inclusas",
                  "Bolo de noiva artístico",
                  "Equipe de garçons e cerimonial",
                  "Válido a partir de 100 convidados"
                ].map((item, i) => (
                  <li key={i} className="flex items-start space-x-3 text-white/90">
                    <Check className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="font-light">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4">
                <a href="#contact" className="luxury-button luxury-button-primary">
                  Solicitar Proposta
                </a>
              </div>
            </div>
            
            <div className="relative h-[500px] w-full bg-neutral-800 p-4 rotate-1 shadow-2xl border border-white/10">
              {/* Wedding table setup */}
              <img 
                src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=2070&auto=format&fit=crop"
                alt="Pacote Paraíso Setup" 
                className="w-full h-full object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-white text-secondary p-8 shadow-xl max-w-xs hidden md:block">
                <p className="font-serif italic text-lg text-center">
                  "O luxo está em cada detalhe."
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* PACKAGES GALLERY */}
      <Section id="packages" className="bg-white">
        <div className="container-padding">
          <h2 className="section-title text-primary uppercase tracking-[0.2em] text-sm mb-4">Nossos Pacotes</h2>
          <h3 className="text-3xl md:text-5xl font-display text-center mb-12 text-secondary">Experiências Exclusivas</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                title: "Pacote Premium", 
                src: "https://i.imgur.com/U7CtHcQ.jpeg",
                description: "O ápice do luxo para celebrações inesquecíveis."
              },
              { 
                title: "Pacote Elegance", 
                src: "https://i.imgur.com/e0kA65K.jpeg",
                description: "Sofisticação clássica em cada detalhe."
              },
              { 
                title: "Pacote Baby", 
                src: "https://i.imgur.com/P11SYXf.jpeg",
                description: "Momentos doces para os primeiros grandes passos."
              },
              { 
                title: "Classic Gold", 
                src: "https://i.imgur.com/oLMFQeD.jpeg",
                description: "A tradição do ouro em sua melhor forma."
              },
              { 
                title: "Silver Dream", 
                src: "https://i.imgur.com/lVZSQJX.jpeg",
                description: "Brilho e modernidade para seu grande dia."
              },
              { 
                title: "Royal Wedding", 
                src: "https://i.imgur.com/fHZiSDP.jpeg",
                description: "Digno da realeza, planejado para você."
              },
              { 
                title: "Garden Luxury", 
                src: "https://i.imgur.com/J6vlvDG.jpeg",
                description: "A natureza abraçada pelo requinte."
              },
              { 
                title: "Modern Chic", 
                src: "https://i.imgur.com/evgjA73.jpeg",
                description: "Minimalismo com impacto visual máximo."
              },
              { 
                title: "Crystal Night", 
                src: "https://i.imgur.com/PmbAofU.jpeg",
                description: "O brilho dos cristais sob as luzes de Luanda."
              },
              { 
                title: "Vintage Charm", 
                src: "https://i.imgur.com/0s5Ccl0.jpeg",
                description: "O charme do passado com o conforto do presente."
              },
              { 
                title: "Romantic Rose", 
                src: "https://i.imgur.com/p8IiOpt.jpeg",
                description: "Tons suaves para uma união eterna."
              },
              { 
                title: "Majestic Hall", 
                src: "https://i.imgur.com/hRd5izV.jpeg",
                description: "A grandeza que sua história merece."
              }
            ].map((pkg, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative overflow-hidden bg-muted aspect-[4/5] shadow-sm hover:shadow-2xl transition-all duration-500"
              >
                <img 
                  src={pkg.src} 
                  alt={pkg.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
                <div className="absolute inset-0 flex flex-col justify-end p-8 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h4 className="font-display text-2xl mb-2 text-primary">{pkg.title}</h4>
                  <p className="text-sm font-light text-white/80 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {pkg.description}
                  </p>
                  <div className="mt-4 w-10 h-[1px] bg-primary group-hover:w-full transition-all duration-500" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* GALLERY */}
      <Section id="gallery" className="bg-white">
        <div className="container-padding">
          <h2 className="section-title">Galeria de Sonhos</h2>
          <p className="section-subtitle">
            Inspire-se com alguns dos momentos mágicos que ajudamos a criar.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[300px]">
            {[
              { 
                src: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop", 
                alt: "Bride Entrance",
                colSpan: "lg:col-span-2" 
              },
              { 
                src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=2070&auto=format&fit=crop", 
                alt: "Wedding Details",
                colSpan: "" 
              },
              { 
                src: "https://images.unsplash.com/photo-1510076857177-7470076d4098?q=80&w=2072&auto=format&fit=crop", 
                alt: "Table Setting",
                colSpan: "" 
              },
              { 
                src: "https://images.unsplash.com/photo-1478146059778-26028b07395a?q=80&w=2092&auto=format&fit=crop", 
                alt: "Wedding Cake",
                colSpan: "" 
              },
              { 
                src: "https://images.unsplash.com/photo-1522673607200-1645062cd958?q=80&w=2060&auto=format&fit=crop", 
                alt: "Groom and Bride",
                colSpan: "lg:col-span-2" 
              },
              { 
                src: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop", 
                alt: "Outdoor Setting",
                colSpan: "" 
              },
            ].map((img, idx) => (
              <div key={idx} className={cn("relative group overflow-hidden cursor-pointer", img.colSpan)}>
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white uppercase tracking-widest text-sm border border-white px-4 py-2">
                    Ver Detalhes
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* TESTIMONIALS */}
      <Section className="bg-muted">
        <div className="container-padding">
          <h2 className="section-title">O Que Dizem Nossos Noivos</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              {
                text: "Foi o casamento dos nossos sonhos. Cada detalhe estava impecável, desde a entrada até o último doce da mesa.",
                author: "Ana & Pedro",
                date: "Novembro 2023"
              },
              {
                text: "Profissionalismo e luxo definem. A equipe da DayAngola transformou o salão em um verdadeiro palácio.",
                author: "Mariana & João",
                date: "Janeiro 2024"
              },
              {
                text: "O buffet estava divino e a decoração superou todas as nossas expectativas. Recomendamos de olhos fechados.",
                author: "Cláudia & Ricardo",
                date: "Março 2024"
              }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white p-8 shadow-sm relative pt-12">
                <div className="absolute top-8 left-8 text-primary/20">
                  <span className="text-6xl font-serif">"</span>
                </div>
                <p className="text-muted-foreground relative z-10 font-light mb-6 italic">
                  {testimonial.text}
                </p>
                <div>
                  <h4 className="font-display text-secondary">{testimonial.author}</h4>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">{testimonial.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CONTACT & FOOTER */}
      <Section id="contact" className="bg-secondary text-white pb-0">
        <div className="container-padding pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-display mb-6">Vamos Planejar o Seu Grande Dia?</h2>
              <p className="text-white/70 text-lg font-light max-w-lg">
                Entre em contato conosco para agendar uma visita ao nosso showroom ou solicitar um orçamento personalizado.
              </p>
              
              <div className="space-y-6 pt-4">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/20 p-3 rounded-full">
                    <Phone className="text-primary w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-display mb-1">Telefone / WhatsApp</h4>
                    <p className="text-white/70 font-light">+244 925 909 642</p>
                    <p className="text-white/70 font-light">+244 951 896 255</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/20 p-3 rounded-full">
                    <FaMapMarkerAlt className="text-primary w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-display mb-1">Localização</h4>
                    <p className="text-white/70 font-light">Talatona – Luanda, Angola</p>
                  </div>
                </div>
              </div>

              <div className="pt-8">
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] hover:bg-[#20b858] text-white px-8 py-4 rounded flex items-center justify-center w-full md:w-auto gap-3 transition-colors font-semibold shadow-lg shadow-green-900/20"
                >
                  <FaWhatsapp className="w-6 h-6" />
                  Falar no WhatsApp Agora
                </a>
              </div>
            </div>
            
            <div className="bg-white p-8 md:p-10 text-secondary shadow-2xl">
              <h3 className="text-2xl font-display mb-6">Envie uma Mensagem</h3>
              <ContactForm />
            </div>
          </div>
        </div>
        
        {/* Footer Bottom */}
        <div className="border-t border-white/10 py-8 text-center text-white/40 text-sm font-light">
          <div className="container-padding flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; {new Date().getFullYear()} DayAngola. Todos os direitos reservados.</p>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-primary transition-colors">Instagram</a>
              <a href="#" className="hover:text-primary transition-colors">Facebook</a>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
