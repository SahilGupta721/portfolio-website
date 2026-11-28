// One shared smooth-scroll so every button lands on a section at exactly the same spot:
// the section's first content (its label/heading) sits just under the navbar,
// whatever top padding the section itself has.
const GAP = 10; // px between the bottom of the navbar and the section's content

export function scrollToSection(id) {
  const section = document.getElementById(id);
  if (!section) return;
  const navbar = document.querySelector("header");
  const navbarHeight = navbar ? navbar.getBoundingClientRect().bottom : 80;
  const paddingTop = parseFloat(getComputedStyle(section).paddingTop) || 0;
  const top = section.getBoundingClientRect().top + window.scrollY + paddingTop - navbarHeight - GAP;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
}
