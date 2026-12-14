async function loadRanking() {
  const list = document.getElementById("ranking-list");
  const count = document.getElementById("entry-count");
  const updated = document.getElementById("last-updated");
  document.getElementById("year").textContent = new Date().getFullYear();

  try {
    const response = await fetch("./data/people.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`Could not load data/people.json (HTTP ${response.status}).`);
    const data = await response.json();

    if (!Array.isArray(data.people)) throw new Error('The JSON file needs a "people" array.');
    const people = [...data.people].sort((a, b) => Number(a.rank) - Number(b.rank));
    count.textContent = people.length;
    updated.textContent = data.lastUpdated || "RANKING DATA LOADED";
    list.replaceChildren();

    if (people.length === 0) {
      list.innerHTML = '<div class="loading-card">No one has been ranked yet. Add people in data/people.json.</div>';
      return;
    }

    people.forEach((person, index) => {
      const card = document.createElement("article");
      card.className = "rank-card";
      card.style.animationDelay = `${Math.min(index * 65, 500)}ms`;

      const rank = document.createElement("div");
      rank.className = "rank-number";
      rank.textContent = `#${person.rank ?? index + 1}`;

      const imageWrap = document.createElement("div");
      const image = document.createElement("img");
      image.className = "person-image";
      image.src = person.image || "";
      image.alt = person.name ? `${person.name}'s photo` : "Ranked person's photo";
      image.loading = "lazy";
      image.onerror = () => {
        const placeholder = document.createElement("div");
        placeholder.className = "image-placeholder";
        placeholder.textContent = (person.name || "?").trim().charAt(0).toUpperCase();
        placeholder.setAttribute("aria-label", "Image not uploaded yet");
        image.replaceWith(placeholder);
      };
      imageWrap.appendChild(image);

      const info = document.createElement("div");
      info.className = "person-info";
      const name = document.createElement("h3");
      name.className = "person-name";
      name.textContent = person.name || "Unnamed person";
      const description = document.createElement("p");
      description.className = "person-description";
      description.textContent = person.description || "No description yet.";
      info.append(name, description);

      const tag = document.createElement("span");
      tag.className = "rank-tag";
      tag.textContent = index === 0 ? "TOP OF THE BOTTOM" : `POSITION ${person.rank ?? index + 1}`;

      card.append(rank, imageWrap, info, tag);
      list.appendChild(card);
    });
  } catch (error) {
    list.innerHTML = "";
    const message = document.createElement("div");
    message.className = "error-card";
    message.textContent = `Leaderboard couldn't load: ${error.message} Check that data/people.json exists and contains valid JSON.`;
    list.appendChild(message);
    count.textContent = "—";
    updated.textContent = "DATA ERROR";
  }
}

loadRanking();
