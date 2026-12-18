(function () {
  "use strict";

  const data = window.anniversaryData;

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  function setText(selector, value) {
    const element = $(selector);
    if (element && typeof value === "string") element.textContent = value;
  }

  function initializeContent() {
    setText("#specialDate", data.beginning.dateLabel);
    setText("#beginningText", data.beginning.text);
    setText("#beginningQuote", data.beginning.quote);
    setText("#beginningAnecdote", data.beginning.anecdote);
    setText("#finalTitle", data.finalQuestion);
    setText("#finalPromise", data.finalPromise);
    setText(".finale__card .finale__actions #chooseReply", data.finalReplyLabel);
    $("footer p").textContent = data.finalClosing;
  }

  function calculateDuration(startDate, now = new Date()) {
    const start = new Date(`${startDate}T00:00:00`);
    if (Number.isNaN(start.getTime()) || now < start) return { years: 0, months: 0, days: 0 };

    let elapsedMonths =
      (now.getFullYear() - start.getFullYear()) * 12 +
      (now.getMonth() - start.getMonth());

    function addMonths(monthCount) {
      const target = new Date(start.getFullYear(), start.getMonth() + monthCount, 1);
      const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
      return new Date(target.getFullYear(), target.getMonth(), Math.min(start.getDate(), lastDay));
    }

    let anniversary = addMonths(elapsedMonths);
    if (anniversary > now) {
      elapsedMonths -= 1;
      anniversary = addMonths(elapsedMonths);
    }

    const todayUtc = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    const anniversaryUtc = Date.UTC(
      anniversary.getFullYear(),
      anniversary.getMonth(),
      anniversary.getDate()
    );
    const days = Math.floor((todayUtc - anniversaryUtc) / 86400000);
    const years = Math.floor(elapsedMonths / 12);
    const months = elapsedMonths % 12;
    return { years, months, days };
  }

  function updateCounter() {
    const now = new Date();
    const duration = calculateDuration(data.startDate, now);
    setText("#counterYears", String(duration.years));
    setText("#counterMonths", String(duration.months));
    setText("#counterDays", String(duration.days));
    setText("#anniversaryNumber", String(duration.years * 12 + duration.months));

    const start = new Date(`${data.startDate}T00:00:00`);
    let elapsedSeconds = Number.isNaN(start.getTime()) || now < start
      ? 0
      : Math.floor((now.getTime() - start.getTime()) / 1000);
    const hours = Math.floor(elapsedSeconds / 3600) % 24;
    elapsedSeconds %= 3600;
    const minutes = Math.floor(elapsedSeconds / 60);
    const seconds = elapsedSeconds % 60;
    setText("#counterHours", String(hours).padStart(2, "0"));
    setText("#counterMinutes", String(minutes).padStart(2, "0"));
    setText("#counterSeconds", String(seconds).padStart(2, "0"));
  }

  function createPlaceholder(label, path) {
    const placeholder = document.createElement("div");
    placeholder.className = "photo-placeholder";
    placeholder.setAttribute("role", "img");
    placeholder.setAttribute("aria-label", `${label} pendiente de agregar`);
    placeholder.innerHTML = `<span>${label}</span><small>${path}</small>`;
    return placeholder;
  }

  function resolveImageFrame(frame) {
    const path = frame.dataset.photo;
    const label = frame.dataset.label || "Fotografía";
    const image = new Image();
    image.loading = "lazy";
    image.alt = label;
    image.addEventListener("load", () => {
      frame.replaceChildren(image);
    }, { once: true });
    image.addEventListener("error", () => {
      if (frame.hasAttribute("data-preserve-placeholder")) {
        frame.replaceChildren(createPlaceholder(`${label} pendiente de agregar`, path));
        return;
      }
      const photoCard = frame.closest(".memory-card, .reason-card, .polaroid");
      if (photoCard) photoCard.remove();
      else frame.remove();
    }, { once: true });
    // Insert the lazy image into the document before setting its source.
    // A detached lazy image may never start loading, so its load handler
    // would never get the chance to insert it into the frame.
    frame.replaceChildren(image);
    image.src = `${path}?v=${Date.now()}`;
  }

  function initializeFixedImages() {
    $$(".photo-frame").forEach(resolveImageFrame);
  }

  function buildMemoryGallery() {
    const grid = $("#memoryGrid");
    const photos = data.photos;

    photos.forEach((photo, index) => {
      const figure = document.createElement("figure");
      figure.className = "memory-card memory-card--photo";
      figure.dataset.galleryIndex = String(index);

      const media = document.createElement("div");
      media.className = "memory-card__media";
      const frame = document.createElement("div");
      frame.className = "photo-frame";
      frame.dataset.photo = photo.src;
      frame.dataset.label = photo.description || `Recuerdo ${index + 1}`;
      frame.appendChild(createPlaceholder(photo.description || "Recuerdo", photo.src));
      media.appendChild(frame);

      const caption = document.createElement("figcaption");
      const date = document.createElement("span");
      date.textContent = photo.date || `Recuerdo ${String(index + 1).padStart(2, "0")}`;
      const description = document.createElement("p");
      description.textContent = photo.description || "";
      caption.append(date, description);
      figure.append(media, caption);
      figure.addEventListener("click", () => openMediaModal("photo", index));
      figure.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openMediaModal("photo", index);
        }
      });
      figure.tabIndex = 0;
      figure.setAttribute("role", "button");
      figure.setAttribute("aria-label", `Ampliar ${photo.description || "recuerdo"}`);
      grid.appendChild(figure);
      resolveImageFrame(frame);
    });

  }

  function initializeMemoryAlbum() {
    const grid = $("#memoryGrid");
    const previous = $("#memoriesPrev");
    const next = $("#memoriesNext");
    const page = $("#memoriesPage");
    let currentIndex = 0;

    function updateAlbumControls() {
      const cards = $$(".memory-card", grid);
      if (!cards.length) {
        currentIndex = 0;
        page.textContent = "00 / 00";
        previous.disabled = true;
        next.disabled = true;
        return;
      }
      const gridLeft = grid.getBoundingClientRect().left;
      currentIndex = cards.reduce((closestIndex, card, index) => {
        const closestCard = cards[closestIndex];
        return Math.abs(card.getBoundingClientRect().left - gridLeft) < Math.abs(closestCard.getBoundingClientRect().left - gridLeft)
          ? index
          : closestIndex;
      }, 0);
      page.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
      previous.disabled = currentIndex === 0;
      next.disabled = currentIndex >= cards.length - 1;
    }

    function goToCard(index) {
      const cards = $$(".memory-card", grid);
      if (!cards.length) return;
      const targetIndex = Math.max(0, Math.min(cards.length - 1, index));
      const gridLeft = grid.getBoundingClientRect().left;
      const targetLeft = grid.scrollLeft + cards[targetIndex].getBoundingClientRect().left - gridLeft - 4;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      grid.scrollTo({ left: targetLeft, behavior: reducedMotion ? "auto" : "smooth" });
    }

    previous.addEventListener("click", () => goToCard(currentIndex - 1));
    next.addEventListener("click", () => goToCard(currentIndex + 1));
    grid.addEventListener("scroll", updateAlbumControls, { passive: true });
    window.addEventListener("resize", updateAlbumControls);
    updateAlbumControls();
  }

  function buildReasons() {
    const grid = $("#reasonsGrid");
    data.reasons.forEach((reason, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "reason-card";
      button.setAttribute("aria-expanded", "false");
      const imagePath = reason.image || `assets/images/razones/razon-${String(index + 1).padStart(2, "0")}.jpg`;
      const front = document.createElement("span");
      front.className = "reason-card__front";
      const media = document.createElement("span");
      media.className = "reason-card__media photo-frame";
      media.dataset.photo = imagePath;
      media.dataset.label = reason.title;
      media.appendChild(createPlaceholder(`Foto: ${reason.title}`, imagePath));
      const heading = document.createElement("span");
      heading.className = "reason-card__heading";
      heading.innerHTML = `<span>${String(index + 1).padStart(2, "0")}</span><strong></strong><i aria-hidden="true">\u2197</i>`;
      heading.querySelector("strong").textContent = reason.title;
      front.append(media, heading);
      const back = document.createElement("span");
      back.className = "reason-card__back";
      back.textContent = reason.message;
      button.append(front, back);
      button.addEventListener("click", () => {
        const expanded = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", String(!expanded));
        button.classList.toggle("is-open", !expanded);
      });
      grid.appendChild(button);
      resolveImageFrame(media);
    });
  }

  function initializeLetter() {
    const card = $("#letterCard");
    card.innerHTML = data.letter.split(/\n\n+/).map((paragraph) => `<p>${paragraph.replace(/\n/g, "<br>")}</p>`).join("");

    $("#envelope").addEventListener("click", (event) => {
      const envelope = event.currentTarget;
      const opening = envelope.getAttribute("aria-expanded") !== "true";
      envelope.setAttribute("aria-expanded", String(opening));
      envelope.classList.toggle("is-open", opening);
      card.hidden = false;
      requestAnimationFrame(() => card.classList.toggle("is-open", opening));
      if (!opening) card.classList.remove("is-open");
    });
  }

  function initializeFinale() {
    const answerKey = "vaniaOlveraReplyLetter";
    const answerInput = $("#personalAnswer");
    const answerForm = $("#answerBox");
    const replyLetter = $("#replyLetter");
    const saveButton = $("#showAnswer");
    let savedReply = null;

    function renderReply() {
      replyLetter.hidden = !savedReply;
      $("#writtenAnswer").textContent = savedReply || "";
    }

    function beginEditing() {
      answerInput.value = savedReply || "";
      answerForm.hidden = false;
      saveButton.textContent = savedReply ? "Actualizar carta" : "Guardar carta";
      $("#cancelAnswerEdit").hidden = false;
      answerInput.focus();
    }

    try {
      savedReply = window.localStorage.getItem(answerKey);
    } catch (error) {
      console.warn("No fue posible leer la carta guardada en este navegador.", error);
    }
    renderReply();

    $("#chooseYes").addEventListener("click", () => {
      answerForm.hidden = true;
      $("#cancelAnswerEdit").hidden = true;
      const promise = $("#finalPromise");
      promise.textContent = data.finalYes;
      promise.hidden = false;
    });

    $("#chooseReply").addEventListener("click", () => {
      beginEditing();
    });

    $("#showAnswer").addEventListener("click", () => {
      const value = answerInput.value.trim();
      if (!value) {
        answerInput.focus();
        return;
      }
      try {
        window.localStorage.setItem(answerKey, value);
        savedReply = value;
        renderReply();
        answerForm.hidden = true;
        $("#cancelAnswerEdit").hidden = true;
      } catch (error) {
        window.alert("No se pudo guardar la carta en este navegador.");
      }
    });

    $("#editAnswer").addEventListener("click", beginEditing);
    $("#cancelAnswerEdit").addEventListener("click", () => {
      answerForm.hidden = true;
      $("#cancelAnswerEdit").hidden = true;
    });
    $("#deleteAnswer").addEventListener("click", () => {
      try {
        window.localStorage.removeItem(answerKey);
        savedReply = null;
        answerInput.value = "";
        renderReply();
        answerForm.hidden = true;
        $("#cancelAnswerEdit").hidden = true;
      } catch (error) {
        window.alert("No se pudo eliminar la carta guardada en este navegador.");
      }
    });
  }

  let mediaItems = [];
  let modalIndex = 0;
  let previousFocus = null;

  function openMediaModal(type, index) {
    const modal = $("#mediaModal");
    const content = $("#modalContent");
    const caption = $("#modalCaption");
    const prev = $("#modalPrev");
    const next = $("#modalNext");
    previousFocus = document.activeElement;

    if (type === "video") {
      const video = data.videos[index];
      content.innerHTML = `<video controls preload="metadata" src="${video.src}"></video>`;
      caption.textContent = video.label;
      prev.hidden = true;
      next.hidden = true;
    } else {
      mediaItems = data.photos;
      modalIndex = index;
      showPhotoModal();
      prev.hidden = mediaItems.length < 2;
      next.hidden = mediaItems.length < 2;
    }
    modal.hidden = false;
    document.body.classList.add("modal-open");
    $("#modalClose").focus();
  }

  function showPhotoModal() {
    const photo = mediaItems[modalIndex];
    if (!photo) return;
    const content = $("#modalContent");
    const caption = $("#modalCaption");
    content.innerHTML = "";
    const image = new Image();
    image.alt = photo.description || "Recuerdo";
    image.addEventListener("load", () => {
      const polaroid = document.createElement("figure");
      polaroid.className = "memory-polaroid";
      const frame = document.createElement("div");
      frame.className = "memory-polaroid__frame";
      frame.appendChild(image);
      const label = document.createElement("figcaption");
      label.textContent = [photo.date, photo.description].filter(Boolean).join(" · ");
      polaroid.append(frame, label);
      content.replaceChildren(polaroid);
      caption.textContent = "";
    }, { once: true });
    image.addEventListener("error", () => content.appendChild(createPlaceholder(photo.description || "Recuerdo", photo.src)), { once: true });
    image.src = photo.src;
    caption.textContent = `${photo.date ? `${photo.date} — ` : ""}${photo.description || ""}`;
  }

  function closeMediaModal() {
    const modal = $("#mediaModal");
    const video = $("video", modal);
    if (video) {
      video.pause();
      video.removeAttribute("src");
      video.load();
    }
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (previousFocus) previousFocus.focus();
  }

  function initializeModal() {
    $("#modalClose").addEventListener("click", closeMediaModal);
    $("#modalPrev").addEventListener("click", () => {
      modalIndex = (modalIndex - 1 + mediaItems.length) % mediaItems.length;
      showPhotoModal();
    });
    $("#modalNext").addEventListener("click", () => {
      modalIndex = (modalIndex + 1) % mediaItems.length;
      showPhotoModal();
    });
    $("#mediaModal").addEventListener("click", (event) => {
      if (event.target === event.currentTarget) closeMediaModal();
    });
    document.addEventListener("keydown", (event) => {
      if ($("#mediaModal").hidden) return;
      if (event.key === "Escape") closeMediaModal();
      if (event.key === "ArrowLeft" && !$("video", $("#mediaModal"))) {
        modalIndex = (modalIndex - 1 + mediaItems.length) % mediaItems.length;
        showPhotoModal();
      }
      if (event.key === "ArrowRight" && !$("video", $("#mediaModal"))) {
        modalIndex = (modalIndex + 1) % mediaItems.length;
        showPhotoModal();
      }
      if (event.key === "Tab") {
        const focusable = $$("button, [href], input, textarea, video[controls]", $("#mediaModal")).filter((element) => !element.hidden);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  function initializeAnimations() {
    const revealElements = $$("[data-reveal]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealElements.forEach((element) => observer.observe(element));
  }

  function initializePageControls() {
    $("#openStory").addEventListener("click", () => {
      $("#comenzo").scrollIntoView({ behavior: "smooth" });
    });

    $("#backToTop").addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    const progress = $("#progressBar");
    const backToTop = $("#backToTop");
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
      progress.style.width = `${Math.min(100, Math.max(0, percent))}%`;
      backToTop.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.7);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  initializeContent();
  updateCounter();
  window.setInterval(updateCounter, 1000);
  initializeFixedImages();
  buildMemoryGallery();
  initializeMemoryAlbum();
  buildReasons();
  initializeLetter();
  initializeFinale();
  initializeModal();
  initializeAnimations();
  initializePageControls();
})();
