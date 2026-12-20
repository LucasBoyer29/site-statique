tailwind.config = {
    theme: {
        extend: {
            colors: {
                navy: "var(--color-navy)",
                green: "var(--color-green)",
                blue: "var(--color-blue)",
                ink: "var(--color-ink)",
                grey: "var(--color-grey)",
                softwhite: "var(--color-softwhite)",
            },
        },
    },
    plugins: [
        ({ addBase }) => {
            addBase({
                ":root": {
                    "--color-navy": "#14213b",
                    "--color-green": "#39d58a",
                    "--color-blue": "#20b9d1",
                    "--color-ink": "#17243b",
                    "--color-grey": "#647084",
                    "--color-softwhite": "#ecf3f8",
                },
                "*": { "box-sizing": "border-box" },
                html: { "scroll-behavior": "smooth" },
                body: {
                    margin: "0",
                    color: "var(--color-ink)",
                    background: "white",
                    "font-family": "Arial, Helvetica, sans-serif",
                    "line-height": "1.55",
                },
                img: { display: "block", "max-width": "100%" },
                a: { color: "inherit" },
                "button, input, textarea": { font: "inherit" },
                ":focus-visible": {
                    outline: "3px solid #ffd765",
                    "outline-offset": "3px",
                },
                "#nav-menu[hidden]": { display: "none" },
                "@media (max-width: 900px)": {
                    '.burger[aria-expanded="true"] span:first-child': {
                        transform: "translateY(8px) rotate(45deg)",
                    },
                    '.burger[aria-expanded="true"] span:nth-child(2)': {
                        opacity: "0",
                    },
                    '.burger[aria-expanded="true"] span:last-child': {
                        transform: "translateY(-8px) rotate(-45deg)",
                    },
                },
            });
        },
    ],
};