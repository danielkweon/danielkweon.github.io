export default function SiteHeader() {
  return (
    <header class="site-header">
      <p class="updated"><i /> <span>Last updated: <span class="long">December</span><span class="short">Dec</span> 2026</span></p>
      <div>
        <h1>Daniel<span class="surname"> Kweon</span>’s notebook</h1>
        <p>Software Engineer in NYC | Notes on my work, side projects, thoughts, and what I’ve been up to.</p>
      </div>
      <nav class="contact">
        <a href="assets/Daniel_Kweon_Resume_2026.pdf">
          <svg viewBox="0 0 24 24">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
          </svg>{" "}
          Resume
        </a>
        <a href="https://github.com/danielkweon">
          <svg viewBox="0 0 24 24">
            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
          </svg>{" "}
          GitHub
        </a>
        <a href="https://linkedin.com/in/danielkweon">
          <svg viewBox="0 0 24 24">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
            <circle cx="4" cy="4" r="2" />
          </svg>{" "}
          LinkedIn
        </a>
        <a href="mailto:daniel@kweon.dev">
          <svg viewBox="0 0 24 24">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <path d="m22 6-10 7L2 6" />
          </svg>{" "}
          Email
        </a>
      </nav>
    </header>
  );
}
