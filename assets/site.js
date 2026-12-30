/* Paste the store links here once the app is live. Buttons then replace "Coming soon" on every page. */
const STORES = {
  ios: "",      // https://apps.apple.com/app/id...
  android: "",  // https://play.google.com/store/apps/details?id=...
};

document.querySelectorAll("[data-stores]").forEach((el) => {
  const links = [["ios", "Get it on the App Store"], ["android", "Get it on Google Play"]].filter(([k]) => STORES[k]);
  if (!links.length) return;
  el.className = "stores";
  el.replaceChildren(...links.map(([k, text]) => Object.assign(document.createElement("a"), { className: "btn light", href: STORES[k], textContent: text })));
});

const dialog = document.querySelector("dialog");
if (dialog) {
  const title = dialog.querySelector("span");
  const openCard = (id, name, details) => {
    // A new frame each time: the card reads the typed details from its frame name.
    const frame = document.createElement("iframe");
    frame.name = JSON.stringify({ app: "invitely", ...details });
    frame.title = name + ", interactive card";
    frame.src = "assets/cards/" + id + ".html";
    title.textContent = name;
    dialog.querySelector("iframe")?.remove();
    dialog.append(frame);
    dialog.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  dialog.querySelector("button").onclick = () => dialog.close();
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  // Removing the frame also stops the card's music.
  dialog.addEventListener("close", () => { dialog.querySelector("iframe")?.remove(); document.documentElement.style.overflow = ""; });

  document.querySelectorAll("[data-card]").forEach((b) => b.addEventListener("click", () => openCard(b.dataset.card, b.dataset.name)));

  const form = document.querySelector("#names-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const pick = form.querySelector("[name=design]:checked");
    openCard(pick.value, pick.dataset.name, { bride: d.get("bride").trim(), groom: d.get("groom").trim(), date: d.get("date") });
  });

  // Gallery: ten designs first, then all; a tradition shows everything it has.
  const items = [...document.querySelectorAll(".grid li")];
  const tabs = [...document.querySelectorAll(".tabs button")];
  const more = document.querySelector(".more");
  const status = document.querySelector("#shown");
  let all = false;
  const show = (group) => {
    let n = 0;
    items.forEach((li, i) => { li.hidden = group === "all" ? !all && i >= 10 : li.dataset.group !== group; if (!li.hidden) n++; });
    tabs.forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.group === group)));
    more.hidden = group !== "all" || all;
    status.textContent = n + " of 30 designs shown";
  };
  tabs.forEach((t) => (t.onclick = () => show(t.dataset.group)));
  more.querySelector("button").onclick = () => { all = true; show("all"); items[10].querySelector("button").focus(); };
  document.querySelector(".tabs").hidden = false;
  show("all");

  // One film at a time.
  const films = [...document.querySelectorAll("video")];
  films.forEach((v) => v.addEventListener("play", () => films.forEach((o) => o !== v && o.pause())));
}
