const el = document.querySelector("#myDiv");

// ── CONTENT ──────────────────────
el.textContent = "New text"; // text only
el.innerHTML = "<b>Bold!</b>"; // with HTML
console.log(el.textContent); // read it

// ── ATTRIBUTES ───────────────────
el.setAttribute("data-id", "42");
el.getAttribute("data-id"); // "42"
el.removeAttribute("data-id");

// ── CLASSES ──────────────────────
el.classList.add("active"); // add class
el.classList.remove("active"); // remove
el.classList.toggle("open"); // add/remove
el.classList.contains("active"); // true/false

// ── STYLES ───────────────────────
el.style.color = "#6bffb8";
el.style.display = "none"; // hide it
el.style.display = "block"; // show it
el.style.transform = "scale(1.1)";

// ── CREATING NEW ELEMENTS ────────
const newDiv = document.createElement("div");
newDiv.textContent = "I was made by JS!";
newDiv.classList.add("card");
document.body.appendChild(newDiv); 