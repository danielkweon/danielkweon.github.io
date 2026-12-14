import { createSignal, For, onSettled } from "solid-js";

export default function TerminalSection() {
  const prompt = "guest@notebook ~ %";
  const [interactive, setInteractive] = createSignal(false);
  const [login, setLogin] = createSignal({ datetime: "2026-11-21T09:41:07", text: "Sat Nov 21 09:41:07" });
  const [lines, setLines] = createSignal<{ text: string; reply: boolean }[]>([]);
  let terminal!: HTMLDivElement;
  let input!: HTMLTextAreaElement;

  onSettled(() => {
    const now = new Date();
    const part = (options: Intl.DateTimeFormatOptions) => now.toLocaleString("en-US", options);
    const time = now.toLocaleTimeString("en-GB", { hour12: false });
    setLogin({
      datetime: now.toISOString(),
      text: `${part({ weekday: "short" })} ${part({ month: "short" })} ${now.getDate()} ${time}`,
    });
    setInteractive(true);
  });

  return (
    <section class="paper chat" style="--col: 7 / 13; --row: 4; --drop: var(--cell); --r: 0.6deg">
      <svg class="outline-art" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><use href="#notebook-outline" /></svg>
      <span class="section-label"><span>/ chat</span></span>
      <div class="chat-screen" ref={terminal} onClick={() => {
        const selection = getSelection();
        if (!selection || selection.isCollapsed || !terminal.contains(selection.anchorNode)) input.focus();
      }}>
        <p class="chat-login">Last login: <time datetime={login().datetime}>{login().text}</time></p>
        <div class="chat-log">
          <For each={lines()}>{(line) => <p class={line.reply ? "chat-reply" : undefined}>{line.text}</p>}</For>
        </div>
        <p class="chat-prompt">
          <span class="chat-ps1">{prompt}</span>
          <span class="chat-field">
            <textarea class="chat-input" ref={input} rows="1" wrap="off" placeholder=" " maxlength="80" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="send" data-1p-ignore data-lpignore="true" hidden={!interactive()}
              onInput={(event) => {
                const field = event.currentTarget;
                if (field.value.includes("\n")) field.value = field.value.replace(/\s*\n\s*/g, " ");
              }}
              onKeyDown={(event) => {
                if (event.key !== "Enter" || event.isComposing) return;
                event.preventDefault();
                const text = input.value;
                const added = [{ text: `${prompt} ${text}`, reply: false }];
                if (text.trim()) added.push({ text: "notebook: no one's here yet. check back soon!", reply: true });
                setLines((previous) => [...previous, ...added].slice(-100));
                input.value = "";
                onSettled(() => { terminal.scrollTop = terminal.scrollHeight; });
              }}
            />
            <span class="chat-cursor">_</span>
          </span>
        </p>
      </div>
    </section>
  );
}
