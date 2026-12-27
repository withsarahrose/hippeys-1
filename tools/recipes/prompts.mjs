// Writes the photo prompts page: node tools/recipes/prompts.mjs <out.html> <folder with ref-*.jpg>
import { readFileSync, writeFileSync } from "node:fs";
import { CATS, RECIPES } from "./recipes.mjs";

const [out, folder] = process.argv.slice(2);
const FRANK = "Hippey’s franks are thick and plump, reddish-brown with a warm orange tint, with a smooth, slightly shiny natural-looking skin and rounded ends. They look smoked, not bright pink.";
const RING = "Hippey’s ring bologna is about 1½ inches across. Slices have a thin reddish-orange skin and a firm pink-red middle with small, even white flecks. It is not flat pink lunch-meat bologna.";
const REFS = {
    "frank": ["2019_Hippeys_117.jpg", "Summer 2019 photo shoot", "Match the frank’s color, thickness and skin. Use the soft bun as a guide too. Don’t copy the toppings or the paper plate.", FRANK],
    "kabob": ["2019_Hippeys_108.jpg", "Summer 2019 photo shoot", "Match the meat’s color and texture, the wooden skewers and the bright light. Use the vegetables in this prompt, not the ones in the photo.", FRANK],
    "beef-frank": ["All Beef Franks - Package.png", "Product cutouts", "Match the color and thickness of the franks seen through the pack. Don’t show the pack or its label.", "Hippey’s all-beef franks are plump and a deeper red-brown than the original, with a smooth, slightly shiny skin."],
    "jalapeno-frank": ["Jalapeno and Cheese Franks - Package.png", "Product cutouts", "Match the color and thickness of the franks seen through the pack. Don’t show the pack or its label.", FRANK + " This flavor has small green jalapeño flecks and little yellow cheese pockets inside."],
    "ring-slices": ["Ring Bologna Slices - Regular.png", "Product cutouts", "Match the slices exactly: size, pink-red color, white flecks and thin reddish-orange skin. Then cut and cook them as this prompt says.", RING],
    "honey-slices": ["Ring Bologna Slices - Honey.png", "Product cutouts", "Match the slices exactly: size, color, white flecks and thin skin, but cut thinner.", RING],
    "sweet-slices": ["Old Fashioned Sweet Bologna - Sliced Closeup.png", "Product cutouts", "Match the color, grain and size of the slices, but cut much thinner and softly folded.", "Hippey’s sweet bologna is a deep burgundy-red, coarse-ground, smoked bologna with small white flecks and a dark edge. It is not pink."],
    "sticks": ["Smoked Snack Sticks - Package.png", "Product cutouts", "Match the snack sticks’ thickness and dark reddish-brown color. Don’t show the pack or its label."],
};
const LOOK = {
    dogs: ["Three-quarter angle, about 35 degrees above the table, close enough that the food fills about 70% of the frame. The nearest hot dog is sharp from end to end and the background falls softly out of focus.", "A dark, worn wooden table, with the food on a simple black metal tray or plain butcher paper.", "Soft daylight from a window at the left and slightly behind the food, so the frank and toppings glisten. Warm, with real shadows."],
    skillet: ["About 45 degrees above the table. The whole pan or bowl is in the frame, with the front half sharp.", "A dark, worn wooden kitchen table with a folded cream linen towel.", "Warm, soft window light from the left, with a light wisp of real steam. Cozy farmhouse kitchen, not dark or moody."],
    party: ["About 40 degrees above the table. The whole plate is in the frame and the nearest pieces are sharp enough to see their texture.", "A wooden table set for a party, with a cream linen napkin and a few softly blurred plates behind.", "Warm indoor light with a soft window light from the left."],
    boards: ["Slightly above, about 50 degrees, with the front of the food sharp.", "A dark, worn wooden table.", "Soft daylight from the left with gentle shadows. Rich, natural color."],
    breakfast: ["About 50 degrees above the table, with the whole pan or plate in the frame.", "A light, whitewashed wooden table with a folded cream linen towel.", "Bright, clean morning light from a window at the left."],
};
const KIND = { "pigs-in-a-blanket": "party", "slow-cooker-party-franks": "party", "mummy-dogs": "party", "bologna-pinwheels": "party", "bologna-cheese-ball": "party" };

const promptFor = r => {
    const [camera, table, light] = LOOK[KIND[r.slug] ?? r.cats[0]];
    const refs = [r.ref, r.ref2].filter(Boolean).map(k => REFS[k]);
    return `Create a photorealistic food photograph for the recipe page of a family meat company in Lancaster County, Pennsylvania.

REFERENCE PHOTO${refs.length > 1 ? "S" : ""}
${refs.map((ref, i) => `${refs.length > 1 ? `Photo ${i + 1}: ` : "I attached a real photo of our meat. "}${ref[2]}`).join("\n")}

THE DISH: ${r.name}
${r.shot}

THE MEAT
${refs[0][3]} It is the star of the photo, so keep it clearly visible and don’t bury it.

INGREDIENTS IN THE RECIPE
${r.need.join("; ")}.
Show only foods from this list or from the dish description. Don’t add anything else, not even a garnish.

CAMERA
${camera} Looks like a full-frame camera with an 85mm lens at f/4.

SETTING
${table} Only the props named here.

LIGHT AND COLOR
${light} Natural, true-to-life food colors. Cream, warm wood, rust and dark navy fit our brand.

STYLE
A real plate of home cooking that somebody is about to eat: a few crumbs, a drip or an uneven edge are good. Real textures, correct proportions and realistic portions. Not glossy advertising, not plastic-looking, not an illustration.

FORMAT
Landscape, 3:2, high resolution. Keep all the important food inside the middle 80% so it can be cropped to 4:3.

DO NOT INCLUDE
Any text, letters, logo, label, packaging or watermark. No people, hands or faces. No extra, melted-together or misshapen food, and no floating pieces.`;
};

