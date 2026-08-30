"use strict";

import { fetchData, emailInput, FormList } from "./util.js";
import analytics from "./analytics-sdk/Analytics.js";
const element = document.getElementById("display-form");
const formContainer = document.getElementsByClassName("contact-form")[0];

element.addEventListener("click", async () => {
  const isHidden = formContainer.classList.toggle("hidden");

  analytics.trackEvent("FORM_VISIBILITY_TOGGLED", { isHidden });
  analytics.trackEvent("page_view", { isHidden });
  analytics.trackEvent("button_click", { isHidden });
  analytics.trackEvent("product_view", { isHidden });
  analytics.trackEvent("add_to_cart", { isHidden: !isHidden });

  if (isHidden) {
    return;
  }

  const name = await fetchData();

  if (name) {
    const nameElement = document.getElementById("name");
    nameElement.textContent = `Hello, ${name}!`;
  }

  const form = document.createElement("form");

  form.setAttribute("action", "https://formspree.io/f/xayvkwqv");

  form.setAttribute("method", "POST");

  const fieldset = document.createElement("fieldset");
  fieldset.classList.add("form-fieldset");

  const legend = document.createElement("legend");
  legend.classList.add("form-legend");
  legend.textContent = "Contact Me";

  const nameLabel = document.createElement("label");
  nameLabel.setAttribute("for", "name");
  nameLabel.textContent = "Name:";

  const nameInput = document.createElement("input");
  nameInput.setAttribute("type", "text");
  nameInput.setAttribute("name", "name");
  nameInput.setAttribute("id", "name");
  nameInput.setAttribute("required", true);

  const emailLabel = document.createElement("label");
  emailLabel.setAttribute("for", "email");
  emailLabel.textContent = "Email:";

  const messageLabel = document.createElement("label");
  messageLabel.setAttribute("for", "message");
  messageLabel.textContent = "Message:";

  const messageTextarea = document.createElement("textarea");
  messageTextarea.setAttribute("name", "message");
  messageTextarea.setAttribute("id", "message");
  messageTextarea.setAttribute("required", true);
  messageTextarea.setAttribute("rows", "4");

  const submitButton = document.createElement("button");
  submitButton.setAttribute("type", "submit");
  submitButton.textContent = "Send";
  submitButton.classList.add("submit-button");

  // Handle form submission
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    console.log(data);
  });

  fieldset.appendChild(legend);
  fieldset.appendChild(nameLabel);
  fieldset.appendChild(nameInput);
  fieldset.appendChild(emailLabel);
  fieldset.appendChild(emailInput);
  fieldset.appendChild(messageLabel);
  fieldset.appendChild(messageTextarea);
  fieldset.appendChild(submitButton);

  form.appendChild(fieldset);
  formContainer.appendChild(form);
});

// Create another element
const newElement = document.createElement("div");

newElement.style.backgroundColor = "#f0f0f0";
newElement.style.padding = "20px";
newElement.style.borderRadius = "5px";
newElement.style.marginTop = "20px";

formContainer.appendChild(newElement);

console.log("New element created:", formContainer.getAttribute("class"));

console.log(location);
console.log(navigator);

// // ==========================================
// // Configuration
// // ==========================================

// const ITEM_HEIGHT = 50;
// const OVERSCAN = 5;
// const ITEMS_PER_PAGE = 20;

// // ==========================================
// // State
// // ==========================================

// let items = [];
// let page = 1;
// let isLoading = false;
// let hasMore = true;

// // ==========================================
// // DOM Elements
// // ==========================================

// const container = document.querySelector(".container");

// const loadingElement = container.querySelector(".loading");

// const formList = container.querySelector(".form-list");

// // ==========================================
// // Virtual Container
// // ==========================================

// const virtualContainer = document.createElement("div");

// virtualContainer.classList.add("virtual-container");

// formList.appendChild(virtualContainer);

// // ==========================================
// // Render Container
// // ==========================================
// //
// // This contains ONLY the currently visible
// // list items.
// //
// // We keep virtualContainer separate so that
// // clearing the rendered items doesn't remove
// // the sentinel.
// //

// const renderContainer = document.createElement("div");

// renderContainer.classList.add("render-container");

// renderContainer.style.position = "absolute";
// renderContainer.style.top = "0";
// renderContainer.style.left = "0";
// renderContainer.style.right = "0";

// virtualContainer.appendChild(renderContainer);

// // ==========================================
// // Fetch Data
// // ==========================================

// const fetchList = async (start, end) => {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve(FormList(start, end));
//     }, 800);
//   });
// };

// // ==========================================
// // IntersectionObserver
// // ==========================================

// const options = {
//   root: formList,
//   rootMargin: "20px",
//   threshold: 0.5,
// };

// const observer = new IntersectionObserver((entries) => {
//   entries.forEach((entry) => {
//     if (entry.isIntersecting) {
//       console.log("Sentinel is visible. Fetching more items...");
//       observer.unobserve(entry.target);
//       page++;
//       console.log("Current page:", page);
//       handleFetchList();
//     }
//   });
// }, options);

