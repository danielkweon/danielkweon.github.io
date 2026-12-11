export default function BackToTop() {
  return (
    <a class="footer-top" href="#" onClick={(event) => {
      event.preventDefault();
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    }}>Back to top ↑</a>
  );
}
