const stage = document.querySelector(".stage");
const circle = stage.querySelector(".circle");
const spoken = stage.querySelector(".spoken");
const space = "http://www.w3.org/2000/svg";
const center = 300;
const reach = 46;
const step = 6;

const add = (name, attributes) => {
  const shape = document.createElementNS(space, name);
  Object.entries(attributes).forEach(([key, value]) => shape.setAttribute(key, value));
  circle.append(shape);
  return shape;
};

const spot = (radius, turn) => [center + radius * Math.sin(turn), center - radius * Math.cos(turn)];
const letters = ["M-7 14V-14L7 -4L-7 4", "M0 14V-14M-8 -5L0 -14L8 -5", "M-6 14V-14M6 14V-14M-6 -6L6 6", "M-7 -14L7 0L-7 14", "M0 14V-14M-8 -8L8 8", "M-7 14L0 -14L7 14M-4 3H4", "M-6 14V-14L6 -7L-6 0L6 14"];

[284, 232, 208].forEach((r) => add("circle", { class: "ring", cx: center, cy: center, r }));
for (let i = 0; i < 28; i++) {
  const turn = (i / 28) * Math.PI * 2;
  const [x, y] = spot(258, turn);
  add("path", { class: "rune", d: letters[(i * 5) % letters.length], transform: `translate(${x} ${y}) rotate(${(turn * 180) / Math.PI})` });
}

const corners = [0, 2, 4, 1, 3, 0].map((i) => spot(200, (i / 5) * Math.PI * 2));
const line = "M" + corners.map((corner) => corner.join(" ")).join("L");
const guide = add("path", { class: "guide", d: line });
const ink = add("path", { class: "ink", d: line });
const tip = add("circle", { class: "tip", r: 9, cx: corners[0][0], cy: corners[0][1] });
const length = guide.getTotalLength();
let drawn = 0;
let drawing = false;

const show = () => {
  ink.style.strokeDasharray = `${drawn} ${length}`;
  ink.style.visibility = drawn > 0 ? "visible" : "hidden";
  const point = guide.getPointAtLength(drawn);
  tip.setAttribute("cx", point.x);
  tip.setAttribute("cy", point.y);
};

const release = () => {
  drawn = length;
  drawing = false;
  show();
  stage.classList.add("touched", "released");
  const name = document.createElement("b");
  name.textContent = circle.dataset.name;
  spoken.replaceChildren(name, circle.dataset.done);
};

const place = (event) => {
  const box = circle.getBoundingClientRect();
  return [((event.clientX - box.left) / box.width) * 600, ((event.clientY - box.top) / box.height) * 600];
};

const follow = ([x, y]) => {
  let best = drawn;
  let nearest = reach;
  for (let at = drawn; at <= Math.min(length, drawn + 110); at += step) {
    const point = guide.getPointAtLength(at);
    const away = Math.hypot(point.x - x, point.y - y);
    if (away <= nearest) {
      nearest = away;
      best = at;
    }
  }
  drawn = best;
  show();
  if (drawn > length - 16) release();
};

circle.addEventListener("pointerdown", (event) => {
  if (stage.classList.contains("released")) return;
  const [x, y] = place(event);
  const point = guide.getPointAtLength(drawn);
  if (Math.hypot(point.x - x, point.y - y) > reach * 1.4) return;
  drawing = true;
  stage.classList.add("touched");
  circle.setPointerCapture(event.pointerId);
});
circle.addEventListener("pointermove", (event) => {
  if (!drawing) return;
  (event.getCoalescedEvents?.() ?? [event]).forEach((part) => drawing && follow(place(part)));
});
["pointerup", "pointercancel"].forEach((kind) => circle.addEventListener(kind, () => (drawing = false)));
circle.addEventListener("keydown", (event) => {
  if ((event.key !== "Enter" && event.key !== " ") || stage.classList.contains("released")) return;
  event.preventDefault();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return release();
  stage.classList.add("touched");
  const run = () => {
    drawn = Math.min(length, drawn + length / 70);
    show();
    drawn < length ? requestAnimationFrame(run) : release();
  };
  run();
});
show();