// // ==========================================
// // Create / Update Sentinel
// // ==========================================

// let sentinel = null;

// const updateSentinel = () => {
//   // Remove previous sentinel

//   if (sentinel) {
//     observer.unobserve(sentinel);
//     sentinel.remove();
//     sentinel = null;
//   }

//   // If there aren't enough items,
//   // don't create a sentinel.

//   if (items.length < 5) {
//     return;
//   }

//   // Create new sentinel

//   sentinel = document.createElement("li");
//   sentinel.classList.add("sentinel");
//   sentinel.textContent = "...and more";

//   // Position sentinel 5 items
//   // before the end of the loaded data

//   const sentinelIndex = items.length - 5;

//   sentinel.style.position = "absolute";

//   sentinel.style.top = `${sentinelIndex * ITEM_HEIGHT}px`;

//   sentinel.style.height = `${ITEM_HEIGHT}px`;

//   sentinel.style.left = "0";

//   sentinel.style.right = "0";

//   virtualContainer.appendChild(sentinel);

//   // Start observing

//   observer.observe(sentinel);
// };

// // ==========================================
// // Virtual List Rendering
// // ==========================================

// const renderVirtualList = () => {
//   const scrollTop = formList.scrollTop;

//   const viewportHeight = formList.clientHeight;

//   // ----------------------------------------
//   // Calculate visible range
//   // ----------------------------------------

//   const visibleCount = Math.ceil(viewportHeight / ITEM_HEIGHT);

//   const startIndex = Math.max(
//     0,
//     Math.floor(scrollTop / ITEM_HEIGHT) - OVERSCAN,
//   );

//   const endIndex = Math.min(
//     startIndex + visibleCount + OVERSCAN * 2,

//     items.length,
//   );

//   console.log("Rendering:", startIndex, "→", endIndex);

//   // ----------------------------------------
//   // Set total virtual height
//   // ----------------------------------------

//   virtualContainer.style.height = `${items.length * ITEM_HEIGHT}px`;

//   // ----------------------------------------
//   // Remove only rendered items
//   // ----------------------------------------

//   renderContainer.innerHTML = "";

//   // ----------------------------------------
//   // Render visible items only
//   // ----------------------------------------

//   for (let i = startIndex; i < endIndex; i++) {
//     const listItem = document.createElement("li");

//     listItem.textContent = items[i];

//     listItem.classList.add("form-list-item");

//     listItem.style.position = "absolute";

//     listItem.style.top = `${i * ITEM_HEIGHT}px`;

//     listItem.style.height = `${ITEM_HEIGHT}px`;

//     listItem.style.left = "0";

//     listItem.style.right = "0";

//     renderContainer.appendChild(listItem);
//   }

//   // ----------------------------------------
//   // Update sentinel
//   // ----------------------------------------

//   updateSentinel();
// };

// // ==========================================
// // Fetch Next Page
// // ==========================================

// const handleFetchList = async () => {
//   // Prevent duplicate API requests

//   if (isLoading || !hasMore) {
//     return;
//   }

//   isLoading = true;

//   try {
//     loadingElement.style.display = "block";

//     formList.style.display = "block";

//     // --------------------------------------
//     // Calculate pagination
//     // --------------------------------------

//     const start = (page - 1) * ITEMS_PER_PAGE;

//     const end = page * ITEMS_PER_PAGE;

//     console.log(`Fetching items ${start} → ${end}`);

//     // --------------------------------------
//     // Fetch data
//     // --------------------------------------

//     const list = await fetchList(start, end);

//     // --------------------------------------
//     // Check whether more data exists
//     // --------------------------------------

//     if (!list || list.length === 0) {
//       hasMore = false;

//       return;
//     }

//     // --------------------------------------
//     // Add new items
//     // --------------------------------------

//     items = [...items, ...list];

//     console.log("Total loaded items:", items.length);

//     // --------------------------------------
//     // Render virtual list
//     // --------------------------------------

//     renderVirtualList();
//   } catch (error) {
//     console.error("Error fetching list:", error);
//   } finally {
//     isLoading = false;

//     loadingElement.style.display = "none";
//   }
// };

// // ==========================================
// // Scroll Listener
// // ==========================================
// //
// // IMPORTANT:
// // Add this ONLY ONCE.
// // Don't put this inside handleFetchList().
// //

// formList.addEventListener("scroll", renderVirtualList);

// // ==========================================
// // Initial Load
// // ==========================================

// handleFetchList();

// ==========================================
// Configuration
// ==========================================

const ITEM_HEIGHT = 50;
const OVERSCAN = 5;
const ITEMS_PER_PAGE = 20;
const LOAD_MORE_THRESHOLD = 5;

// ==========================================
// State
// ==========================================

let items = [];
let page = 1;

let isLoading = false;
let hasMore = true;

// ==========================================
// DOM
// ==========================================

const container = document.querySelector(".container");

const loadingElement = container.querySelector(".loading");

const formList = container.querySelector(".form-list");

// ==========================================
// Virtual Container
// ==========================================

const virtualContainer = document.createElement("div");

virtualContainer.classList.add("virtual-container");

