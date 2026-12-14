export default function ProjectsSection() {
  return (
    <section class="paper projects" style="--col: 8 / 13; --row: 3; --drop: var(--cell); --r: 0.5deg">
      <svg class="outline-art" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><use href="#notebook-outline" /></svg>
      <span class="section-label"><span>/ projects</span></span>
      <ol class="project-list">
        <li class="project">
          <figure class="print project-print" style="--print-r: -1.5deg">
            <span class="print-crop"><img src="assets/projects/number-hunt.jpg" alt="Number Hunt app icon: a magnifying glass over the number 2" width="600" height="600" loading="lazy" /></span>
          </figure>
          <div class="project-body">
            <div class="project-head">
              <h2 class="project-title">Number Hunt</h2>
              <time class="project-date" datetime="2025">2025</time>
            </div>
            <p class="project-about">
              A puzzle game for iOS. Trace a path through a grid of numbers and
              operators that works out to the target. Every level is generated
              on&#8209;device by a backtracking solver, so each one is solvable.
            </p>
            <p class="project-tech">Swift · UIKit</p>
          </div>
        </li>
        <li class="project">
          <figure class="print project-print" style="--print-r: 1deg">
            <span class="print-crop"><img src="assets/projects/tumble.gif" alt="Tumble gameplay: numbered tiles sliding and merging on a grid" width="300" height="300" loading="lazy" /></span>
          </figure>
          <div class="project-body">
            <div class="project-head">
              <h2 class="project-title"><a href="https://apps.apple.com/us/app/tumble-puzzle-game/id6480238709"><span class="project-title-end">Tumble<svg class="project-external" viewBox="0 0 12 12"><path d="M2 10 10 2M3.5 2H10v6.5" /></svg></span></a></h2>
              <time class="project-date" datetime="2024">2024</time>
            </div>
            <p class="project-about">
              A puzzle game for iOS. Tilt the board and the tiles slide, stack and
              merge: 2048 meets gravity. Built on a modular MVC game engine.
            </p>
            <p class="project-tech">Swift · UIKit</p>
          </div>
        </li>
        <li class="project">
          <figure class="print project-print" style="--print-r: -1deg">
            <span class="print-crop"><img src="assets/projects/noise-suppression-rnn.png" alt="Figure 3 from the capstone paper: a diagram of the recurrent neural network, its GRU and dense layers connected by arrows" width="720" height="720" loading="lazy" /></span>
          </figure>
          <div class="project-body">
            <div class="project-head">
              <h2 class="project-title"><a href="https://github.com/danielkweon/Background_Noise_Suppression">Background Noise <span class="project-title-end">Suppression<svg class="project-external" viewBox="0 0 12 12"><path d="M2 10 10 2M3.5 2H10v6.5" /></svg></span></a></h2>
              <time class="project-date" datetime="2020">2020</time>
            </div>
            <p class="project-about">
              For my senior capstone, we trained RNNs to strip background noise from
              speech for live calls. They beat a DSP filter on audio quality but
              needed more compute.
            </p>
            <p class="project-tech">C++ · Python</p>
          </div>
        </li>
        <li class="project">
          <figure class="print project-print" style="--print-r: 1.5deg">
            <span class="print-crop"><img src="assets/projects/puzzled.jpg" alt="The PuzzLED board: a wooden box of lit triangular panels with a red tangram shape on top" width="584" height="600" loading="lazy" /></span>
          </figure>
          <div class="project-body">
            <div class="project-head">
              <h2 class="project-title">PuzzLED</h2>
              <time class="project-date" datetime="2018">2018</time>
            </div>
            <p class="project-about">
              A tangram board on a triangular LED grid: a shape lights up, and you
              fill it with the puzzle pieces. Selected for display by the
              Children’s Museum of Blacksburg.
            </p>
            <p class="project-tech">C++ · Arduino</p>
          </div>
        </li>
      </ol>
    </section>
  );
}
