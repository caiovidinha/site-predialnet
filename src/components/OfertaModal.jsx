import React, { useCallback, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { OFERTAS, SKEELO, AVISO_LEGAL, assinejaLink } from '../data/ofertas';
import { events } from '../utils/analytics';

/* Janela do "Assinar": o cliente vê, lado a lado, o Plano (só internet, sem
   Wi-Fi) e a Oferta (internet + Wi-Fi + Skeelo) da mesma velocidade, e escolhe
   uma. Era assim no site antigo; a Anatel exige as duas formas de contratação
   à vista. Os dados ficam em src/data/ofertas.js. */

const Check = ({ cor }) => (
  <svg width="12" height="10" viewBox="0 0 12 10" fill="none" className="flex-shrink-0 mt-[3px]" aria-hidden="true">
    <path d="M1 5L4.5 8.5L11 1" stroke={cor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Docs = ({ item, claro }) => (
  <div className={`flex justify-center gap-4 text-xs font-light ${claro ? 'text-white/90' : 'text-[#3d3838]'}`}>
    <a href={item.regulamento} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:opacity-70">Regulamento</a>
  </div>
);

const Opcao = ({ id, item, rotulo, comOferta, origem, onAssinar, className = "" }) => {
  const destaque = comOferta;
  return (
    <div className={`${className} flex-1 flex flex-col rounded px-5 pt-6 pb-5 ${destaque ? 'bg-[#8a0005] text-white' : 'bg-white text-[#3d3838] border border-[#dcdcdc]'}`}>
      <p className={`text-xs font-light uppercase tracking-wide ${destaque ? 'text-white/80' : 'text-[#8f8f8f]'}`}>{rotulo}</p>
      <h3 className="text-xl font-light mt-1 leading-6">{item.nome}</h3>
      <p className="text-2xl mt-3">R$ {item.preco}<span className="text-sm font-light">/mês</span></p>
      <ul className="flex flex-col gap-2 mt-4 mb-5">
        {item.itens.map((t) => (
          <li key={t} className="text-sm font-light flex items-start gap-2">
            <Check cor={destaque ? '#ffffff' : '#8a0005'} />
            {t}
          </li>
        ))}
      </ul>
      <a
        href={assinejaLink(id, comOferta)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => { onAssinar(); events.planClick(item.nome, `R$ ${item.preco}`, 'site', origem); }}
        className={`mt-auto block text-center py-3 rounded-sm text-sm transition-opacity hover:opacity-85 ${destaque ? 'bg-white text-[#8a0005]' : 'bg-[#8a0005] text-white'}`}
      >
        {comOferta ? 'Assinar a oferta' : 'Assinar o plano'}
      </a>
      <div className="mt-3"><Docs item={item} claro={destaque} /></div>
    </div>
  );
};

/* Texto do "Mais detalhes" dos cards (Plans e IdealPlans). */
export const OfertaDetalhes = ({ id }) => {
  const o = OFERTAS[id];
  return (
    <>
      <p className="text-xl">{o.oferta.nome}</p>
      <p className="text-base">{o.velocidade}.</p>
      <p className="text-sm">
        Inclui {o.oferta.itens[1].replace(' incluso', '')} da Predialnet e {SKEELO[id]}. Também dá para contratar só a internet, sem Wi-Fi:
        {' '}{o.plano.nome}, por R$ {o.plano.preco}/mês.
      </p>
      <p className="text-sm">{AVISO_LEGAL}</p>
      <p className="text-sm">Baixe o App Minha Predialnet e gerencie seu plano.</p>
      <div className="flex flex-col gap-1.5">
        {[['Regulamento da oferta', o.oferta.regulamento], ['Etiqueta da oferta', o.oferta.etiqueta],
          ['Regulamento do plano', o.plano.regulamento], ['Etiqueta do plano', o.plano.etiqueta]].map(([rotulo, link]) => (
          <a key={rotulo} href={link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm hover:text-[#8a0005] transition-colors">
            <img src="/img/regulamento.png" alt="" width="14" height="14" aria-hidden="true" />
            {rotulo}
          </a>
        ))}
      </div>
    </>
  );
};

const OfertaModal = ({ planId, onClose, origem = 'plans_section' }) => {
  const dados = planId ? OFERTAS[planId] : null;
  const fecharRef = useRef(null);
  const foiAssinar = useRef(false);

  /* A janela conta como um passo do histórico: no celular, o "voltar" fecha a
     janela em vez de sair do site. Fechar pelo X desfaz esse mesmo passo. */
  const fechar = useCallback(() => {
    if (window.history.state?.janelaOferta) window.history.back();
    else onClose();
  }, [onClose]);

  useEffect(() => {
    if (!dados) return;
    const anterior = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    fecharRef.current?.focus();
    foiAssinar.current = false;
    if (!window.history.state?.janelaOferta) {
      window.history.pushState({ ...window.history.state, janelaOferta: true }, '');
    }
    const onKey = (e) => { if (e.key === 'Escape') fechar(); };
    /* Quem foi ao Assine Já e voltou encontra o site, não a janela aberta.
       pageshow cobre o navegador que abre na mesma aba e volta com a página
       guardada; visibilitychange, o que abre em outra aba. */
    const aoVoltar = () => {
      if (foiAssinar.current && document.visibilityState === 'visible') {
        foiAssinar.current = false;
        fechar();
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('popstate', onClose);
    window.addEventListener('pageshow', aoVoltar);
    document.addEventListener('visibilitychange', aoVoltar);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('popstate', onClose);
      window.removeEventListener('pageshow', aoVoltar);
      document.removeEventListener('visibilitychange', aoVoltar);
      anterior?.focus?.();
    };
  }, [dados, onClose, fechar]);

  const aoAssinar = () => { foiAssinar.current = true; };

  if (!dados) return null;

  /* portal no body: dentro das seções, um ancestral com transform/overflow
     prendia o position: fixed e a janela abria deslocada */
  return createPortal(
    <div
      className="fixed inset-0 z-[9999] bg-black/50 flex items-end md:items-center justify-center font-sans"
      onClick={(e) => { if (e.target === e.currentTarget) fechar(); }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="oferta-modal-titulo"
        className="relative bg-[#f4f5f5] w-full md:max-w-3xl max-h-[85vh] supports-[height:1dvh]:max-h-[85dvh] md:!max-h-[92vh] overflow-y-auto overscroll-contain rounded-t-xl md:rounded-xl px-5 md:px-8 pb-6 text-[#3d3838]"
      >
        {/* título e X ficam presos no topo: antes o X rolava junto e sumia */}
        <div className="sticky top-0 z-20 -mx-5 md:-mx-8 pl-5 md:pl-8 pr-2 md:pr-4 pt-4 pb-1 bg-[#f4f5f5] flex items-center justify-between">
          <h2 id="oferta-modal-titulo" className="text-2xl font-light">{dados.titulo}</h2>
          <button
            ref={fecharRef}
            type="button"
            onClick={fechar}
            aria-label="Fechar"
            className="w-11 h-11 flex-shrink-0 flex items-center justify-center text-4xl font-thin leading-none text-[#3d3838] hover:text-[#8a0005]"
          >
            &times;
          </button>
        </div>
        <p className="text-sm font-light mt-1">{dados.velocidade}. Escolha como quer contratar:</p>

        <div className="relative flex flex-col md:flex-row gap-4 md:gap-6 mt-5">
          {/* no celular a oferta vem primeiro; no desktop, plano | ou | oferta */}
          <Opcao id={planId} item={dados.plano} rotulo="Plano" comOferta={false} origem={origem} onAssinar={aoAssinar} className="order-3 md:order-none" />
          <span
            aria-hidden="true"
            className="order-2 md:order-none self-center md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 -my-2 md:my-0 z-10 w-11 h-11 rounded-full bg-white border border-[#dcdcdc] text-[#8a0005] flex items-center justify-center text-sm"
          >
            ou
          </span>
          <Opcao id={planId} item={dados.oferta} rotulo="Oferta" comOferta origem={origem} onAssinar={aoAssinar} className="order-1 md:order-none" />
        </div>

        <p className="text-[10px] font-light leading-3 mt-5">
          Sem fidelidade nas duas opções. {AVISO_LEGAL}
        </p>
      </div>
    </div>,
    document.body
  );
};

export default OfertaModal;
