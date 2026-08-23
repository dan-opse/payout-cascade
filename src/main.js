import { formatCents, parseAmount, splitPayout } from "./split.js";

const EDGES = [
  ["total", "investments"],
  ["total", "remainder1"],
  ["remainder1", "business"],
  ["remainder1", "remainder2"],
  ["remainder2", "savings"],
  ["remainder2", "fun"],
];

const input = document.querySelector("#amount");
const tree = document.querySelector(".tree");
const wires = document.querySelector(".wires");
const slots = document.querySelectorAll("[data-slot]");

function render(split) {
  const values = split
    ? {
        total: formatCents(split.total),
        investments: formatCents(split.investments),
        remainder1: formatCents(split.remainder1),
        business: formatCents(split.business),
        remainder2: formatCents(split.remainder2),
        savings: formatCents(split.savings),
        fun: formatCents(split.fun),
      }
    : null;

  tree.dataset.empty = values ? "false" : "true";

  for (const el of slots) {
    const key = el.dataset.slot;
    el.textContent = values ? values[key] : "—";
  }

  requestAnimationFrame(drawWires);
}

function nodeBox(id) {
  return tree.querySelector(`[data-id="${id}"]`);
}

function drawWires() {
  const treeBox = tree.getBoundingClientRect();
  if (treeBox.width === 0) return;

  wires.setAttribute("viewBox", `0 0 ${treeBox.width} ${treeBox.height}`);
  wires.setAttribute("width", String(treeBox.width));
  wires.setAttribute("height", String(treeBox.height));

  const paths = EDGES.map(([fromId, toId]) => {
    const from = nodeBox(fromId).getBoundingClientRect();
    const to = nodeBox(toId).getBoundingClientRect();
    const x1 = from.left + from.width / 2 - treeBox.left;
    const y1 = from.bottom - treeBox.top;
    const x2 = to.left + to.width / 2 - treeBox.left;
    const y2 = to.top - treeBox.top;
    const midY = y1 + (y2 - y1) * 0.55;
    return `<path d="M${x1} ${y1} C${x1} ${midY}, ${x2} ${y1 + 8}, ${x2} ${y2}" />`;
  });

  wires.innerHTML = paths.join("");
}

function onInput() {
  const amount = parseAmount(input.value);
  render(amount == null ? null : splitPayout(amount));
}

input.addEventListener("input", onInput);
input.addEventListener("blur", () => {
  const amount = parseAmount(input.value);
  if (amount == null) return;
  input.value = amount.toFixed(2);
  render(splitPayout(amount));
});

window.addEventListener("resize", drawWires);
new ResizeObserver(drawWires).observe(tree);
document.fonts?.ready?.then(drawWires);

render(null);
