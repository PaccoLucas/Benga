import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar } from '@/components/ui/calendar';
import { CalendarDays, Clock, Car, Wrench, CheckCircle2, ArrowRight } from 'lucide-react';
import { ptBR } from 'date-fns/locale';

const HORARIOS = ['08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

const SERVICOS = [
  'Remap / ECU',
  'Difusor Golf GTI',
  'Catback / Escapamento',
  'Stage 3 com Turbo',
  'Preparação Completa',
  'Diagnóstico',
  'Outro',
];

type Etapa = 'data' | 'horario' | 'info' | 'confirmado';

function formatarData(d: Date) {
  return d.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });
}

function isDisabled(date: Date) {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const diaSemana = date.getDay();
  return date < hoje || diaSemana === 0;
}

export function Agendamento() {
  const [etapa, setEtapa] = useState<Etapa>('data');
  const [dataSelecionada, setDataSelecionada] = useState<Date | undefined>();
  const [horario, setHorario] = useState('');
  const [form, setForm] = useState({ nome: '', telefone: '', carro: '', servico: '' });

  function handleDiaSelect(day: Date | undefined) {
    if (!day || isDisabled(day)) return;
    setDataSelecionada(day);
    setTimeout(() => setEtapa('horario'), 300);
  }

  function handleHorario(h: string) {
    setHorario(h);
    setEtapa('info');
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function isFormValido() {
    return form.nome.trim() && form.telefone.trim() && form.carro.trim() && form.servico;
  }

  function handleConfirmar(e: React.FormEvent) {
    e.preventDefault();
    if (!isFormValido() || !dataSelecionada) return;
    const msg =
      `Olá! Quero agendar um horário na Loja Benga TV.\n\n` +
      `📅 Data: ${formatarData(dataSelecionada)}\n` +
      `🕐 Horário: ${horario}\n` +
      `👤 Nome: ${form.nome}\n` +
      `📱 Telefone: ${form.telefone}\n` +
      `🚗 Carro: ${form.carro}\n` +
      `🔧 Serviço: ${form.servico}`;
    window.open(`https://wa.me/5519999823239?text=${encodeURIComponent(msg)}`, '_blank');
    setEtapa('confirmado');
  }

  function reiniciar() {
    setEtapa('data');
    setDataSelecionada(undefined);
    setHorario('');
    setForm({ nome: '', telefone: '', carro: '', servico: '' });
  }

  const progresso = { data: 25, horario: 50, info: 75, confirmado: 100 }[etapa];

  return (
    <section id="agendamento" className="py-32 bg-zinc-950 border-t border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(249,115,22,0.08),_transparent_60%)]" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-black text-4xl md:text-6xl uppercase tracking-tighter mb-4">
            Agendar <span className="text-primary">Horário</span>
          </h2>
          <p className="text-zinc-400 text-xl max-w-xl mx-auto">
            Escolha a data, o horário e nos diga o que você precisa. Confirmamos pelo WhatsApp em instantes.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {/* Barra de progresso */}
          <div className="mb-10">
            <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-zinc-500 mb-3">
              <span className={etapa === 'data' || progresso >= 25 ? 'text-primary' : ''}>Data</span>
              <span className={progresso >= 50 ? 'text-primary' : ''}>Horário</span>
              <span className={progresso >= 75 ? 'text-primary' : ''}>Dados</span>
              <span className={progresso >= 100 ? 'text-primary' : ''}>Confirmado</span>
            </div>
            <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-primary rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: `${progresso}%` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </div>
          </div>

          <AnimatePresence mode="wait">

            {/* ETAPA 1 — Escolher data */}
            {etapa === 'data' && (
              <motion.div
                key="data"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 flex flex-col items-center gap-6"
              >
                <div className="flex items-center gap-3 self-start">
                  <CalendarDays className="w-6 h-6 text-primary" />
                  <h3 className="font-display font-bold text-xl uppercase tracking-wide">Escolha a data</h3>
                </div>
                <p className="text-zinc-500 text-sm self-start -mt-3">Segunda a sábado. Selecione um dia disponível.</p>
                <Calendar
                  mode="single"
                  selected={dataSelecionada}
                  onSelect={handleDiaSelect}
                  disabled={isDisabled}
                  locale={ptBR}
                  className="rounded-xl border border-zinc-800 bg-zinc-950 p-2 [--cell-size:2.5rem] text-white
                    [&_.rdp-day_button:hover]:bg-primary/20
                    [&_[data-selected-single=true]]:bg-primary
                    [&_[data-selected-single=true]]:text-white"
                  data-testid="calendar-agendamento"
                />
              </motion.div>
            )}

            {/* ETAPA 2 — Escolher horário */}
            {etapa === 'horario' && dataSelecionada && (
              <motion.div
                key="horario"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8"
              >
                <div className="flex items-center gap-3 mb-2">
                  <Clock className="w-6 h-6 text-primary" />
                  <h3 className="font-display font-bold text-xl uppercase tracking-wide">Escolha o horário</h3>
                </div>
                <p className="text-zinc-500 text-sm mb-8 capitalize">
                  {formatarData(dataSelecionada)}
                </p>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {HORARIOS.map(h => (
                    <button
                      key={h}
                      data-testid={`button-horario-${h}`}
                      onClick={() => handleHorario(h)}
                      className="bg-zinc-800 hover:bg-primary hover:text-white border border-zinc-700 hover:border-primary text-zinc-200 font-bold py-3 rounded-xl text-sm transition-all"
                    >
                      {h}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setEtapa('data')}
                  className="mt-6 text-zinc-500 hover:text-white text-sm transition-colors"
                >
                  ← Voltar
                </button>
              </motion.div>
            )}

            {/* ETAPA 3 — Dados pessoais */}
            {etapa === 'info' && (
              <motion.div
                key="info"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8"
              >
                <div className="flex items-center gap-3 mb-1">
                  <Car className="w-6 h-6 text-primary" />
                  <h3 className="font-display font-bold text-xl uppercase tracking-wide">Seus dados</h3>
                </div>
                <p className="text-zinc-500 text-sm mb-8">
                  {dataSelecionada && <span className="capitalize">{formatarData(dataSelecionada)}</span>}
                  {' '}&bull; {horario}
                </p>

                <form onSubmit={handleConfirmar} className="flex flex-col gap-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Nome completo</label>
                      <input
                        data-testid="input-nome"
                        name="nome"
                        value={form.nome}
                        onChange={handleChange}
                        placeholder="Seu nome"
                        required
                        className="bg-zinc-800 border border-zinc-700 focus:border-primary rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">WhatsApp / Telefone</label>
                      <input
                        data-testid="input-telefone"
                        name="telefone"
                        value={form.telefone}
                        onChange={handleChange}
                        placeholder="(19) 99999-0000"
                        required
                        className="bg-zinc-800 border border-zinc-700 focus:border-primary rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Carro</label>
                    <input
                      data-testid="input-carro"
                      name="carro"
                      value={form.carro}
                      onChange={handleChange}
                      placeholder="Ex: VW UP TSI 2022"
                      required
                      className="bg-zinc-800 border border-zinc-700 focus:border-primary rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-widest text-zinc-400">Serviço desejado</label>
                    <div className="relative">
                      <select
                        data-testid="select-servico"
                        name="servico"
                        value={form.servico}
                        onChange={handleChange}
                        required
                        className="w-full appearance-none bg-zinc-800 border border-zinc-700 focus:border-primary rounded-xl px-4 py-3 text-sm text-white outline-none transition-colors pr-10"
                      >
                        <option value="" disabled>Selecione o serviço...</option>
                        {SERVICOS.map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                      <Wrench className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-2">
                    <button
                      type="button"
                      onClick={() => setEtapa('horario')}
                      className="text-zinc-500 hover:text-white text-sm transition-colors"
                    >
                      ← Voltar
                    </button>
                    <button
                      data-testid="button-confirmar-agendamento"
                      type="submit"
                      disabled={!isFormValido()}
                      className="bg-green-500 hover:bg-green-600 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold uppercase tracking-widest px-8 py-3 rounded-xl flex items-center gap-2 transition-colors text-sm"
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.099.546 4.07 1.5 5.786L0 24l6.384-1.673A11.952 11.952 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.01-1.374l-.36-.214-3.733.979 1-3.645-.235-.373A9.818 9.818 0 1 1 12 21.818z"/>
                      </svg>
                      Confirmar pelo WhatsApp
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* ETAPA 4 — Confirmado */}
            {etapa === 'confirmado' && (
              <motion.div
                key="confirmado"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-zinc-900 border border-green-500/30 rounded-2xl p-12 flex flex-col items-center text-center gap-6"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, delay: 0.1 }}
                >
                  <CheckCircle2 className="w-20 h-20 text-green-500" />
                </motion.div>
                <div>
                  <h3 className="font-display font-black text-3xl uppercase mb-2">Agendamento enviado!</h3>
                  <p className="text-zinc-400 text-lg">
                    Nossa equipe vai confirmar seu horário pelo WhatsApp em breve.
                  </p>
                </div>
                <div className="bg-zinc-800 rounded-xl px-6 py-4 text-sm text-zinc-300 space-y-1">
                  {dataSelecionada && <p><span className="text-primary font-bold">Data:</span> {formatarData(dataSelecionada)}</p>}
                  <p><span className="text-primary font-bold">Horário:</span> {horario}</p>
                  <p><span className="text-primary font-bold">Carro:</span> {form.carro}</p>
                  <p><span className="text-primary font-bold">Serviço:</span> {form.servico}</p>
                </div>
                <button
                  data-testid="button-novo-agendamento"
                  onClick={reiniciar}
                  className="text-zinc-500 hover:text-white text-sm transition-colors underline underline-offset-4"
                >
                  Fazer outro agendamento
                </button>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
