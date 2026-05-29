"use strict";
const options = {
    pluginsDisabled: "aiAssist",
    key: "xGE6oE4F4B2B9D7C4F5A5C3D4A2H3C5C3E4C2G3G3G1G2I1B2D2wa1DBKSPC1WKTUCQOe1OURPG1KDa6A-61PWOFDB1B1B1D1B17A1A2B1A5F4=="
};
const editor = new FroalaEditor("#editor", options);
const turndown_service = new TurndownService();
document.addEventListener("click", () => {
    const html_text = editor.html.get();
    console.log(html_text);
    console.log(turndown_service.turndown(html_text));
});
