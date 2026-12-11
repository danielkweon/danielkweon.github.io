import { createSignal, onSettled } from "solid-js";
import type { JSX } from "@solidjs/web";

export default function WorkJob(props: {
  logo: string;
  rotation: string;
  children: JSX.Element;
}) {
  const [interactive, setInteractive] = createSignal(false);
  const [expanded, setExpanded] = createSignal(true);
  onSettled(() => {
    setExpanded(false);
    setInteractive(true);
  });

  return (
    <li
      class={["job", { "is-collapsed": !expanded(), "is-clickable": interactive() }]}
      onClick={(event) => {
        const selection = getSelection();
        if (selection && !selection.isCollapsed && event.currentTarget.contains(selection.anchorNode)) return;
        setExpanded((open) => !open);
      }}
    >
      <img class="job-logo" style={`--logo-r: ${props.rotation}`} src={props.logo} alt="" loading="lazy" />
      <div class="job-body">
        {props.children}
        <button
          class="more-toggle"
          type="button"
          hidden={!interactive()}
          aria-expanded={interactive() ? (expanded() ? "true" : "false") : undefined}
          onClick={(event) => {
            event.stopPropagation();
            setExpanded((open) => !open);
          }}
        >{interactive() ? (expanded() ? "− less" : "+ more") : ""}</button>
      </div>
    </li>
  );
}
