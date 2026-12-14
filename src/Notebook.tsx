import SiteHeader from "./components/SiteHeader";
import WorkSection from "./components/WorkSection";
import ProjectsSection from "./components/ProjectsSection";
import TerminalSection from "./components/TerminalSection";
import PhotoSection from "./components/PhotoSection";
import Doodles from "./components/Doodles";

export default function Notebook() {
  let board!: HTMLElement;
  return (
    <>
      <svg class="outline-defs" width="0" height="0" aria-hidden="true">
        <defs>
          <g id="notebook-outline" fill="none" stroke="#302c24">
            <path d="M.2 .2Q40 -.05 99.8 .25Q100.05 51 99.8 99.8Q54 100.05 .2 99.75Q-.05 48 .2 .2Z" vector-effect="non-scaling-stroke" stroke-opacity=".6" stroke-width=".85" />
            <path d="M.65 .7Q46 .35 99.3 .65Q99.65 60 99.3 99.35Q48 99.6 .65 99.3Q.4 40 .65 .7Z" vector-effect="non-scaling-stroke" stroke-opacity=".23" stroke-width=".7" />
          </g>
        </defs>
      </svg>
      <SiteHeader><Doodles getBoard={() => board} /></SiteHeader>
      <main class="board" ref={board}>
        <section class="paper about" style="--col: 1 / 5; --drop: var(--cell); --r: -1.2deg">
          <svg class="outline-art" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><use href="#notebook-outline" /></svg>
          <span class="section-label"><span>/ about</span></span>
          <h2>Hi, I’m Daniel. 👋</h2>
          <p>
            I’ve always loved puzzles, and coding has a lot of the same appeal:
            fitting pieces together to find an elegant solution. Getting to share
            the things I build and see people enjoy them is a big part of the fun.
          </p>
          <p>Outside of work, you can find me playing tennis, reading, and wandering the city for good coffee.</p>
        </section>
        <section class="paper profile" style="--col: 5 / 9; --drop: var(--cell); --r: 0.9deg">
          <svg class="outline-art" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><use href="#notebook-outline" /></svg>
          <span class="section-label"><span>/ profile</span></span>
          <div class="profile-pair">
            <div class="profile-photo-box">
              <figure class="print profile-photo" style="--crop-zoom: 200%; --crop-x: -45%; --crop-y: -116%">
                <span class="print-crop"><img src="assets/icons/profile.jpg" alt="Daniel Kweon sitting on a boulder in the woods" width="640" height="853" /></span>
                <figcaption class="profile-caption"><span class="caption-line">Software Engineer</span> <span class="caption-line">in the wild 🍃</span></figcaption>
              </figure>
            </div>
            <dl class="profile-facts">
              <dt>Home</dt><dd>New York City</dd>
              <dt>School</dt><dd>Virginia Tech ’20</dd>
              <dt>Studied</dt><dd>Computer Science &amp; Math</dd>
            </dl>
          </div>
        </section>
        <section class="paper now-note" style="--col: 9 / 13; --drop: calc(var(--cell) * 2); --r: -0.7deg">
          <svg class="outline-art" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><use href="#notebook-outline" /></svg>
          <span class="section-label"><span>/ now</span></span>
          <p>
            Lately, I’ve been making puzzle games. Making a puzzle is different from
            solving one: you’re designing a path for someone to follow, right up to
            the moment it clicks for <span style="white-space: nowrap">them. 💡</span>
          </p>
        </section>
        <WorkSection />
        {/* Blog section temporarily hidden from the homepage.
        <section class="paper blog" style="--col: 8 / 13; --drop: var(--cell); --r: -0.6deg">
          <svg class="outline-art" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><use href="#notebook-outline" /></svg>
          <span class="section-label"><span>/ blog</span></span>
          <ol class="blog-list">
            <li class="post">
              <div class="post-head">
                <h2 class="post-title"><a href="blog/what-big-tech-and-startups-each-taught-me/">What Big Tech and Startups Each Taught&nbsp;Me</a></h2>
                <time class="post-date" datetime="2026-03-06">Mar 2026</time>
              </div>
              <p class="post-blurb"><span>
                People usually compare big tech and startups on prestige,
                compensation, stability and speed. Those matter, but the
                difference that stayed with me is what each one trained in me.
              </span></p>
            </li>
            <li class="post">
              <div class="post-head">
                <h2 class="post-title"><a href="blog/ai-changes-the-workflow-not-the-standard/">AI Changes the Workflow, Not the Standard</a></h2>
                <time class="post-date" datetime="2026-02-16">Feb 2026</time>
              </div>
              <p class="post-blurb"><span>
                My issue is not that AI writes code. It’s that it can make it too
                easy to produce code without fully understanding the change, the
                system around it, or the cost of what is being added.
              </span></p>
            </li>
          </ol>
        </section>
        */}
        <ProjectsSection />
        <TerminalSection />
        <PhotoSection />
      </main>
      <footer class="site-footer">
        <p class="footer-credit">Built by Daniel Kweon &copy; 2026</p>
      </footer>
    </>
  );
}
