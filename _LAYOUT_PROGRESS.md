# Layout config progress (18 projects)

## DONE: dine, stardust-startup, punrak (template)

## Hero system (in projects.js `hero`):
- gradient: [colors], gradientType: "linear"(default)|"radial"
- gradientAngle: "90deg" (linear), gradientCenter: "50% 100%" (radial, x center / y bottom)
- ink: "dark"|"light"
- images: [{file, bare:true}] for single transparent, or [{file},{file}] for 2 straddle
- imagePosition: "side" (right of text) | undefined (straddle boundary below)
- sponsors: true/false, links: [{label,url,type:"facebook"|"pdf"}]

## detailLayout:
- research: {images:[...], position:"before", caption, layout:"text-left-image-right"}
- solutionTop: {images:[...], perRow, caption, full:true}  (before solution steps)
- production: {images:[...], perRow, position:"before"|"after", caption, full, imgHeight}
- outcome: {images:[...], perRow, position:"before", caption}

## per-step images: solution/research step can have imagesBefore:[files], imagesCaption

## overrides: researchTitle, solutionLabelOverride, hideMeta

## REMAINING 16 to configure (data provided by client):
lostory, korat-future-life, zaowaste, nong-inn, dc-hackathon, stardust-game,
35th-stage-play(Fruitopia), 34th-stage-play(ก่อนแสงแรก), sut-survival-guide,
dsa-video-series, educational-motion, medical-simulation, sut-smart-youth,
the-last-warning, stardust-wish(Multimedia), transmedia, floral-teller(Visual Message)