virtualContainer.style.position = "relative";

formList.appendChild(virtualContainer);

// ==========================================
// Fake API
// ==========================================

const fetchList = async (start, end) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(FormList(start, end));
    }, 800);
  });
};

// ==========================================
// Render Virtual List
// ==========================================

const renderVirtualList = () => {
  const scrollTop = formList.scrollTop;

  const viewportHeight = formList.clientHeight;

  // ----------------------------------------
  // Calculate visible range
  // ----------------------------------------

  const visibleCount = Math.ceil(viewportHeight / ITEM_HEIGHT);

  const startIndex = Math.max(
    0,

    Math.floor(scrollTop / ITEM_HEIGHT) - OVERSCAN,
  );

  const endIndex = Math.min(
    startIndex + visibleCount + OVERSCAN * 2,

    items.length,
  );

  console.log(`Rendering ${startIndex} → ${endIndex}`);

  // ----------------------------------------
  // Create total virtual height
  // ----------------------------------------

  virtualContainer.style.height = `${items.length * ITEM_HEIGHT}px`;

  // ----------------------------------------
  // Remove currently rendered DOM nodes
  // ----------------------------------------

  virtualContainer.innerHTML = "";

  // ----------------------------------------
  // Render only visible items
  // ----------------------------------------

  for (let i = startIndex; i < endIndex; i++) {
    const listItem = document.createElement("li");

    listItem.textContent = items[i];

    listItem.classList.add("form-list-item");

    listItem.style.position = "absolute";

    listItem.style.top = `${i * ITEM_HEIGHT}px`;

    listItem.style.height = `${ITEM_HEIGHT}px`;

    listItem.style.left = "0";

    listItem.style.right = "0";

    virtualContainer.appendChild(listItem);
  }
};

// ==========================================
// Fetch Next Page
// ==========================================

const handleFetchList = async () => {
  // ----------------------------------------
  // IMPORTANT:
  // Prevent multiple requests
  // ----------------------------------------

  if (isLoading || !hasMore) {
    return;
  }

  isLoading = true;

  loadingElement.style.display = "block";

  try {
    // --------------------------------------
    // Calculate current page range
    // --------------------------------------

    const start = (page - 1) * ITEMS_PER_PAGE;

    const end = page * ITEMS_PER_PAGE;

    console.log(`Fetching page ${page}: ${start} → ${end}`);

    // --------------------------------------
    // Fetch data
    // --------------------------------------

    const list = await fetchList(start, end);

    // --------------------------------------
    // No more data
    // --------------------------------------

    if (!list || list.length === 0) {
      hasMore = false;

      return;
    }

    // --------------------------------------
    // Add new items
    // --------------------------------------

    items.push(...list);

    console.log("Total items:", items.length);

    // --------------------------------------
    // IMPORTANT:
    // Increment page ONLY after successful
    // fetch.
    // --------------------------------------

    page++;

    // --------------------------------------
    // Re-render virtual list
    // --------------------------------------

    renderVirtualList();
  } catch (error) {
    console.error("Error fetching list:", error);
  } finally {
    isLoading = false;

    loadingElement.style.display = "none";
  }
};

// ==========================================
// Scroll Handler
// ==========================================

const handleScroll = () => {
  // ----------------------------------------
  // 1. Update virtualized DOM
  // ----------------------------------------

  renderVirtualList();

  // ----------------------------------------
  // 2. Calculate distance from bottom
  // ----------------------------------------

  const scrollTop = formList.scrollTop;

  const viewportHeight = formList.clientHeight;

  const totalHeight = items.length * ITEM_HEIGHT;

  const distanceFromBottom = totalHeight - (scrollTop + viewportHeight);

  // ----------------------------------------
  // 3. Convert distance into item count
  // ----------------------------------------

  const itemsRemaining = Math.ceil(distanceFromBottom / ITEM_HEIGHT);

  console.log("Items remaining:", itemsRemaining);

  // ----------------------------------------
  // 4. Load next page when we're close
  // ----------------------------------------

  if (itemsRemaining <= LOAD_MORE_THRESHOLD) {
    handleFetchList();
  }
};

// ==========================================
// Throttle scroll listener
// ==========================================

const throttle = (func, limit) => {
  let lastRan = false;

  return function (...args) {
    const context = this;

    if (!lastRan) {
      func.apply(context, args);
      lastRan = true;

      setTimeout(() => {
        lastRan = false;
      }, limit);
    }
  };
};

// ==========================================
// Attach scroll listener ONCE
// ==========================================

formList.addEventListener("scroll", throttle(handleScroll, 100));
// ==========================================
// Initial Load
// ==========================================

handleFetchList();

const worker = new Worker("worker.js");

worker.onmessage = (event) => {
  console.log("Message from worker:", event.data);
};

worker.postMessage("Hello from main thread!");

const controller = new AbortController();

const timeout = setTimeout(() => {
  controller.abort();
}, 100);

try {
  const response = await fetch("https://dummyjson.com/products", {
    signal: controller.signal,
  });
} finally {
  clearTimeout(timeout);
}
