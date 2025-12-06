(() => {
  const STORAGE_KEY = "miniQuoteSaver:quotes";

  const form = document.getElementById("quoteForm");
  const input = document.getElementById("quoteInput");
  const list = document.getElementById("quoteList");
  const emptyState = document.getElementById("emptyState");
  const clearBtn = document.getElementById("clearBtn");

  let quotes = loadQuotes();
  renderQuotes();

  form.addEventListener("submit", handleAddQuote);
  clearBtn.addEventListener("click", handleClearAll);
  list.addEventListener("click", handleDeleteFromList);

  function handleAddQuote(event) {
    event.preventDefault();
    const text = input.value.trim();

    if (!text) {
      input.focus();
      return;
    }

    quotes.unshift({
      id: createId(),
      text
    });

    saveQuotes();
    renderQuotes();
    input.value = "";
    input.focus();
  }

  function handleDeleteFromList(event) {
    const button = event.target.closest("button[data-quote-id]");
    if (!button) return;

    const id = button.dataset.quoteId;
    quotes = quotes.filter((quote) => quote.id !== id);
    saveQuotes();
    renderQuotes();
  }

  function handleClearAll() {
    if (quotes.length === 0) return;
    const confirmed = window.confirm("Delete all saved quotes?");
    if (!confirmed) return;

    quotes = [];
    saveQuotes();
    renderQuotes();
  }

  function renderQuotes() {
    list.innerHTML = "";

    if (quotes.length === 0) {
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;

    quotes.forEach((quote) => {
      const item = document.createElement("li");
      item.className = "quote-item";

      const text = document.createElement("blockquote");
      text.className = "quote-text";
      text.textContent = quote.text;

      const actions = document.createElement("div");
      actions.className = "quote-actions";

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "delete-btn";
      delBtn.textContent = "Delete";
      delBtn.dataset.quoteId = quote.id;

      actions.appendChild(delBtn);
      item.append(text, actions);
      list.appendChild(item);
    });
  }

  function saveQuotes() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(quotes));
  }

  function loadQuotes() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.error("Could not load saved quotes", error);
      return [];
    }
  }

  function createId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
  }
})();
