import Contacts from "./Contacts";
import type { JSX } from "@solidjs/web";

export default function Header(props: { children?: JSX.Element }) {
  return (
    <header class="site-header">
      <p class="updated"><i /> <span>Last updated: <span class="long">December</span><span class="short">Dec</span> 2026</span></p>
      <div>
        <h1>Daniel<span class="surname"> Kweon</span>’s notebook</h1>
        <p>Software Engineer in NYC | Notes on my work, side projects, thoughts, and what I’ve been up to.</p>
      </div>
      <Contacts resumeHref="assets/Daniel_Kweon_Resume_2026.pdf" />
      {props.children}
    </header>
  );
}
