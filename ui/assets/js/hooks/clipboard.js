export default {
  mounted() {
    this.handleEvent("copy_to_clipboard", ({ text, kind }) => this.copy(text, kind));
  },

  async copy(text, kind) {
    let ok = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      } else {
        ok = this.legacyCopy(text);
      }
    } catch (_error) {
      ok = this.legacyCopy(text);
    }

    this.pushEvent("copy_feedback", { kind, ok });
  },

  legacyCopy(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();

    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_error) {
      ok = false;
    }

    area.remove();
    return ok;
  },
};
