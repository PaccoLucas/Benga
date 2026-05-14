import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, ChevronRight } from 'lucide-react';
import imgAvatar from "@assets/Screenshot_20260514_113930_Instagram_1778770239053.jpg";

type MessageRole = 'bot' | 'user';

interface Message {
  id: number;
  role: MessageRole;
  text: string;
}

type Step =
  | 'greeting'
  | 'ask_name'
  | 'ask_car'
  | 'ask_service'
  | 'ask_detail'
  | 'ask_urgency'
  | 'confirm'
  | 'done';

interface ChatData {
  name: string;
  car: string;
  service: string;
  detail: string;
  urgency: string;
}

const SERVICES = [
  'Remap / ECU',
  'Difusor Golf GTI',
  'Catback / Escapamento',
  'Stage 3 com Turbo',
  'Preparação Completa',
  'Diagnóstico',
  'Outro',
];

const URGENCY_OPTIONS = ['O quanto antes', 'Essa semana', 'Esse mês', 'Sem pressa'];

let msgId = 0;
function newMsg(role: MessageRole, text: string): Message {
  return { id: ++msgId, role, text };
}

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [step, setStep] = useState<Step>('greeting');
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [data, setData] = useState<ChatData>({ name: '', car: '', service: '', detail: '', urgency: '' });
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      if (!isOpen) setShowTooltip(true);
    }, 5000);
    return () => clearTimeout(t);
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  function botSay(text: string, delay = 800) {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, newMsg('bot', text)]);
    }, delay);
  }

  function handleOpen() {
    setIsOpen(true);
    setShowTooltip(false);
    if (messages.length === 0) {
      setMessages([newMsg('bot', 'Salve! Sou o assistente da Loja Benga TV. Vou te ajudar a montar seu orçamento aqui mesmo.')]);
      setTimeout(() => botSay('Qual é o seu nome?', 1200), 800);
      setStep('ask_name');
    }
  }

  function handleClose() {
    setIsOpen(false);
  }

  function userSay(text: string) {
    setMessages(prev => [...prev, newMsg('user', text)]);
  }

  function advance(userText: string, newData: Partial<ChatData>) {
    const updated = { ...data, ...newData };
    setData(updated);
    userSay(userText);

    if (step === 'ask_name') {
      botSay(`Prazer, ${updated.name}! Qual é o carro que você quer preparar?`, 900);
      setStep('ask_car');
    } else if (step === 'ask_car') {
      botSay('Qual serviço você tem interesse?', 900);
      setStep('ask_service');
    } else if (step === 'ask_service') {
      botSay('Tem algum detalhe a mais que queira contar? (ex: ano do carro, modificações atuais, objetivo)', 900);
      setStep('ask_detail');
    } else if (step === 'ask_detail') {
      botSay('Qual a urgência?', 900);
      setStep('ask_urgency');
    } else if (step === 'ask_urgency') {
      const resumo = `Perfeito, ${updated.name}! Aqui está o resumo:\n\n🚗 Carro: ${updated.car}\n🔧 Serviço: ${updated.service}\n📝 Detalhe: ${updated.detail || 'Nenhum'}\n⏰ Urgência: ${updated.urgency}`;
      botSay(resumo, 900);
      setTimeout(() => botSay('Clica em "Enviar pro WhatsApp" e a nossa equipe já entra em contato!', 1600), 1000);
      setStep('confirm');
    }
  }

  function handleTextSubmit(e?: React.FormEvent) {
    e?.preventDefault();
    const val = inputValue.trim();
    if (!val) return;
    setInputValue('');
    if (step === 'ask_name') advance(val, { name: val });
    else if (step === 'ask_car') advance(val, { car: val });
    else if (step === 'ask_detail') advance(val, { detail: val });
    else {
      userSay(val);
    }
  }

  function handleServiceSelect(service: string) {
    advance(service, { service });
  }

  function handleUrgencySelect(opt: string) {
    advance(opt, { urgency: opt });
  }

  function handleSendWhatsApp() {
    const msg =
      `Olá! Vim pelo site da Loja Benga TV.\n\n` +
      `Nome: ${data.name}\n` +
      `Carro: ${data.car}\n` +
      `Serviço: ${data.service}\n` +
      `Detalhes: ${data.detail || 'Nenhum'}\n` +
      `Urgência: ${data.urgency}`;
    window.open(`https://wa.me/5519999823239?text=${encodeURIComponent(msg)}`, '_blank');
    setStep('done');
    botSay('Mensagem enviada! A equipe vai te responder em breve. Até logo!', 600);
  }

  const showTextInput = step === 'ask_name' || step === 'ask_car' || step === 'ask_detail';
  const showServices = step === 'ask_service';
  const showUrgency = step === 'ask_urgency';
  const showConfirm = step === 'confirm';

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {showTooltip && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="mb-4 bg-zinc-900 border border-zinc-700 text-white px-4 py-3 rounded-2xl shadow-2xl text-sm relative max-w-[220px]"
          >
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute -top-2 -right-2 bg-zinc-700 hover:bg-zinc-600 rounded-full p-1"
            >
              <X className="w-3 h-3" />
            </button>
            <span className="font-bold text-orange-500">Benga TV</span> — Faça seu orçamento agora!
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.93 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.93 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="mb-4 w-[340px] bg-zinc-950 border border-zinc-800 rounded-2xl shadow-[0_8px_40px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden"
            style={{ maxHeight: '520px' }}
          >
            {/* Header */}
            <div className="bg-zinc-900 border-b border-zinc-800 px-4 py-3 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src={imgAvatar}
                    alt="Benga TV"
                    className="w-10 h-10 rounded-full object-cover object-top border-2 border-orange-500"
                  />
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-zinc-900 rounded-full" />
                </div>
                <div>
                  <p className="font-bold text-white text-sm leading-none">Loja Benga TV</p>
                  <p className="text-green-400 text-xs mt-0.5">Online agora</p>
                </div>
              </div>
              <button
                data-testid="button-close-chat"
                onClick={handleClose}
                className="text-zinc-500 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3 min-h-0">
              {messages.map(msg => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'bg-orange-500 text-white rounded-br-sm'
                        : 'bg-zinc-800 text-zinc-100 rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-zinc-800 px-4 py-3 rounded-2xl rounded-bl-sm flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick options */}
            <AnimatePresence>
              {!isTyping && showServices && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="px-4 pb-2 flex flex-col gap-1.5 shrink-0"
                >
                  {SERVICES.map(s => (
                    <button
                      key={s}
                      data-testid={`button-service-${s}`}
                      onClick={() => handleServiceSelect(s)}
                      className="w-full text-left bg-zinc-800 hover:bg-orange-500/20 hover:border-orange-500 border border-zinc-700 px-3 py-2 rounded-xl text-sm text-zinc-200 font-medium flex items-center justify-between transition-colors"
                    >
                      {s}
                      <ChevronRight className="w-4 h-4 shrink-0 text-orange-500" />
                    </button>
                  ))}
                </motion.div>
              )}
              {!isTyping && showUrgency && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="px-4 pb-2 grid grid-cols-2 gap-1.5 shrink-0"
                >
                  {URGENCY_OPTIONS.map(opt => (
                    <button
                      key={opt}
                      data-testid={`button-urgency-${opt}`}
                      onClick={() => handleUrgencySelect(opt)}
                      className="text-center bg-zinc-800 hover:bg-orange-500/20 hover:border-orange-500 border border-zinc-700 px-3 py-2 rounded-xl text-sm text-zinc-200 font-medium transition-colors"
                    >
                      {opt}
                    </button>
                  ))}
                </motion.div>
              )}
              {!isTyping && showConfirm && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="px-4 pb-4 shrink-0"
                >
                  <button
                    data-testid="button-send-whatsapp"
                    onClick={handleSendWhatsApp}
                    className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors text-sm uppercase tracking-wider"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.099.546 4.07 1.5 5.786L0 24l6.384-1.673A11.952 11.952 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.01-1.374l-.36-.214-3.733.979 1-3.645-.235-.373A9.818 9.818 0 1 1 12 21.818z"/>
                    </svg>
                    Enviar pro WhatsApp
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Text input */}
            {showTextInput && !isTyping && (
              <form onSubmit={handleTextSubmit} className="border-t border-zinc-800 px-3 py-3 flex gap-2 shrink-0">
                <input
                  data-testid="input-chat"
                  type="text"
                  value={inputValue}
                  onChange={e => setInputValue(e.target.value)}
                  placeholder={
                    step === 'ask_name' ? 'Seu nome...' :
                    step === 'ask_car' ? 'Ex: VW UP TSI 2022...' :
                    'Digite aqui...'
                  }
                  className="flex-1 bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-500 outline-none focus:border-orange-500 transition-colors"
                  autoFocus
                />
                <button
                  data-testid="button-send-message"
                  type="submit"
                  disabled={!inputValue.trim()}
                  className="bg-orange-500 hover:bg-orange-600 disabled:opacity-40 text-white w-10 h-10 rounded-xl flex items-center justify-center transition-colors shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <motion.button
        data-testid="button-open-chat"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={isOpen ? handleClose : handleOpen}
        className="w-14 h-14 rounded-full flex items-center justify-center text-white shadow-[0_0_24px_rgba(249,115,22,0.5)] transition-colors relative"
        style={{ background: isOpen ? '#71717a' : '#f97316' }}
      >
        <AnimatePresence mode="wait">
          {isOpen
            ? <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}><X className="w-6 h-6" /></motion.span>
            : <motion.span key="msg" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}><MessageCircle className="w-6 h-6" /></motion.span>
          }
        </AnimatePresence>
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 border-2 border-zinc-950 rounded-full animate-pulse" />
        )}
      </motion.button>
    </div>
  );
}
