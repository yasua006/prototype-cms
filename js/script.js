"use strict";
const options = {
    pluginsDisabled: "aiAssist"
};
const editor = new FroalaEditor("#editor", options);
const turndown_service = new TurndownService();
document.addEventListener("click", () => {
    const html_text = editor.html.get();
    console.log(html_text);
    console.log(turndown_service.turndown(html_text));
});
