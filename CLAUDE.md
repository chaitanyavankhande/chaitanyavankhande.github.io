# Rules for editing this site

- This repo is public. Never add a phone number, home address, visa details, employer code, screenshots or client data.
- Never invent or round up a number. Change a claim only when Chaitanya confirms it.
- Write in plain first person. No em dashes, no hype words, Australian spelling.
- Keep it a fast static site: no framework, no tracking, no remote fonts. The message box is the only thing that talks to another service, and only when someone presses Send.
- After any change, run `npm run build` and look at the page at 390px and 1440px wide.
- Lead with the systems I built and how I work. Speed results are supporting proof, and AI comes second until there is a live AI project.
- The first screen must make sense without any click or scroll. One light scene (`Scene.astro`, WebGL2, no library) runs behind the home page and follows the scroll. The page never holds still while someone scrolls: Chaitanya asked for one smooth scroll. Animation must never hinder reading: nothing bright moves behind text. The experience section is one plain layout (heading and small animation on the left, rows of title and sentence on the right); keep every new item in that layout. Each small animation plays once when it comes into view, at its own calm pace, never faster because someone scrolls fast. Everything stands still for people who ask for reduced motion or whose browser cannot draw it. Every fact must also be in the HTML.
- Say "team services" beside "millions of requests a day". Name the divisions beside any contest rank.
- `index.astro` is the default. A recruiter should get the whole picture from it in under a minute, so nothing new goes on it unless something else comes off. Keep it under about 620 words.
- The look must feel premium: near-black, Instrument Sans, very large calm headings that use the full width, hairlines instead of boxes, one warm accent (`--accent`) used sparingly. The scene tells the true story: 50 threads for 50 kinds of task, tangled in email, sorted into three teams, joined into one system. Do not make it look like any one reference site.
- The opening is a short film: a spark, a beam, then the threads unfold into silk while the name lights up. The name must be readable within about two seconds, scrolling hurries it along, and a return visit in the same session gets a shorter one. It must be slow and calm, never busy.
- Versions to go back to: `v1-premium` (commit 6581734) and `v2-elite` (commit 8f5540f).
- Tool logos come from `simple-icons`. A tool without a clear logo gets a dot.
- Contact gives two ways: a message box on the page (Web3Forms; its access key is public by design) and the plain email address with a Copy button. If a send fails, the typed text must stay. Links in the text are warm and underlined; a slanted arrow means another website.
- No line about who built the site.
- Dark is the default and light is one click away. Both must look finished. Colours come from the variables in `Site.astro`.
- The availability line names 12 February 2027. Update it on the home page and in the resume after that date.
- A fact that changes must change in every place it appears: the home page, the project pages and `public/Chaitanya_Vankhande_Resume.pdf`.
