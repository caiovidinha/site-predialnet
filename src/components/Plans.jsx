import React, { useState, useRef, useEffect } from 'react';
import { events } from '../utils/analytics';
import OfertaModal, { OfertaDetalhes } from './OfertaModal';
import { OFERTAS, AVISO_LEGAL, skeeloItens } from '../data/ofertas';

// Paleta
// v1:   #8a0005
// g1:   #fafafa
// g2:   #e6e6e6
// g3:   #dcdcdc
// vrd1: #00a650

const planDataBase = [
  {
    id: '700mega',
    tagline: 'Navegue sem limites',
    title: '700 Mega',
    price: '99,90',
    wifi: 'Wi-Fi Gigabit',
    wifiDesc: 'Conexão rápida e estável',
    // seal: { text: 'MENOR CUSTO', bg: '#dcdcdc', color: '#8a0005' },
    gamerPonto: false,
    regulamento: OFERTAS['700mega'].oferta.regulamento,
  },
  {
    id: '800mega',
    tagline: 'Pra conectar todo mundo',
    title: '800 Mega',
    price: '124,90',
    wifi: 'Wi-Fi 6',
    wifiDesc: 'Mais alcance e estabilidade',
    seal: { text: 'MELHOR OFERTA', bg: '#de2846', color: '#ffffff' },
    gamerPonto: false,
    regulamento: OFERTAS['800mega'].oferta.regulamento,
  },
  {
    id: '1giga',
    tagline: 'Muita internet pra casa toda',
    title: '1 Giga',
    price: '139,90',
    wifi: 'Wi-Fi 6',
    wifiDesc: 'Mais alcance e estabilidade',
    // seal: { text: 'MELHOR OFERTA', bg: '#8a0005', color: '#ffffff' },
    gamerPonto: false,
    regulamento: OFERTAS['1giga'].oferta.regulamento,
  },
  {
    id: 'gamer1giga',
    imageCard: '/img/cardPlanos.webp',
    title: 'Gamer Pro 1 Giga',
  },
];

