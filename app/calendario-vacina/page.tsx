'use client';

import React, { useState } from 'react';

type FaixaEtaria = 'crianca' | 'adolescente' | 'adulto' | 'idoso' | 'gestante';

interface Vacina {
  nome: string;
  doses: string;
  idade: string;
  descricao: string;
}

const dadosVacinas: Record<FaixaEtaria, Vacina[]> = {
  crianca: [
    { nome: 'BCG', doses: '1 dose', idade: 'Ao nascer', descricao: 'Protege contra formas graves de tuberculose.' },
    { nome: 'Hepatite B', doses: '3 doses', idade: 'Ao nascer, 1 e 6 meses', descricao: 'Protege contra hepatite B.' },
    { nome: 'Pentavalente', doses: '3 doses', idade: '2, 4 e 6 meses', descricao: 'Protege contra difteria, tétano, coqueluche, hepatite B e Haemophilus influenzae b.' },
    { nome: 'VIP (Poliomielite)', doses: '3 doses', idade: '2, 4 e 6 meses', descricao: 'Protege contra poliomielite.' },
    { nome: 'Pneumocócica 10', doses: '2 doses + reforço', idade: '2 e 4 meses, reforço aos 12 meses', descricao: 'Protege contra pneumonia, meningite e otite.' },
    { nome: 'Rotavírus', doses: '2 doses', idade: '2 e 4 meses', descricao: 'Protege contra diarreia por rotavírus.' },
    { nome: 'Meningocócica C', doses: '1 dose + reforço', idade: '3 e 5 meses', descricao: 'Protege contra meningite C.' },
    { nome: 'Febre Amarela', doses: '1 dose', idade: '9 meses', descricao: 'Protege contra febre amarela.' },
    { nome: 'Tríplice Viral', doses: '1 dose + reforço', idade: '12 e 15 meses', descricao: 'Protege contra sarampo, caxumba e rubéola.' },
    { nome: 'Hepatite A', doses: '1 dose', idade: '15 meses', descricao: 'Protege contra hepatite A.' },
    { nome: 'DTP', doses: '2 doses + reforço', idade: '15 meses, 4 e 6 anos', descricao: 'Protege contra difteria, tétano e coqueluche.' },
    { nome: 'VOP (Poliomielite)', doses: '1 dose', idade: '4 anos', descricao: 'Reforço contra poliomielite.' },
  ],
  adolescente: [
    { nome: 'HPV', doses: '2 doses', idade: '9 a 14 anos', descricao: 'Protege contra HPV e câncer de colo de útero.' },
    { nome: 'dTpa', doses: '1 dose', idade: '11 anos', descricao: 'Reforço contra difteria, tétano e coqueluche.' },
    { nome: 'Meningocócica ACWY', doses: '1 dose', idade: '11 a 19 anos', descricao: 'Protege contra meningite dos tipos A, C, W e Y.' },
    { nome: 'Hepatite B', doses: '3 doses', idade: 'Até 19 anos (se não vacinado)', descricao: 'Protege contra hepatite B.' },
  ],
  adulto: [
    { nome: 'dT', doses: '1 dose + reforço a cada 10 anos', idade: '20 a 59 anos', descricao: 'Protege contra difteria e tétano.' },
    { nome: 'Hepatite B', doses: '3 doses', idade: 'Até 59 anos', descricao: 'Protege contra hepatite B.' },
    { nome: 'HPV', doses: '3 doses', idade: 'Até 45 anos', descricao: 'Protege contra HPV e câncer de colo de útero.' },
    { nome: 'Febre Amarela', doses: '1 dose', idade: 'A partir de 1 ano', descricao: 'Protege contra febre amarela.' },
  ],
  idoso: [
    { nome: 'Influenza', doses: '1 dose anual', idade: 'A partir de 60 anos', descricao: 'Protege contra gripe.' },
    { nome: 'Pneumocócica 23', doses: '1 dose', idade: 'A partir de 60 anos', descricao: 'Protege contra pneumonia e meningite.' },
    { nome: 'dTpa', doses: '1 dose', idade: 'A partir de 11 anos', descricao: 'Reforço contra difteria, tétano e coqueluche.' },
    { nome: 'Herpes Zóster', doses: '2 doses', idade: 'A partir de 60 anos', descricao: 'Protege contra herpes zóster (cobreiro).' },
  ],
  gestante: [
    { nome: 'dTpa', doses: '1 dose', idade: 'A partir de 27 semanas', descricao: 'Protege o bebê contra coqueluche.' },
    { nome: 'Influenza', doses: '1 dose anual', idade: 'Qualquer período da gestação', descricao: 'Protege contra gripe.' },
    { nome: 'Hepatite B', doses: '3 doses', idade: 'Se não vacinada', descricao: 'Protege contra hepatite B.' },
    { nome: 'Febre Amarela', doses: '1 dose', idade: 'Somente se necessário', descricao: 'Contraindicada em áreas não endêmicas.' },
  ],
};

const abas: { id: FaixaEtaria; label: string; emoji: string }[] = [
  { id: 'crianca', label: 'Criança', emoji: '👶' },
  { id: 'adolescente', label: 'Adolescente', emoji: '🧑' },
  { id: 'adulto', label: 'Adulto', emoji: '🧔' },
  { id: 'idoso', label: 'Idoso', emoji: '👴' },
  { id: 'gestante', label: 'Gestante', emoji: '🤰' },
];

export default function CalendarioVacina() {
  const [faixa, setFaixa] = useState<FaixaEtaria>('crianca');

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-900 font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="text-center space-y-4 mb-12">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900">
            Calendário de Vacinação
          </h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Consulte as vacinas recomendadas por faixa etária e proteja a sua saúde e a da sua família.
          </p>
        </header>

        <nav className="flex flex-wrap justify-center gap-3 mb-10">
          {abas.map((aba) => (
            <button
              key={aba.id}
              onClick={() => setFaixa(aba.id)}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-sm transition-all ${
                faixa === aba.id
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span>{aba.emoji}</span>
              <span>{aba.label}</span>
            </button>
          ))}
        </nav>

        <section className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-100 bg-slate-50/60">
            <h2 className="text-xl font-bold text-slate-900">
              {abas.find((a) => a.id === faixa)?.label}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {dadosVacinas[faixa].length} vacina(s) listada(s)
            </p>
          </div>

          <div className="divide-y divide-slate-100">
            {dadosVacinas[faixa].map((item, index) => (
              <div
                key={index}
                className="px-6 py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-slate-50/80 transition-colors"
              >
                <div className="md:col-span-4">
                  <h3 className="font-semibold text-slate-900">{item.nome}</h3>
                  <p className="text-sm text-slate-500 mt-0.5">{item.idade}</p>
                </div>
                <div className="md:col-span-2">
                  <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-100">
                    {item.doses}
                  </span>
                </div>
                <div className="md:col-span-6">
                  <p className="text-sm text-slate-600 leading-relaxed">{item.descricao}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="text-center mt-12 text-sm text-slate-500">
          <p>Consulte sempre a unidade de saúde mais próxima para informações atualizadas.</p>
        </footer>
      </div>
    </main>
  );
}
