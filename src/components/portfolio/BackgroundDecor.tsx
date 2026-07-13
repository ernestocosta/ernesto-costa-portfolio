/**
 * Camada decorativa de fundo: manchas de gradiente desfocadas espalhadas ao
 * longo de TODA a página (não só no Hero), para o fundo manter profundidade
 * conforme o usuário rola — em vez de virar só uma cor azul lisa depois do
 * Hero.
 *
 * É posicionada de forma absoluta dentro do container principal (que tem
 * `position: relative`), então rola junto com o conteúdo — cada mancha
 * aparece perto de uma seção diferente. São estáticas (sem animação), então
 * o navegador rasteriza uma vez só e reaproveita ao rolar — sem custo de
 * performance.
 */
export default function BackgroundDecor() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Textura sutil de grade, repetindo por toda a altura da página */}
      <div className="absolute inset-0 grid-bg opacity-[0.06]" />

      {/* Manchas de gradiente — cada uma ancorada perto de uma seção */}
      <div className="absolute left-[-12%] top-[90vh] w-[34rem] h-[34rem] rounded-full bg-primary/20 blur-[120px]" />
      <div className="absolute right-[-12%] top-[190vh] w-[38rem] h-[38rem] rounded-full bg-cyan-400/10 blur-[130px]" />
      <div className="absolute left-[-8%] top-[300vh] w-[32rem] h-[32rem] rounded-full bg-violet-500/15 blur-[120px]" />
      <div className="absolute right-[-8%] top-[410vh] w-[34rem] h-[34rem] rounded-full bg-primary-glow/15 blur-[120px]" />
      <div className="absolute left-[5%] top-[500vh] w-[30rem] h-[30rem] rounded-full bg-emerald-400/10 blur-[120px]" />
    </div>
  );
}
