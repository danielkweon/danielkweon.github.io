export default function PhotoSection() {
  return (
    <section class="paper photos" style="--col: 1 / 7; --row: 4; --drop: var(--cell); --r: -0.4deg">
      <span class="section-label"><span>/ photos</span></span>
      <div class="photo-grid">
        <figure class="print" style="--print-r: -2deg; --crop-pos: 50% 90%">
          <span class="tape photo-tape" />
          <span class="print-crop"><img src="assets/personal/personal-dog.jpeg" alt="Daniel with a German Shepherd at a dog park" loading="lazy" /></span>
          <figcaption class="print-date"><time datetime="2023-12">Dec 2023</time></figcaption>
        </figure>
        <figure class="print" style="--print-r: 1.5deg; --crop-pos: 50% 45%">
          <span class="tape photo-tape" />
          <span class="print-crop"><img src="assets/personal/personal-kitchen.jpeg" alt="Daniel plating desserts in a kitchen" loading="lazy" /></span>
          <figcaption class="print-date"><time datetime="2025-09">Sep 2025</time></figcaption>
        </figure>
        <figure class="print" style="--print-r: -1deg; --crop-pos: 50% 60%">
          <span class="tape photo-tape" />
          <span class="print-crop"><img src="assets/personal/personal-beach.jpg" alt="Friends playing volleyball on a beach at sunset" loading="lazy" /></span>
          <figcaption class="print-date"><time datetime="2025-08">Aug 2025</time></figcaption>
        </figure>
        <figure class="print" style="--print-r: 1deg; --crop-pos: 85% 50%">
          <span class="tape photo-tape" />
          <span class="print-crop"><img src="assets/personal/personal-bar.png" alt="Daniel with friends at a bar" loading="lazy" /></span>
          <figcaption class="print-date"><time datetime="2025-10">Oct 2025</time></figcaption>
        </figure>
        <figure class="print" style="--print-r: -1.5deg; --crop-pos: 50% 80%">
          <span class="tape photo-tape" />
          <span class="print-crop"><img src="assets/personal/personal-bouldering.png" alt="Daniel bouldering on a rock outcrop" loading="lazy" /></span>
          <figcaption class="print-date"><time datetime="2024-08">Aug 2024</time></figcaption>
        </figure>
        <figure class="print" style="--print-r: 2deg; --crop-pos: 55% 50%">
          <span class="tape photo-tape" />
          <span class="print-crop"><img src="assets/personal/personal-snowboard.png" alt="Daniel carrying a snowboard through a ski village" loading="lazy" /></span>
          <figcaption class="print-date"><time datetime="2026-01">Jan 2026</time></figcaption>
        </figure>
        <figure class="print" style="--print-r: -0.5deg; --crop-pos: 50% 48%">
          <span class="tape photo-tape" />
          <span class="print-crop"><img src="assets/personal/personal-woods.jpg" alt="Daniel sitting on a boulder in the woods with a dog" loading="lazy" /></span>
          <figcaption class="print-date"><time datetime="2025-11">Nov 2025</time></figcaption>
        </figure>
        <figure class="print" style="--print-r: 1.5deg; --crop-pos: 50% 56%">
          <span class="tape photo-tape" />
          <span class="print-crop"><img src="assets/personal/personal-snowman.jpeg" alt="Daniel standing in front of a giant snowman" loading="lazy" /></span>
          <figcaption class="print-date"><time datetime="2024-01">Jan 2024</time></figcaption>
        </figure>
        <figure class="print" style="--print-r: -2deg; --crop-pos: 50% 80%">
          <span class="tape photo-tape" />
          <span class="print-crop"><img src="assets/personal/personal-seoul.jpg" alt="Daniel on a street of traditional houses in Seoul" loading="lazy" /></span>
          <figcaption class="print-date"><time datetime="2025-03">Mar 2025</time></figcaption>
        </figure>
      </div>
    </section>
  );
}
