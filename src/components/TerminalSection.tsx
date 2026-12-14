export default function TerminalSection() {
  return (
    <section class="paper chat" style="--col: 7 / 13; --row: 4; --drop: var(--cell); --r: 0.6deg">
      <svg class="outline-art" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><use href="#notebook-outline" /></svg>
      <span class="section-label"><span>/ chat</span></span>
      <div class="chat-screen">
        <p class="chat-login">Last login: <time datetime="2026-11-21T09:41:07">Sat Nov 21 09:41:07</time></p>
        <div class="chat-log" />
        <p class="chat-prompt">
          <span class="chat-ps1">guest@notebook ~ %</span>
          <span class="chat-field">
            <textarea class="chat-input" rows="1" wrap="off" placeholder=" " maxlength="80" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="send" data-1p-ignore data-lpignore="true" hidden />
            <span class="chat-cursor">_</span>
          </span>
        </p>
      </div>
    </section>
  );
}
