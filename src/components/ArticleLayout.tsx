import type { JSX } from "@solidjs/web";
import ContactLinks from "./ContactLinks";
import BackToTop from "./BackToTop";

export default function ArticleLayout(props: {
  title: JSX.Element;
  date: string;
  datetime: string;
  children: JSX.Element;
}) {
  return (
    <>
      <header class="site-header">
        <p class="site-name"><a href="../../">Daniel<span class="surname"> Kweon</span>’s notebook</a></p>
        <ContactLinks resumeHref="../../assets/Daniel_Kweon_Resume_2026.pdf" />
      </header>
      <main>
        <a class="post-back" href="../../">← Back to notebook</a>
        <article class="paper article">
          <svg class="outline-art" aria-hidden="true">
            <rect x="1" y="1" rx="2" />
            <rect x="3" y="3" rx="3" />
          </svg>
          <h1 class="article-title">{props.title}</h1>
          <time class="article-date" datetime={props.datetime}>{props.date}</time>
          {props.children}
        </article>
      </main>
      <footer class="site-footer">
        <a class="footer-home" href="../../">← Back to notebook</a>
        <BackToTop />
        <p class="footer-credit">Built by Daniel Kweon &copy; 2026</p>
      </footer>
    </>
  );
}