const Plans = ({ imageCard = '/img/cardPlanos.webp', afterHeroBar = false }) => {
  const planData = React.useMemo(() => {
    const data = [...planDataBase];
    data[data.length - 1] = { ...data[data.length - 1], imageCard };
    return data;
  }, [imageCard]);
  const scrollRef = useRef(null);
  const [activeDot, setActiveDot] = useState(0);
  const visiblePlans = planData.filter(p => !p.imageCard);
  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.offsetWidth * 0.85 + 12;
    setActiveDot(Math.min(Math.round(el.scrollLeft / cardWidth), visiblePlans.length - 1));
  };

  const [openDetails, setOpenDetails] = useState(null);
  const cardRefs = useRef({});
  useEffect(() => {
    if (!openDetails) return;
    const el = cardRefs.current[openDetails];
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (!entry.isIntersecting) setOpenDetails(null); },
      { threshold: 0, rootMargin: '600px 0px 0px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [openDetails]);


  const [escolha, setEscolha] = useState(null);
  const fecharEscolha = React.useCallback(() => setEscolha(null), []);

  const toggleDetails = (id) => setOpenDetails((prev) => (prev === id ? null : id));

  return (
    <div id="Plans" className={`px-6 sm:px-[8%] md:px-[12%] ${afterHeroBar ? 'pt-[96px]' : 'pt-10'} pb-8 md:pb-14 font-sans bg-[#8a0005] text-[#3d3838]`}>
      {/* Cabeçalho */}
      <h1 className="text-white text-[1.65rem] md:text-3xl leading-8 mb-1 font-light tracking-[-0.01em]">
        Planos Predialnet Fibra para sua casa
      </h1>
      <h2 className="text-white text-lg font-light leading-6">
        Conquiste um plano Predialnet e mude sua experiência de conexão
      </h2>

      {/* Cards */}
      <div ref={scrollRef} onScroll={handleScroll} className="mt-5 md:mt-10 flex items-start md:items-stretch overflow-x-auto snap-x snap-mandatory md:overflow-visible gap-3 pb-2 scrollbar-hide">
        {planData.map((plan) => {
          const isOpen = openDetails === plan.id;
          const mobileOrderClass = { '800mega': 'order-1 md:order-2', '700mega': 'order-3 md:order-1', '1giga': 'order-2', 'gamer1giga': 'order-4' }[plan.id] ?? '';

          return (
            <div key={plan.id} ref={el => { cardRefs.current[plan.id] = el; }} className={`${mobileOrderClass} snap-start shrink-0 md:shrink w-[85%] md:w-1/4 relative pt-4 flex flex-col${plan.imageCard ? ' hidden md:flex' : ''}`}>

              {/* Selo */}
              {plan.seal && (
                <div
                  className="absolute top-4 left-0 -translate-y-1/2 px-6 py-1.5 text-[10px] font-medium tracking-wide z-10 rounded-r"
                  style={{ backgroundColor: plan.seal.bg, color: plan.seal.color }}
                >
                  {plan.seal.text}
                </div>
              )}

              {/* Card */}
              {plan.imageCard ? (
                <div className=" rounded bg-white overflow-hidden flex-1">
                  <img src={plan.imageCard} alt={plan.title} width={720} height={1399} loading="lazy" decoding="async" className="w-full block" />
                </div>
              ) : (
              <>
              <div className="border border-[#dcdcdc] rounded bg-white flex flex-col px-6 pt-10 pb-7 flex-1">

                {/* Tagline */}
                <p className="text-sm font-light mb-1">{plan.tagline}</p>
                {/* Nome do plano */}
                <h2 className="text-[28px] font-light mb-5 tracking-[-0.01em]">{plan.title}</h2>

                {/* Apelos: Wi-Fi (Super Wi-Fi Gigabit no 700, Wi-Fi 6 no 800 e no 1 Giga)
                    e sem fidelidade nos checks; os livros Skeelo na caixa */}
                <ul className="flex flex-col gap-2.5 mb-5 md:mt-5">
                  {[`Fibra com ${plan.wifi === 'Wi-Fi Gigabit' ? 'Super Wi-Fi Gigabit' : plan.wifi}`, 'Sem fidelidade'].map((feat) => (
                    <li key={feat} className="text-xs font-light flex items-center gap-1.5">
                      <svg width="12" height="10" viewBox="0 0 12 10" fill="none" className="flex-shrink-0 text-[#8a0005]" aria-hidden="true">
                        <path d="M1 5L4.5 8.5L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      {feat}
                    </li>
                  ))}
                </ul>
                {/* min-h: a caixa do 700 (2 livros) ocupa o mesmo que a de 3, senão no celular
                    (cards em items-start, por causa do "Mais detalhes") o card dele fica menor */}
                <ul className="rounded-sm bg-[#e6e6e6] px-4 py-3 flex flex-col gap-2 mt-2 min-h-[94px]" aria-label="Livros digitais Skeelo">
                  {skeeloItens(plan.id).map(({ texto, destaque }) => (
                    <li key={texto} className={`text-xs flex items-center gap-2 ${destaque ? 'font-medium' : 'font-light'}`}>
                      <span className="flex-shrink-0 w-[18px] h-[18px] rounded-full bg-[#8a0005] flex items-center justify-center" aria-hidden="true">
                        <img src="/img/skeelo-icon.svg" alt="" width="10" height="11" />
                      </span>
                      {texto}
                    </li>
                  ))}
                </ul>

                {/* Preço */}
                <p className="text-2xl mt-auto pt-5">
                  R$ {plan.price}<span className="text-sm font-light">/mês</span>
                </p>

                {/* Botão Assinar — abre a escolha entre plano (sem Wi-Fi) e oferta */}
                <button
                  type="button"
                  className="block w-full text-center py-3 rounded-sm text-xs text-white bg-[#8a0005] hover:opacity-80 transition-opacity mt-3 md:mt-5 mb-3"
                  aria-label={`Assinar plano ${plan.title}`}
                  aria-haspopup="dialog"
                  onClick={() => setEscolha(plan.id)}
                >
                  Assinar
                </button>

                {/* Mais detalhes */}
                <button
                  type="button"
                  onClick={() => toggleDetails(plan.id)}
                  className="flex items-center justify-center gap-1 text-xs font-light hover:text-[#8a0005] transition-colors"
                >
                  Mais detalhes
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Accordion inline — mobile only */}
                {isOpen && (
                  <div className="md:hidden mt-4 pt-4 border-t border-[#e6e6e6] flex flex-col gap-3">
                    <OfertaDetalhes id={plan.id} />
                  </div>
                )}
              </div>
              {/* Accordion desktop — flap absoluto abaixo do card */}
              {isOpen && (
                <div className="hidden md:flex flex-col gap-3 absolute top-full left-0 right-0 z-20 border border-[#dcdcdc] border-t-0 rounded-b bg-white px-6 py-5">
                  <OfertaDetalhes id={plan.id} />
                </div>
              )}
              </>
              )}
            </div>
          );
        })}
      </div>



      {/* Dots — mobile only */}
      <div className="flex justify-center gap-1.5 mt-2 md:hidden">
        {visiblePlans.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Ir para plano ${i + 1}`}
            onClick={() => {
              const el = scrollRef.current;
              if (!el) return;
              const cardWidth = el.offsetWidth * 0.85 + 12;
              el.scrollTo({ left: cardWidth * i, behavior: 'smooth' });
              setActiveDot(i);
            }}
            style={{
              backgroundColor: i === activeDot ? '#f7adaf' : '#e6e7e8',
              width: i === activeDot ? '1.5rem' : '0.55rem',
              height: '0.35rem',
              borderRadius: '9999px',
              border: 'none',
              transition: 'all 0.3s',
              cursor: 'pointer',
            }}
          />
        ))}
      </div>

      {/* Rodapé — OBS */}
      <div className="mt-5 w-full flex items-start font-light text-xs flex-col gap-1">
        <p className="text-white text-[8px] md:text-[10px] w-full leading-3">{AVISO_LEGAL}
        </p>
      </div>

      <OfertaModal planId={escolha} onClose={fecharEscolha} />
    </div>
  );
};

export default Plans;
