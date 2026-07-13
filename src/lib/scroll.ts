/**
 * Faz scroll suave até a seção com o `id` informado.
 * Centralizado aqui para evitar duplicar a mesma lógica em Navbar, Hero etc.
 */
export function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}
