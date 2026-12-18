/** Smooth-scrolls to a section, leaving room for the fixed navbar. */
export function scrollToSection(id: string, offset = 88): void {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
}
