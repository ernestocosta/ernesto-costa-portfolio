import { useEffect, useRef, useState } from "react";

/**
 * Cursor customizado (apenas a bolinha) para dispositivos com mouse.
 * O anel ao redor foi removido a pedido — ficava mais limpo só com a bolinha.
 *
 * - O cursor nativo do navegador é escondido (`cursor: none`) enquanto este
 *   componente está ativo.
 * - Posição é aplicada via `transform: translate3d(...)`, não via `left/top`,
 *   evitando reflow de layout a cada movimento do mouse.
 * - Respeita `prefers-reduced-motion`.
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFine || reduceMotion) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const onMove = (e: MouseEvent) => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setHover(!!t.closest("a, button, [data-cursor='hover']"));
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.body.classList.remove("custom-cursor-active");
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      className="pointer-events-none fixed left-0 top-0 z-[90] rounded-full mix-blend-difference transition-[width,height,opacity] duration-200 will-change-transform"
      style={{
        width: hover ? 40 : 14,
        height: hover ? 40 : 14,
        background: "white",
        opacity: hover ? 0.3 : 0.9,
      }}
    />
  );
}
