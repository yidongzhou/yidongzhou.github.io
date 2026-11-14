// Share clipboard controls between publication panels and software code blocks.
(() => {
  const copyIcon = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/></svg>';
  const copiedIcon = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m5 12 4 4L19 6"/></svg>';
  const errorIcon = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 4h.01"/></svg>';

  function addCopyButton(container, content, label) {
    const copyButton = document.createElement("button");
    copyButton.className = "copy";
    copyButton.type = "button";
    copyButton.setAttribute("aria-label", `Copy ${label} to clipboard`);
    copyButton.title = `Copy ${label}`;
    copyButton.innerHTML = copyIcon;

    const status = document.createElement("span");
    status.className = "sr-only";
    status.setAttribute("role", "status");
    let resetTimer;

    copyButton.addEventListener("click", async () => {
      clearTimeout(resetTimer);
      status.textContent = "";
      try {
        await navigator.clipboard.writeText(content.innerText.trim());
        copyButton.innerHTML = copiedIcon;
        copyButton.title = "Copied";
        status.textContent = `${label === "abstract" ? "Abstract" : label} copied to clipboard.`;
      } catch {
        copyButton.innerHTML = errorIcon;
        copyButton.title = "Text selected; use your browser’s Copy command";
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(content);
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = "Automatic copying is unavailable. Text selected; use your browser’s Copy command.";
      }

      resetTimer = setTimeout(() => {
        copyButton.innerHTML = copyIcon;
        copyButton.title = `Copy ${label}`;
        status.textContent = "";
      }, 3000);
    });

    container.classList.add("has-copy-button");
    container.prepend(copyButton, status);
  }

  document.querySelectorAll(".publications [data-copy-label]").forEach((panel) => {
    const content = panel.querySelector("pre code, p");
    if (content) addCopyButton(panel, content, panel.dataset.copyLabel);
  });

  document.querySelectorAll("pre").forEach((codeBlock) => {
    if (codeBlock.closest("[data-copy-label], .code-display-wrapper") || codeBlock.parentElement.closest("pre")) return;
    const code = codeBlock.querySelector("code");
    if (!code || code.matches(".language-chartjs, .language-diff2html, .language-echarts, .language-geojson, .language-mermaid, .language-vega_lite")) return;

    const wrapper = document.createElement("div");
    wrapper.className = "code-display-wrapper";
    codeBlock.before(wrapper);
    wrapper.append(codeBlock);
    addCopyButton(wrapper, codeBlock.querySelector("pre:not(.lineno)") || code, "code");
  });
})();