const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const img = key => `data:image/jpeg;base64,${readFileSync(`${folder}/ref-${key}.jpg`).toString("base64")}`;
const groups = CATS.map(([key, name]) => [key, name, RECIPES.filter(r => (r.cats[0] === key))]).filter(g => g[2].length);
const used = Object.keys(REFS);

writeFileSync(out, `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hippey’s recipe photo prompts</title>
<meta name="claude:search" content="Forty copy-and-paste image prompts for Hippey's recipe photos, one per recipe, each with the reference photo to attach and the file name to save as. Tick off each one as it is done.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alfa+Slab+One&family=Rokkitt:wght@400;700&display=swap">
<style>
:root{color-scheme:light;--ink:#0F2240;--rust:#B4500F}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:#F5EEDF;color:#2A2622;font:18px/1.5 Rokkitt,Georgia,serif;overflow-x:clip}
h1,h2,h3{font-family:"Alfa Slab One",Georgia,serif;font-weight:400;color:var(--ink);line-height:1.1;margin:0}
h1{font-size:clamp(32px,6vw,52px)}h2{font-size:30px;margin:48px 0 16px}h3{font-size:22px}
header{background:#EADFC8;padding:40px 20px}main,header>div{max-width:1040px;margin:auto}main{padding:0 20px 60px}
ol{padding-left:22px;max-width:62ch}
.refs{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,220px),1fr));gap:14px}
.refs div,article{background:#fff;border:1px solid #2a262233}
.refs img{display:block;width:100%;height:140px;object-fit:contain;background:#F5EEDF}
.refs p{margin:0;padding:10px 12px;font-size:16px;overflow-wrap:anywhere}
article{margin-bottom:18px;padding:20px}
.row{display:grid;grid-template-columns:110px minmax(0,1fr);gap:18px;align-items:start}
.row img{width:110px;height:90px;object-fit:contain;background:#F5EEDF}
.row p{margin:6px 0;overflow-wrap:anywhere}
pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#F5EEDF;padding:16px;font:16px/1.5 Rokkitt,Georgia,serif;margin:14px 0;max-height:300px;overflow:auto}
button{min-height:46px;padding:8px 22px;border:1px solid var(--rust);background:var(--rust);color:#fff;font:700 18px Rokkitt,Georgia,serif;cursor:pointer}
button:hover{background:var(--ink);border-color:var(--ink)}
label{display:inline-flex;align-items:center;gap:8px;min-height:46px;margin-left:16px;cursor:pointer}input{width:22px;height:22px;accent-color:var(--rust)}
article:has(input:checked){opacity:.6}:focus-visible{outline:3px solid var(--ink);outline-offset:2px}
@media(max-width:520px){.row{grid-template-columns:1fr}label{margin-left:0;display:flex}}
</style></head><body>
<header><div><h1>Recipe photo prompts</h1>
<ol><li>Start a new ChatGPT chat for each photo, so toppings don’t carry over.</li><li>Attach the reference photo named on the recipe.</li><li>Copy the prompt, paste it and send.</li><li>Check the meat against the reference and count the toppings. If one thing is off, ask for that fix only.</li><li>Save it under the file name shown, then send me all the photos together.</li></ol>
<p id="left" role="status"></p></div></header>
<main><h2>Reference photos</h2><div class="refs">${used.map(k => `<div><img src="${img(k)}" alt=""><p><strong>${esc(REFS[k][0])}</strong><br>${REFS[k][1]} zip</p></div>`).join("")}</div>
${groups.map(([, name, list]) => `<h2>${name}</h2>${list.map(r => `<article><div class="row"><img src="${img(r.ref)}" alt=""><div><h3>${esc(r.name)}</h3>
<p>Attach: ${[r.ref, r.ref2].filter(Boolean).map(k => `<strong>${esc(REFS[k][0])}</strong>`).join(" and ")}</p><p>Save as: <strong>${r.slug}.png</strong></p>${r.photo ? "<p>Already has a photo on the site. This one would match the recipe exactly.</p>" : ""}</div></div>
<pre tabindex="0" id="p-${r.slug}">${esc(promptFor(r))}</pre><button type="button" data-copy="p-${r.slug}">Copy prompt</button><label><input type="checkbox" id="d-${r.slug}">Done</label></article>`).join("\n")}`).join("\n")}
</main><script>{
const boxes=[...document.querySelectorAll("input")];let done=[];try{done=JSON.parse(localStorage.getItem("done"))||[]}catch{}
const count=()=>{document.getElementById("left").textContent=boxes.filter(b=>b.checked).length+" of "+boxes.length+" done"};
for(const b of boxes){b.checked=done.includes(b.id);b.addEventListener("change",()=>{count();try{localStorage.setItem("done",JSON.stringify(boxes.filter(x=>x.checked).map(x=>x.id)))}catch{}})}
count();
document.addEventListener("click",async e=>{const b=e.target.closest("[data-copy]");if(!b)return;const p=document.getElementById(b.dataset.copy);
try{await navigator.clipboard.writeText(p.textContent);b.textContent="Copied"}catch{getSelection().selectAllChildren(p);b.textContent="Selected. Now copy it"}
setTimeout(()=>b.textContent="Copy prompt",2500)});
}</script></body></html>`);
console.log(RECIPES.length, "prompts");
