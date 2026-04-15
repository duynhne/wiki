"use client";

import type { RefObject } from "react";
import { useEffect } from "react";

function switchTab(root: HTMLElement, tab: "insert" | "update" | "delete") {
  root.querySelectorAll(".op-panel").forEach((p) => p.classList.remove("active"));
  root.querySelectorAll(".op-tab").forEach((t) => {
    t.classList.remove("active-insert", "active-update", "active-delete");
  });
  const panel = root.querySelector(`#panel-${tab}`);
  panel?.classList.add("active");
  const activeTab = root.querySelector(`.op-tab[data-tab="${tab}"]`);
  if (tab === "insert") activeTab?.classList.add("active-insert");
  else if (tab === "update") activeTab?.classList.add("active-update");
  else if (tab === "delete") activeTab?.classList.add("active-delete");
  animateSteps(root);
}

function animateSteps(root: HTMLElement) {
  const activePanel = root.querySelector(".op-panel.active");
  if (!activePanel) return;
  const steps = activePanel.querySelectorAll(
    ".flow-step, .flow-note, .flow-critical, .flow-success, .flow-conn"
  );
  steps.forEach((step, i) => {
    const el = step as HTMLElement;
    el.style.opacity = "0";
    el.style.transform = "translateY(15px)";
    setTimeout(() => {
      el.style.transition = "opacity 0.4s ease, transform 0.4s ease";
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }, i * 80);
  });
}

function toggleLayer(header: HTMLElement) {
  const body = header.nextElementSibling as HTMLElement | null;
  body?.classList.toggle("hidden");
  header.classList.toggle("collapsed");
}

function positionTooltip(
  tooltip: HTMLElement,
  e: MouseEvent
) {
  const x = e.clientX + 16;
  const y = e.clientY + 16;
  const rect = tooltip.getBoundingClientRect();
  const maxX = window.innerWidth - rect.width - 10;
  const maxY = window.innerHeight - rect.height - 10;
  tooltip.style.left = `${Math.min(x, maxX)}px`;
  tooltip.style.top = `${Math.min(y, maxY)}px`;
}

export function usePostgresqlArchitectureEffects(rootRef: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mobileMenu = root.querySelector("#mobileMenu");
    const hamburgerBtn = root.querySelector("#hamburgerBtn");
    const scrollTopBtn = root.querySelector("#scrollTopBtn");
    const tooltip = root.querySelector("#tooltip") as HTMLElement | null;
    const ttTitle = root.querySelector("#ttTitle") as HTMLElement | null;
    const ttBody = root.querySelector("#ttBody") as HTMLElement | null;

    const closeMobile = () => {
      mobileMenu?.classList.remove("open");
      if (hamburgerBtn) hamburgerBtn.textContent = "☰";
    };

    const onHamburger = () => {
      mobileMenu?.classList.toggle("open");
      if (hamburgerBtn) {
        hamburgerBtn.textContent = mobileMenu?.classList.contains("open") ? "✕" : "☰";
      }
    };

    hamburgerBtn?.addEventListener("click", onHamburger);

    const onRootClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const tabBtn = t.closest(".op-tab") as HTMLElement | null;
      if (tabBtn?.hasAttribute("data-tab")) {
        const tab = tabBtn.getAttribute("data-tab") as "insert" | "update" | "delete";
        if (tab) switchTab(root, tab);
      }
      const layerHead = t.closest(".layer-header") as HTMLElement | null;
      if (layerHead) toggleLayer(layerHead);
      if (t.closest("#scrollTopBtn") || t.id === "scrollTopBtn") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      if (t.closest("#mobileMenu") && t.closest("a[href^='#']")) {
        closeMobile();
      }
    };
    root.addEventListener("click", onRootClick);

    const sections = root.querySelectorAll("section[id], .hero");
    const navLinksAll = root.querySelectorAll(".nav-links a");

    const onScroll = () => {
      let current = "";
      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop - 100;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute("id") || "hero";
        }
      });
      navLinksAll.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
          link.classList.add("active");
        }
      });
      if (window.scrollY > 400) {
        scrollTopBtn?.classList.add("visible");
      } else {
        scrollTopBtn?.classList.remove("visible");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    root.querySelectorAll(".fade-in-up").forEach((el) => observer.observe(el));

    const tipEls = root.querySelectorAll("[data-tip]");
    const onTipEnter = (e: Event) => {
      const el = e.currentTarget as HTMLElement;
      const title = el.getAttribute("data-tip-title") || "";
      const body = el.getAttribute("data-tip") || "";
      if (ttTitle) {
        ttTitle.textContent = title;
        ttTitle.style.display = title ? "block" : "none";
      }
      if (ttBody) ttBody.textContent = body;
      tooltip?.classList.add("visible");
      if (tooltip && e instanceof MouseEvent) positionTooltip(tooltip, e);
    };
    const onTipMove = (e: Event) => {
      if (tooltip && e instanceof MouseEvent) positionTooltip(tooltip, e);
    };
    const onTipLeave = () => {
      tooltip?.classList.remove("visible");
    };
    tipEls.forEach((el) => {
      el.addEventListener("mouseenter", onTipEnter);
      el.addEventListener("mousemove", onTipMove);
      el.addEventListener("mouseleave", onTipLeave);
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "1") switchTab(root, "insert");
      else if (e.key === "2") switchTab(root, "update");
      else if (e.key === "3") switchTab(root, "delete");
    };
    window.addEventListener("keydown", onKey);

    const t = window.setTimeout(() => animateSteps(root), 300);

    return () => {
      window.clearTimeout(t);
      hamburgerBtn?.removeEventListener("click", onHamburger);
      root.removeEventListener("click", onRootClick);
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
      tipEls.forEach((el) => {
        el.removeEventListener("mouseenter", onTipEnter);
        el.removeEventListener("mousemove", onTipMove);
        el.removeEventListener("mouseleave", onTipLeave);
      });
      window.removeEventListener("keydown", onKey);
    };
  }, [rootRef]);
}
