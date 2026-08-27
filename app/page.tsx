'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

export default function Home() {
  const [langOpen, setLangOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState('PORTUGUÊS');
  const [activeSection, setActiveSection] = useState('home');
  const [envTab, setEnvTab] = useState<'filtragem' | 'reciclagem' | 'escoria'>('filtragem');
  const [miningTab, setMiningTab] = useState<'licenciamento' | 'recursos' | 'futuro'>('licenciamento');


  const [activeFicha, setActiveFicha] = useState<number | null>(null);

 
  const langRef = useRef<HTMLDivElement>(null);

  // Monitora qual seção está visível na tela durante a rolagem
  useEffect(() => {
    const sections = document.querySelectorAll('section[id], footer[id]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Fecha o dropdown de idiomas ao clicar fora
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setLangOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Lista de imagens do carrossel da Hero Section
  const heroImages = [
    '/foto1.jpeg',
    '/foto2.jpeg',
    '/foto3.jpeg',
    '/foto4.png',
    '/foto5.png',
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Transição automática das fotos a cada x segundos
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [heroImages.length]);

  

  
  // Marcos Históricos da Granha Ligas
  const timelineData = [
    { year: '1998', title: 'Mineração Blenda' },
    { year: '1999', title: 'São João del-Rei (MG)' },
    { year: '2003', title: 'Conselheiro Lafaiete (MG)' },
    { year: '2006', title: 'Mineração Resende Costa (MG)' },
    { year: '2007', title: 'Certificação ISO 9001' },
    { year: '2008', title: 'Expansão da Capacidade em São João del-Rei (MG)' },
    { year: '2009', title: 'Mineração em São Tiago (MG)' },
    { year: '2012', title: 'Expansão da Mineração de Resende Costa (MG)' },
    { year: '2014', title: 'Início das Atividades em Corumbá (MS)' },
    { year: '2015', title: 'Construção Sicbras (Paraguai)' },
    { year: '2021', title: 'Mineração Guiratinga (MT)' },
    { year: '2022', title: 'Ampliação Sicbras' },
    { year: '2023', title: 'Aquisição das Hidrelétricas' },
    { year: '2024', title: 'Início das Atividades das Usinas de Energia Solar' },
  ];

  const produtos = [
    {
      nome: 'Ferro Silício (FeSi)',
      descricao: 'Liga utilizada como desoxidante e elemento de liga na produção de aços e ferros fundidos.',
      tag: 'Alta Pureza'
    },
    {
      nome: 'Silício Metálico',
      descricao: 'Matéria-prima essencial para a indústria química, de alumínio e painéis solares.',
      tag: 'Grau Industrial'
    },
    {
      nome: 'Ligas Especiais Sob Medida',
      descricao: 'Desenvolvimento de composições químicas personalizadas conforme a necessidade da sua fundição.',
      tag: 'Customizado'
    }
  ];

  // Componente de bandeira para o menu suspenso
  const FlagIcon = ({ country }: { country: 'BR' | 'ES' | 'US' }) => {
    const flags = {
      BR: { src: 'https://flagcdn.com/w160/br.png', alt: 'Brasil' },
      ES: { src: 'https://flagcdn.com/w160/es.png', alt: 'Espanha' },
      US: { src: 'https://flagcdn.com/w160/us.png', alt: 'Estados Unidos' }
    };

    return (
      <div className="relative w-7 h-5 rounded overflow-hidden shadow-md border border-white/20 shrink-0 inline-block bg-slate-800">
        <img
          src={flags[country].src}
          alt={flags[country].alt}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-black/20 pointer-events-none" />
      </div>
    );
  };

  // Menu de navegação reordenado
  const navLinks = [
    { id: 'home', label: 'HOME' },
    { id: 'historia', label: 'HISTÓRIA' },
    { id: 'produtos', label: 'PRODUTOS' },
    { id: 'meioambiente', label: 'MEIO AMBIENTE' },
    { id: 'trabalhe', label: 'TRABALHE CONOSCO' },
    { id: 'contato', label: 'CONTATO' },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md sticky top-0 z-50">
        <div className="w-full px-6 md:px-12 h-24 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center h-14">
            <Image
              src="/logo.png"
              alt="Granha Ligas Logo"
              width={220}
              height={60}
              className="object-contain h-full w-auto scale-110 origin-left"
              priority
            />
          </div>
          
{/* Menu de Navegação Dinâmico */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-bold tracking-widest uppercase">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`transition-all duration-300 py-1 ${
                  activeSection === link.id
                    ? 'text-blue-400 drop-shadow-[0_10px_8px_rgba(59,130,246,0.3)] font-black'
                    : 'text-slate-300 hover:text-blue-400'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Menu de Idiomas */}
          <div className="relative z-50" ref={langRef}>
            <button
              onClick={() => setLangOpen((prev) => !prev)}
              className="flex items-center justify-center p-2.5 rounded-full bg-slate-900/90 border border-slate-800 text-slate-300 hover:text-white hover:border-emerald-500/50 hover:bg-slate-800 transition-all focus:outline-none shadow-sm"
              aria-label="Selecionar Idioma"
              type="button"
            >
              <svg 
                className="w-6 h-6 text-slate-200 hover:text-emerald-400 transition-colors" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1.8" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.6 9h16.8M3.6 15h16.8" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.5 3a17 17 0 000 18M12.5 3a17 17 0 010 18" />
              </svg>
            </button>

            {langOpen && (
              <div className="absolute right-0 mt-3 w-48 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl py-2 z-50 divide-y divide-slate-800/50">
                <button
                  type="button"
                  onClick={() => { setCurrentLang('PORTUGUÊS'); setLangOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold tracking-wider transition-colors uppercase ${
                    currentLang === 'PORTUGUÊS' ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <FlagIcon country="BR" />
                  <span>PORTUGUÊS</span>
                </button>

                <button
                  type="button"
                  onClick={() => { setCurrentLang('ESPAÑOL'); setLangOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold tracking-wider transition-colors uppercase ${
                    currentLang === 'ESPAÑOL' ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <FlagIcon country="ES" />
                  <span>ESPAÑOL</span>
                </button>

                <button
                  type="button"
                  onClick={() => { setCurrentLang('ENGLISH'); setLangOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold tracking-wider transition-colors uppercase ${
                    currentLang === 'ENGLISH' ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <FlagIcon country="US" />
                  <span>ENGLISH</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="scroll-mt-24 relative min-h-[calc(100vh-6rem)] flex items-center justify-start overflow-hidden">
        {heroImages.map((imgSrc, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out transform ${
              idx === currentImageIndex 
                ? 'opacity-100 scale-100 translate-x-0 pointer-events-auto' 
                : 'opacity-0 scale-105 translate-x-4 pointer-events-none'
            }`}
          >
            <Image
              src={imgSrc}
              alt={`Granha Ligas Background ${idx + 1}`}
              fill
              priority={idx === 0}
              className="object-cover object-center"
            />
          </div>
        ))}

        <div className="absolute inset-0 bg-slate-950/65 backdrop-blur-[1px]"></div>

        <div className="relative z-10 w-full pl-8 md:pl-16 pr-6 py-12 flex flex-col justify-center items-start space-y-6">
          <div className="space-y-2">
            <h1 
              style={{ textShadow: '3px 3px 8px rgba(0,0,0,0.9)' }} 
              className="text-4xl md:text-6xl font-black tracking-wider uppercase text-white text-left"
            >
              GRANHA LIGAS
            </h1>
          </div>

          <div className="max-w-md space-y-2 text-left">
            <h2 className="text-xl md:text-2xl font-extrabold tracking-tight leading-snug text-slate-100 drop-shadow-md">
              Alta performance e precisão na produção industrial
            </h2>

            <p className="text-sm md:text-base text-slate-300 font-light leading-relaxed">
              Infraestrutura fabril de ponta para suprir as demandas mais exigentes do mercado nacional e internacional.
            </p>
          </div>
        </div>
      </section>

      {/* Seção História */}
      <section id="historia" className="scroll-mt-24 py-24 px-6 md:px-16 bg-slate-950 border-t border-slate-900 relative">
        <div className="max-w-6xl mx-auto space-y-12">
          
          <div className="text-center space-y-3">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-wider text-white">
              HISTÓRIA
            </h2>
            <p className="text-xs md:text-sm font-bold tracking-widest text-emerald-400 uppercase">
              CONHEÇA UM POUCO DA NOSSA HISTÓRIA
            </p>
          </div>

          <div className="max-w-4xl mx-auto text-center text-slate-300 text-sm md:text-base leading-relaxed space-y-4">
            <p>
              Fundada em fevereiro de 2000, a <strong className="text-white">Granha Ligas</strong> iniciou suas operações em São João del-Rei/MG, expandindo para Conselheiro Lafaiete/MG em 2004 e Corumbá/MS em 2014. Posiciona-se como o terceiro maior produtor nacional de ferro ligas de manganês, atingindo a marca de 6.000 toneladas mensais.
            </p>
            <p>
              Nossa produção atende 80% do mercado interno e 20% do mercado externo, exportando principalmente para a América Latina. Além das ferro ligas (especialmente FeSiMn 12/16 e FeMnAC), contamos com minerações próprias de minério de manganês, cultivo de eucalipto para bioenergia e usinas de energia sustentável, garantindo controle total sobre o processo produtivo.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 pt-4">
            {timelineData.map((item, index) => (
              <div 
                key={index} 
                className="flex flex-col items-center text-center p-5 rounded-xl border border-slate-900 bg-slate-900/40 hover:border-emerald-500/40 hover:bg-slate-900/70 transition-all hover:-translate-y-1 shadow-sm"
              >
                <span className="text-3xl md:text-4xl font-black text-emerald-400 mb-2 tracking-tight">
                  {item.year}
                </span>
                <p className="text-xs md:text-sm font-semibold uppercase tracking-wider text-slate-300 leading-snug">
                  {item.title}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

 {/* Seção Produtos */}
      <section id="produtos" className="scroll-mt-24 py-20 px-6 max-w-7xl mx-auto border-t border-slate-900">
        <div className="text-center space-y-4 mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Nossas Soluções & Produtos</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Garantia de composição química rigorosa e padrão de qualidade constante para sua fundição.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1: Ferro Manganês */}
          <div className="bg-slate-900/50 border border-slate-800 hover:border-blue-500/50 p-8 rounded-2xl transition-all hover:-translate-y-1 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold px-3 py-1 bg-blue-500/10 text-blue-400 rounded-md border border-blue-500/20">
                Alta Pureza
              </span>
              <h3 className="text-xl font-bold mt-4 mb-1 text-white">Ferro Manganês - Alto Carbono</h3>
              <p className="text-xs text-blue-300 font-medium mb-3">Manganês, Ferro e Carbono.</p>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Liga fundamental utilizada como poderosa desoxidante e elemento de liga essencial na produção de aços de alta resistência e ferros fundidos.
              </p>
            </div>
            <button
              onClick={() => setActiveFicha(activeFicha === 1 ? null : 1)}
              className="text-blue-400 hover:text-blue-300 text-sm font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer text-left"
            >
              Solicitar Ficha Técnica &rarr;
            </button>
          </div>

          {/* Card 2: Ferro Sílico-Manganês */}
          <div className="bg-slate-900/50 border border-slate-800 hover:border-blue-500/50 p-8 rounded-2xl transition-all hover:-translate-y-1 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold px-3 py-1 bg-blue-500/10 text-blue-400 rounded-md border border-blue-500/20">
                Grau Industrial
              </span>
              <h3 className="text-xl font-bold mt-4 mb-1 text-white">Ferro Sílico-Manganês</h3>
              <p className="text-xs text-blue-300 font-medium mb-3">Manganês, Silício e Ferro.</p>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Composição otimizada para siderurgia moderna, proporcionando excelente controle de desoxidação e melhoria nas propriedades mecânicas do aço.
              </p>
            </div>
            <button
              onClick={() => setActiveFicha(activeFicha === 2 ? null : 2)}
              className="text-blue-400 hover:text-blue-300 text-sm font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer text-left"
            >
              Solicitar Ficha Técnica &rarr;
            </button>
          </div>

          {/* Card 3: Ligas Especiais */}
          <div className="bg-slate-900/50 border border-slate-800 hover:border-blue-500/50 p-8 rounded-2xl transition-all hover:-translate-y-1 flex flex-col justify-between">
            <div>
              <span className="text-xs font-semibold px-3 py-1 bg-blue-500/10 text-blue-400 rounded-md border border-blue-500/20">
                Customizado
              </span>
              <h3 className="text-xl font-bold mt-4 mb-2 text-white">Ligas Especiais Sob Medida</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Desenvolvimento de composições químicas personalizadas conforme a necessidade específica da sua fundição.
              </p>
            </div>
            <a 
              href="https://wa.me/553299846173?text=Olá,%20gostaria%20de%20solicitar%20a%20ficha%20técnica%20de%20Ligas%20Especiais%20Sob%20Medida." 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-blue-400 hover:text-blue-300 text-sm font-semibold inline-flex items-center gap-1 transition-colors"
>               Solicitar Ficha Técnica &rarr;
</a>
          </div>
        </div>

        {/* Bloco Dinâmico da Ficha Técnica (Aparece ao clicar nos produtos 1 ou 2) */}
        {activeFicha === 1 && (
          <div className="mt-12 bg-slate-950 border border-slate-800 rounded-3xl p-8 relative transition-all">
            <button
              onClick={() => setActiveFicha(null)}
              className="absolute top-6 right-6 text-slate-400 hover:text-white text-xs font-bold bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 cursor-pointer"
            >
              ✕ Fechar Ficha
            </button>
            <div className="space-y-8 max-w-3xl mx-auto">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white">Ferro Manganês - Alto Carbono</h3>
                <p className="text-slate-400 text-sm mt-1">Manganês, Ferro e Carbono.</p>
              </div>

              <div className="space-y-3">
                <h4 className="text-white font-semibold text-center text-lg">Composição Química</h4>
                <div className="border border-slate-700 rounded-xl overflow-hidden">
                  <table className="w-full border-collapse text-sm text-slate-300">
                    <tbody>
                      <tr className="border-b border-slate-700"><td className="p-3 border-r border-slate-700 text-center font-bold w-1/3 bg-slate-900/50">Si</td><td className="p-3 text-center">1,5% max</td></tr>
                      <tr className="border-b border-slate-700"><td className="p-3 border-r border-slate-700 text-center font-bold w-1/3 bg-slate-900/50">C</td><td className="p-3 text-center">6% min - 8% max</td></tr>
                      <tr className="border-b border-slate-700"><td className="p-3 border-r border-slate-700 text-center font-bold w-1/3 bg-slate-900/50">S</td><td className="p-3 text-center">0,03% max</td></tr>
                      <tr className="border-b border-slate-700"><td className="p-3 border-r border-slate-700 text-center font-bold w-1/3 bg-slate-900/50">P</td><td className="p-3 text-center">0,25% max</td></tr>
                      <tr><td className="p-3 border-r border-slate-700 text-center font-bold w-1/3 bg-slate-900/50">Mn</td><td className="p-3 text-center">74% min - 78% max</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                <div className="bg-slate-900/30 p-5 rounded-2xl border border-slate-800">
                  <h5 className="text-white font-semibold mb-3 text-sm">Embalagem</h5>
                  <ul className="text-sm text-slate-300 space-y-2 list-disc list-inside">
                    <li>BIG BAG de 1,5 Ton</li>
                    <li>Granel</li>
                  </ul>
                </div>
                <div className="bg-slate-900/30 p-5 rounded-2xl border border-slate-800">
                  <h5 className="text-white font-semibold mb-3 text-sm">Granulometria</h5>
                  <div className="border border-slate-700 rounded-xl overflow-hidden bg-slate-950">
                    <div className="p-2 text-center text-sm border-b border-slate-700 text-slate-300 font-medium">0 x 4 mm</div>
                    <div className="p-2 text-center text-sm border-b border-slate-700 text-slate-300 font-medium">4 x 12 mm</div>
                    <div className="p-2 text-center text-sm border-b border-slate-700 text-slate-300 font-medium">10 x 60 mm</div>
                    <div className="p-2 text-center text-sm text-slate-300 font-medium">10 x 180 mm</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeFicha === 2 && (
          <div className="mt-12 bg-slate-950 border border-slate-800 rounded-3xl p-8 relative transition-all">
            <button
              onClick={() => setActiveFicha(null)}
              className="absolute top-6 right-6 text-slate-400 hover:text-white text-xs font-bold bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 cursor-pointer"
            >
              ✕ Fechar Ficha
            </button>
            <div className="space-y-8 max-w-3xl mx-auto">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white">Ferro Sílico-Manganês</h3>
                <p className="text-slate-400 text-sm mt-1">Manganês, Silício e Ferro.</p>
              </div>

              <div className="space-y-3">
                <h4 className="text-white font-semibold text-center text-lg">Composição Química</h4>
                <div className="border border-slate-700 rounded-xl overflow-hidden">
                  <table className="w-full border-collapse text-sm text-slate-300">
                    <tbody>
                      <tr className="border-b border-slate-700"><td className="p-3 border-r border-slate-700 text-center font-bold w-1/3 bg-slate-900/50">Si</td><td className="p-3 text-center">12% min - 16% max</td></tr>
                      <tr className="border-b border-slate-700"><td className="p-3 border-r border-slate-700 text-center font-bold w-1/3 bg-slate-900/50">C</td><td className="p-3 text-center">2,5% max</td></tr>
                      <tr className="border-b border-slate-700"><td className="p-3 border-r border-slate-700 text-center font-bold w-1/3 bg-slate-900/50">S</td><td className="p-3 text-center">0,03% max</td></tr>
                      <tr className="border-b border-slate-700"><td className="p-3 border-r border-slate-700 text-center font-bold w-1/3 bg-slate-900/50">P</td><td className="p-3 text-center">0,25% max</td></tr>
                      <tr><td className="p-3 border-r border-slate-700 text-center font-bold w-1/3 bg-slate-900/50">Mn</td><td className="p-3 text-center">65% min</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                <div className="bg-slate-900/30 p-5 rounded-2xl border border-slate-800">
                  <h5 className="text-white font-semibold mb-3 text-sm">Embalagem</h5>
                  <ul className="text-sm text-slate-300 space-y-2 list-disc list-inside">
                    <li>BIG BAG de 1,5 Ton</li>
                    <li>Granel</li>
                  </ul>
                </div>
                <div className="bg-slate-900/30 p-5 rounded-2xl border border-slate-800">
                  <h5 className="text-white font-semibold mb-3 text-sm">Granulometria</h5>
                  <div className="border border-slate-700 rounded-xl overflow-hidden bg-slate-950">
                    <div className="p-2 text-center text-sm border-b border-slate-700 text-slate-300 font-medium">0 x 4 mm</div>
                    <div className="p-2 text-center text-sm border-b border-slate-700 text-slate-300 font-medium">4 x 12 mm</div>
                    <div className="p-2 text-center text-sm border-b border-slate-700 text-slate-300 font-medium">10 x 60 mm</div>
                    <div className="p-2 text-center text-sm text-slate-300 font-medium">10 x 180 mm</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Seção Meio Ambiente & Sustentabilidade */}
      <section id="meioambiente" className="scroll-mt-24 py-24 bg-slate-950 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-20">
          
          {/* Header Meio Ambiente */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-black text-blue-400 leading-tight">
                Energia, Sustentabilidade <br />
                <span className="text-emerald-400">& Meio Ambiente</span>
              </h2>
            </div>
            <div className="relative h-64 md:h-80 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
              <Image 
                src="/foto-meio-ambiente.jpg" 
                alt="Reflorestamento e Meio Ambiente" 
                fill 
                className="object-cover"
              />
            </div>
          </div>

          {/* Empresa Sustentável */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-64 md:h-80 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl order-2 md:order-1">
              <Image 
                src="/empresa-sustentavel.jpg" 
                alt="Florestas de Eucalipto" 
                fill 
                className="object-cover"
              />
            </div>
            <div className="space-y-4 order-1 md:order-2">
              <h3 className="text-2xl md:text-3xl font-black text-emerald-400 uppercase">
                EMPRESA SUSTENTÁVEL
              </h3>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                A Granha Ligas possui licença ambiental para todas as suas unidades, incluindo fábricas e minerações, priorizando o gerenciamento ambiental e as atividades empresariais de acordo com as bases do desenvolvimento sustentável.
              </p>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                Através do plantio de fazendas de reflorestamento a empresa colabora para a redução do desmatamento e melhora da qualidade do ar. Mantém cinturão verde no entorno de toda a fábrica nas duas unidades, o qual vem sendo constantemente adensado pelo plantio de mais árvores.
              </p>
              <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
                Possui sistema de despoeiramento para o seu processo produtivos, aspersão de água nas áreas de circulação de veículos e descarregamento de carvão, sistemas de drenagem, controle de efluentes líquidos, ruídos, qualidade do ar, entre outros.
              </p>
            </div>
          </div>

          {/* Cuidado com o Meio Ambiente */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 md:p-12 text-center space-y-6">
            <h3 className="text-3xl md:text-4xl font-extrabold text-emerald-400">
              Cuidado com o Meio Ambiente
            </h3>
            <p className="text-slate-300 max-w-2xl mx-auto text-base">
              A Granha Ligas tem um compromisso sólido com práticas ambientais, garantindo um crescimento sustentável e responsável.
            </p>
            
            <div className="max-w-3xl mx-auto text-left space-y-4 bg-slate-950/60 p-6 rounded-2xl border border-slate-800">
              <h4 className="text-lg font-bold text-emerald-300">Sustentabilidade na Produção</h4>
              <p className="text-slate-300 text-sm leading-relaxed">
                <strong className="text-white">Controle de Emissões Atmosféricas:</strong> A Granha Ligas adota tecnologias avançadas para minimizar o impacto ambiental de suas operações, com foco no controle de emissões atmosféricas. A redução das matérias-primas nos fornos e os processos de britagem geram particulados que, se não forem adequadamente tratados, podem impactar a qualidade do ar.
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                Para evitar esse impacto, utilizamos <strong className="text-emerald-400 underline">filtros de mangas</strong> de alta eficiência, que capturam as partículas antes que sejam liberadas na atmosfera.
              </p>
            </div>
          </div>

          {/* Tabs: Sistema de Filtragem / Reciclagem */}
          <div className="space-y-8">
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => setEnvTab('filtragem')}
                className={`px-6 py-3 rounded-full font-bold text-xs md:text-sm tracking-wider uppercase transition-all ${
                  envTab === 'filtragem' 
                    ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20' 
                    : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                Sistema de Filtragem
              </button>
              <button
                onClick={() => setEnvTab('reciclagem')}
                className={`px-6 py-3 rounded-full font-bold text-xs md:text-sm tracking-wider uppercase transition-all ${
                  envTab === 'reciclagem' 
                    ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20' 
                    : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                Prática de Reciclagem
              </button>
              <button
                onClick={() => setEnvTab('escoria')}
                className={`px-6 py-3 rounded-full font-bold text-xs md:text-sm tracking-wider uppercase transition-all ${
                  envTab === 'escoria' 
                    ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20' 
                    : 'bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                Reciclagem da Escória
              </button>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 md:p-10 transition-all">
              {envTab === 'filtragem' && (
                <div className="space-y-6">
                  <h4 className="text-2xl font-bold text-emerald-400 text-center">Benefícios do sistema de filtragem:</h4>
                  <p className="text-slate-300 text-center max-w-3xl mx-auto text-sm md:text-base">
                    Os filtros de manga promovem redução significativa de emissões de material particulado, minimizando impactos ambientais e garantindo conformidade com regulamentações ambientais.
                  </p>
                  <ul className="max-w-2xl mx-auto space-y-3 text-sm text-slate-300 list-disc list-inside">
                    <li><strong className="text-white">Melhoria na qualidade do ar</strong> nas áreas próximas às unidades, contribuindo para a saúde da comunidade e dos colaboradores.</li>
                    <li><strong className="text-white">Aumento da eficiência operacional</strong>, reduzindo perdas de material e otimizando o uso de insumos.</li>
                  </ul>
                  
                  {/* Carrossel/Grid de Fotos da Operação */}
                  <div className="grid md:grid-cols-3 gap-4 pt-4">
                    <div className="relative h-48 rounded-xl overflow-hidden border border-slate-800">
                      <Image src="/operacao1.jpg" alt="Operação Granha Ligas" fill className="object-cover" />
                    </div>
                    <div className="relative h-48 rounded-xl overflow-hidden border border-slate-800">
                      <Image src="/operacao2.jpg" alt="Usina e Infraestrutura" fill className="object-cover" />
                    </div>
                    <div className="relative h-48 rounded-xl overflow-hidden border border-slate-800">
                      <Image src="/operacao3.jpg" alt="Subestação Elétrica" fill className="object-cover" />
                    </div>
                  </div>
                </div>
              )}

              {envTab === 'reciclagem' && (
                <div className="space-y-6 max-w-3xl mx-auto text-center">
                  <h4 className="text-2xl font-bold text-emerald-400">Reaproveitamento de Resíduos</h4>
                  <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                    Na Granha Ligas, acreditamos que a sustentabilidade está diretamente ligada ao aproveitamento eficiente dos recursos e à redução de desperdícios. Um dos principais resíduos gerados no processo produtivos das ferro ligas é a escória, um subproduto resultante da separação do metal fundido durante a fusão dos minerais nos fornos.
                  </p>
                  <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                    Ao invés de descartar esse material, adotamos práticas de reciclagem, transformando a escória em um insumo valioso para diversas aplicações industriais e infraestrutura.
                  </p>
                </div>
              )}

              {envTab === 'escoria' && (
                <div className="space-y-6 max-w-3xl mx-auto">
                  <h4 className="text-2xl font-bold text-emerald-400 text-center">Como reaproveitamos?</h4>
                  <div className="space-y-3 text-sm text-slate-300">
                    <p><strong className="text-white">Pavimentação de rodovias:</strong> A escória possui características físicas e químicas que a tornam uma alternativa sustentável ao uso de brita na pavimentação, contribuindo para a durabilidade e resistência do asfalto.</p>
                    <p><strong className="text-white">Doação para prefeituras:</strong> Muitas administrações municipais utilizam a escória para manutenção de estradas vicinais e projetos de infraestrutura, reduzindo custos e promovendo benefícios diretos à comunidade.</p>
                  </div>

                  <h4 className="text-xl font-bold text-emerald-400 text-center pt-4">Benefícios da reciclagem da escória</h4>
                  <ul className="space-y-2 text-sm text-slate-300 list-disc list-inside">
                    <li><strong className="text-white">Redução do impacto ambiental:</strong> Diminui a necessidade de descarte em aterros industriais e minimiza a extração de recursos naturais.</li>
                    <li><strong className="text-white">Menos geração de resíduos:</strong> Fortalece nossa gestão ambiental e compromisso com a sustentabilidade.</li>
                    <li><strong className="text-white">Benefício econômico e social:</strong> Garante insumos de qualidade para infraestrutura pública e privada, colaborando com o desenvolvimento regional.</li>
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Banner Energia Limpa */}
          <div className="relative rounded-3xl overflow-hidden border border-amber-500/30 bg-gradient-to-r from-amber-900/40 via-amber-700/20 to-amber-900/40 p-8 md:p-14 text-center">
            <h3 className="text-3xl md:text-5xl font-black text-amber-300 drop-shadow-md">
              Geração de Energia Limpa!
            </h3>
            <p className="text-slate-200 mt-4 max-w-2xl mx-auto text-sm md:text-base">
              A Granha Ligas tem um compromisso sólido com a sustentabilidade e a redução dos impactos ambientais. Toda a energia utilizada em nossas operações vem de fontes renováveis, principalmente fotovoltaica e hidrelétrica.
            </p>
          </div>

          {/* Seção Energia 100% Limpa & Transição Energética */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-3xl space-y-4">
              <h4 className="text-xl md:text-2xl font-bold text-amber-400">Por que utilizar energia renovável?</h4>
              <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                A indústria de ferro ligas é intensiva em consumo energético, e a escolha da fonte de energia tem um impacto direto na pegada ambiental da empresa. O uso de energia 100% limpa permite:
              </p>
              <ul className="space-y-2 text-xs md:text-sm text-slate-300 list-disc list-inside">
                <li><strong className="text-white">Reduzir a emissão de gases de efeito estufa (GEE)</strong>, minimizando o impacto das operações sobre o aquecimento global.</li>
                <li><strong className="text-white">Preservar recursos naturais</strong>, substituindo fontes fósseis por alternativas sustentáveis (hidrelétrica, solar e eólica).</li>
                <li><strong className="text-white">Atender às demandas do mercado global</strong>, que valoriza fornecedores comprometidos com práticas ambientais responsáveis.</li>
              </ul>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-3xl space-y-4 flex flex-col justify-between">
              <div>
                <h4 className="text-xl md:text-2xl font-bold text-amber-400 mb-3">Transição Energética e o Futuro Sustentável</h4>
                <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
                  A transição energética é essencial para a construção de um futuro mais sustentável, substituindo gradativamente combustíveis fósseis por energias renováveis. A Granha Ligas se antecipa a essa mudança, garantindo que suas operações estejam alinhadas com as melhores práticas globais.
                </p>
              </div>
              <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl text-center">
                <span className="text-amber-300 font-bold text-sm">Energia 100% Limpa & Renovável</span>
              </div>
            </div>
          </div>

          {/* Seção Mineração Sustentável */}
          <div className="space-y-8 pt-8 border-t border-slate-900">
            <div className="relative rounded-3xl overflow-hidden h-64 md:h-80 border border-slate-800">
              <Image src="/mineracao-sustentavel.jpg" alt="Mineração Sustentável" fill className="object-cover" />
              <div className="absolute inset-0 bg-slate-950/70 flex flex-col items-center justify-center text-center p-6">
                <h3 className="text-3xl md:text-4xl font-black text-white">Minerações Sustentáveis!</h3>
                <p className="text-emerald-400 font-bold text-base md:text-lg mt-2">Extração Responsável e Compromisso Ambiental</p>
              </div>
            </div>

            <p className="text-center text-slate-300 max-w-4xl mx-auto text-sm md:text-base leading-relaxed">
              A mineração é uma atividade essencial para o setor de ferro ligas, e a Granha Ligas adota práticas sustentáveis para garantir que a extração de matéria-prima ocorra de maneira responsável e alinhada às regulamentações ambientais. Nosso compromisso é reduzir ao máximo os impactos ambientais, promovendo o uso eficiente dos recursos naturais e a recuperação das áreas mineradas.
            </p>

            {/* Sub-tabs Mineração */}
            <div className="space-y-6">
              <h4 className="text-center text-xl font-bold text-white">Como garantimos uma mineração sustentável?</h4>
              
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => setMiningTab('licenciamento')}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                    miningTab === 'licenciamento' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  Licenciamento e Conformidade Ambientais
                </button>
                <button
                  onClick={() => setMiningTab('recursos')}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                    miningTab === 'recursos' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  Uso eficiente dos recursos naturais
                </button>
                <button
                  onClick={() => setMiningTab('futuro')}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                    miningTab === 'futuro' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-900 text-slate-400 hover:text-white'
                  }`}
                >
                  Mineração Responsável para um Futuro Sustentável
                </button>
              </div>

            {miningTab === 'futuro' && (
                  <div className="space-y-4 text-sm text-slate-300 text-center">
                    <h5 className="font-bold text-white text-base">Mineração Responsável para um Futuro Sustentável</h5>
                    <p className="max-w-2xl mx-auto leading-relaxed">
                      Compromisso continuo com a extração ética, a conservação dos ecossistemas locais e o suporte ao desenvolvimento social e econômico das regiões onde atuamos.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

      
      </section>

      {/* Seção Trabalhe Conosco (Posicionada antes do Footer) */}
      <section id="trabalhe" className="scroll-mt-24 py-24 px-6 max-w-7xl mx-auto border-t border-slate-900">
        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 md:p-12 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Trabalhe Conosco</h2>
          <p className="text-slate-300 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Faça parte da nossa equipe. Envie seu currículo para nosso setor de Recursos Humanos e venha construir o futuro da indústria conosco.
          </p>
          <div>
            <a
              href="mailto:rh@granhaligas.com.br"
              className="inline-block px-8 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg transition-all text-sm"
            >
              Enviar Currículo por E-mail
            </a>
          </div>
        </div>
      </section>

      {/* Footer / Contato */}
      <footer id="contato" className="scroll-mt-24 py-16 px-6 max-w-7xl mx-auto border-t border-slate-900 text-center space-y-6">
        <h3 className="text-2xl font-bold">Pronto para otimizar sua produção?</h3>
        <p className="text-slate-400 max-w-md mx-auto text-sm">
          Entre em contato direto com a equipe comercial da Granha Ligas para orçamentos e especificações técnicas.
        </p>
        <div>
          <a
            href="https://wa.me/553299846173"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg transition-all"
          >
            Enviar Mensagem no WhatsApp
          </a>
        </div>
        <p className="text-xs text-slate-600 pt-8">
          © {new Date().getFullYear()} Granha Ligas. Todos os direitos reservados.
        </p>
      </footer>
    </main>
  );
}