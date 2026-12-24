(function () {
	var header = document.querySelector("[data-header]");
	var toggle = document.querySelector("[data-nav-toggle]");
	var nav = document.getElementById("site-nav");
	var navGroup = document.querySelector(".nav-group");

	function setScrolled() {
		if (header) {
			header.classList.toggle("is-scrolled", window.scrollY > 12);
		}
	}

	setScrolled();
	window.addEventListener("scroll", setScrolled, { passive: true });

	if (toggle && header && nav) {
		toggle.addEventListener("click", function () {
			var open = header.classList.toggle("is-open");
			toggle.setAttribute("aria-expanded", open ? "true" : "false");
		});

		nav.querySelectorAll("a").forEach(function (link) {
			link.addEventListener("click", function () {
				header.classList.remove("is-open");
				toggle.setAttribute("aria-expanded", "false");
			});
		});
	}

	if (navGroup) {
		document.addEventListener("click", function (event) {
			if (navGroup.open && !navGroup.contains(event.target)) {
				navGroup.open = false;
			}
		});
		document.addEventListener("keydown", function (event) {
			if (event.key === "Escape" && navGroup.open) {
				navGroup.open = false;
			}
		});
	}

	var pedestals = document.querySelectorAll("[data-champion]");
	var detailTitle = document.querySelector("[data-champion-title]");
	var detailDesc = document.querySelector("[data-champion-desc]");

	pedestals.forEach(function (btn) {
		btn.addEventListener("click", function () {
			pedestals.forEach(function (p) {
				p.classList.remove("is-active");
				p.setAttribute("aria-pressed", "false");
			});
			btn.classList.add("is-active");
			btn.setAttribute("aria-pressed", "true");
			if (detailTitle) {
				detailTitle.textContent = btn.dataset.role + " · " + btn.dataset.spec;
			}
			if (detailDesc) {
				detailDesc.textContent = btn.dataset.desc;
			}
		});
	});

	var featureImg = document.querySelector("[data-gallery-img]");
	var featureCaption = document.querySelector("[data-gallery-caption]");
	var thumbs = Array.prototype.slice.call(document.querySelectorAll("[data-gallery-thumb]"));
	var lightbox = document.querySelector("[data-lightbox]");
	var lbImg = document.querySelector("[data-lightbox-img]");
	var lbCaption = document.querySelector("[data-lightbox-caption]");
	var lbClose = document.querySelector("[data-lightbox-close]");
	var lbPrev = document.querySelector("[data-lightbox-prev]");
	var lbNext = document.querySelector("[data-lightbox-next]");

	var shots = thumbs.map(function (t) {
		return {
			src: t.dataset.src,
			alt: t.dataset.alt,
			caption: t.dataset.caption
		};
	});

	var currentIndex = 0;

	function setShot(index) {
		if (!shots.length) {
			return;
		}
		currentIndex = (index + shots.length) % shots.length;
		var shot = shots[currentIndex];
		if (featureImg) {
			featureImg.src = shot.src;
			featureImg.alt = shot.alt;
		}
		if (featureCaption) {
			featureCaption.textContent = shot.caption;
		}
		thumbs.forEach(function (t, i) {
			t.classList.toggle("is-active", i === currentIndex);
			t.setAttribute("aria-selected", i === currentIndex ? "true" : "false");
		});
	}

	thumbs.forEach(function (thumb, i) {
		thumb.addEventListener("click", function () {
			setShot(i);
		});
	});

	var lightboxItems = [];
	var lbIndex = 0;

	function openLightbox(items, startIndex) {
		if (!lightbox || !lbImg) {
			return;
		}
		lightboxItems = items;
		lbIndex = (startIndex + items.length) % items.length;
		renderLightbox();
		lightbox.hidden = false;
		document.body.style.overflow = "hidden";
		if (lbClose) {
			lbClose.focus();
		}
	}

	function renderLightbox() {
		var item = lightboxItems[lbIndex];
		if (!item || !lbImg) {
			return;
		}
		lbImg.src = item.src;
		lbImg.alt = item.alt || "";
		if (lbCaption) {
			lbCaption.textContent = item.caption || "";
		}
	}

	function closeLightbox() {
		if (!lightbox) {
			return;
		}
		lightbox.hidden = true;
		document.body.style.overflow = "";
	}

	var galleryOpen = document.querySelector("[data-gallery-open]");
	if (galleryOpen) {
		galleryOpen.addEventListener("click", function () {
			openLightbox(shots, currentIndex);
		});
	}

	var combatOpen = document.querySelector("[data-lightbox-single]");
	if (combatOpen) {
		combatOpen.addEventListener("click", function () {
			var single = {
				src: combatOpen.dataset.src,
				alt: combatOpen.dataset.alt,
				caption: combatOpen.dataset.caption
			};
			openLightbox([single].concat(shots), 0);
		});
	}

	if (lbClose) {
		lbClose.addEventListener("click", closeLightbox);
	}
	if (lbPrev) {
		lbPrev.addEventListener("click", function () {
			lbIndex = (lbIndex - 1 + lightboxItems.length) % lightboxItems.length;
			renderLightbox();
		});
	}
	if (lbNext) {
		lbNext.addEventListener("click", function () {
			lbIndex = (lbIndex + 1) % lightboxItems.length;
			renderLightbox();
		});
	}
	if (lightbox) {
		lightbox.addEventListener("click", function (event) {
			if (event.target === lightbox) {
				closeLightbox();
			}
		});
	}

	document.addEventListener("keydown", function (event) {
		if (!lightbox || lightbox.hidden) {
			return;
		}
		if (event.key === "Escape") {
			closeLightbox();
		} else if (event.key === "ArrowLeft" && lightboxItems.length > 1) {
			lbIndex = (lbIndex - 1 + lightboxItems.length) % lightboxItems.length;
			renderLightbox();
		} else if (event.key === "ArrowRight" && lightboxItems.length > 1) {
			lbIndex = (lbIndex + 1) % lightboxItems.length;
			renderLightbox();
		}
	});
})();
