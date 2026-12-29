/** What the visitor scrolls through right now: the page itself, or the project open above it. */
export type ScrolledPage = {
  root: HTMLElement;
  scrolled: number;
  lowest: number;
};

export function readScrolledPage(): ScrolledPage {
  const dialog = document.querySelector<HTMLDialogElement>(".project-dialog[open]");
  const project = dialog?.querySelector<HTMLElement>("[data-project]");
  if (dialog && project) {
    return { root: project, scrolled: dialog.scrollTop, lowest: dialog.scrollHeight - dialog.clientHeight };
  }
  return {
    root: document.body,
    scrolled: window.scrollY,
    lowest: document.documentElement.scrollHeight - window.innerHeight,
  };
}
