"use strict";
const { createApp, ref } = Vue;
const app = createApp({
    setup() {
        const heading_choices = ref("h1");
        const heading_inp = ref("Title");
        const headings_container = ref(null);
        const add_heading = () => {
            try {
                const new_heading = document.createElement(heading_choices.value);
                document.body.querySelector("main#app")
                    .querySelector("#headings_container")
                    .appendChild(new_heading);
                // headings_container.appendChild(new_heading);
                new_heading.textContent = heading_inp.value;
            }
            catch (err) {
                // console.info(headings_container);
                alert("Cannot add chosen heading or its text!");
                throw new Error(`Cannot add heading or its text! ${err}`);
            }
        };
        return {
            heading_choices,
            heading_inp,
            headings_container,
            add_heading
        };
    }
});
app.mount("#app");
