// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.mcapturephotography.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.mcapturephotography.com/","title_tag":"Candid Wedding Photography Sydney | McApture Photography","meta_description":"Candid wedding photography in Sydney capturing natural, emotional moments with affordable packages and relaxed coverage across Sydney, Wollongong and Southern Highlands."},{"page_url":"https://www.mcapturephotography.com/packages","title_tag":"Affordable Wedding Photography Sydney | McApture","meta_description":"Explore affordable wedding photography Sydney packages and clear wedding photography pricing with candid coverage tailored to your day across Sydney and surrounding regions."},{"page_url":"https://www.mcapturephotography.com/home","title_tag":"Wedding Photographer Sydney | McApture Photography","meta_description":"Sydney wedding photographer specialising in candid, natural wedding photography and Sydney wedding packages, capturing authentic moments across Sydney and NSW regions."},{"page_url":"https://www.mcapturephotography.com/contact-7","title_tag":"Wedding Photographer Sydney | Contact McApture","meta_description":"Contact your candid wedding photographer Sydney for relaxed, natural coverage and affordable Sydney wedding packages tailored to your special day and budget."},{"page_url":"https://www.mcapturephotography.com/photo-albums","title_tag":"Candid Wedding Photography Sydney | Photo Albums","meta_description":"View wedding photo albums from a candid wedding photographer Sydney capturing natural, emotional moments from diverse weddings across Sydney and NSW regions."},{"page_url":"https://www.mcapturephotography.com/engagement-sessions","title_tag":"Engagement Sessions Sydney | McApture Photography","meta_description":"Engagement sessions Sydney with relaxed, natural photography. Add an engagement shoot to your Sydney wedding packages and capture your love story before the big day."}],"keywords":["Candid Wedding Photography Sydney","Wedding Photographer Sydney","Engagement Sessions Sydney","Affordable Wedding Photography Sydney","Natural Wedding Photography Sydney","Sydney Wedding Packages","Wedding Photography Pricing Sydney","Candid Moments Photography Sydney","Southern Highlands Wedding Photographer","Wollongong Wedding Photographer"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://www.mcapturephotography.com/#professionalservice",
  "name": "McApture Photography",
  "url": "https://www.mcapturephotography.com/",
  "image": [
    "https://static.wixstatic.com/media/893b60_4f6d1d1c38cc412ba005fb01582897ee~mv2.jpg/v1/fit/w_503,h_399,q_90,enc_avif,quality_auto/893b60_4f6d1d1c38cc412ba005fb01582897ee~mv2.jpg",
    "https://static.wixstatic.com/media/893b60_def771a972e9461dae9a83a63f634299~mv2.jpg/v1/fit/w_405,h_291,q_90,enc_avif,quality_auto/893b60_def771a972e9461dae9a83a63f634299~mv2.jpg",
    "https://static.wixstatic.com/media/893b60_441a73684f4049eb8401e401b41f62ab~mv2.jpg/v1/fit/w_290,h_398,q_90,enc_avif,quality_auto/893b60_441a73684f4049eb8401e401b41f62ab~mv2.jpg"
  ],
  "logo": "https://static.wixstatic.com/media/893b60_8192e615e7ae4b22b22014d5a9a58ce2%7Emv2.jpg/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/893b60_8192e615e7ae4b22b22014d5a9a58ce2%7Emv2.jpg",
  "description": "McApture Photography is a candid wedding photography service based in Glen Alpine, NSW, specialising in natural, authentic wedding and engagement photography across Sydney, Wollongong, Southern Highlands, Bowral, Goulburn and Camden.",
  "slogan": "Capturing Love's Authentic Moments",
  "telephone": "+61 450 656 180",
  "email": "info@mcapturephotography.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "4B Vaucluse Place",
    "addressLocality": "Glen Alpine",
    "postalCode": "2560",
    "addressRegion": "NSW",
    "addressCountry": "AU"
  },
  "areaServed": [
    {
      "@type": "City",
      "name": "Sydney"
    },
    {
      "@type": "City",
      "name": "Wollongong"
    },
    {
      "@type": "Place",
      "name": "Southern Highlands"
    },
    {
      "@type": "City",
      "name": "Bowral"
    },
    {
      "@type": "City",
      "name": "Goulburn"
    },
    {
      "@type": "City",
      "name": "Camden"
    }
  ],
  "founder": {
    "@type": "Person",
    "name": "Katie",
    "description": "Katie is a natural, candid wedding photographer and founder of McApture Photography with over 15 years of experience capturing authentic wedding moments."
  },
  "sameAs": [
    "https://www.facebook.com/",
    "https://www.instagram.com/"
  ],
  "serviceType": "Candid wedding photography and engagement photography",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Wedding and Engagement Photography Packages",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "2 Hour Elopement Package",
        "price": "949",
        "priceCurrency": "AUD",
        "description": "2 hours photography coverage with unlimited naturally edited images, online gallery access and high resolution images with no watermark.",
        "url": "https://www.mcapturephotography.com/packages"
      },
      {
        "@type": "Offer",
        "name": "3-Hour Wedding Photography Package",
        "price": "1249",
        "priceCurrency": "AUD",
        "description": "3 hours photography coverage with unlimited naturally edited images, online gallery access and high resolution images with no watermark.",
        "url": "https://www.mcapturephotography.com/packages"
      },
      {
        "@type": "Offer",
        "name": "6-Hour Wedding Photography Package",
        "price": "2249",
        "priceCurrency": "AUD",
        "description": "6 hours photography coverage with unlimited naturally edited images, online gallery access and high resolution images with no watermark.",
        "url": "https://www.mcapturephotography.com/packages"
      },
      {
        "@type": "Offer",
        "name": "8-Hour Wedding Photography Package",
        "price": "2949",
        "priceCurrency": "AUD",
        "description": "8 hours photography coverage with unlimited naturally edited images, online gallery access and high resolution images with no watermark.",
        "url": "https://www.mcapturephotography.com/packages"
      },
      {
        "@type": "Offer",
        "name": "Engagement Photography Session Add-on",
        "price": "449",
        "priceCurrency": "AUD",
        "description": "Relaxed engagement photography session that can be added to any wedding photography package.",
        "url": "https://www.mcapturephotography.com/engagement-sessions"
      }
    ]
  },
  "review": [
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Emma Ferguson"
      },
      "reviewBody": "Katie is nothing short of exceptional at her craft! From start to finish she has been attentive, efficient and made the photography side of our wedding day a breeze. The gallery we have received back has blown us away and was exactly what we were after. There are so many beautiful candid shots that captured the emotions of our guests and ourselves on the day and we couldn\u2019t be more in love. If you\u2019re looking for a photographer that knows their stuff (is great with kids) and delivers above and beyond Katie is your woman!"
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Emily Vickers"
      },
      "reviewBody": "Katie was an absolute dream to work with! We couldn\u2019t have asked for a more easygoing and wonderful person to capture our special day. Our engagement and wedding day photos are amazing and we can\u2019t wait to treasure them forever. Couldn\u2019t recommend her more!"
    },
    {
      "@type": "Review",
      "author": {
        "@type": "Person",
        "name": "Kaisha Bogdonic"
      },
      "reviewBody": "We couldn\u2019t be happier with our experience! Katie was absolutely amazing! She was so easy to work with from start to finish, making us feel comfortable and relaxed on such an important day. She captured every special moment beautifully, and the photos are nothing short of stunning. We\u2019re so grateful to have these memories to treasure forever. Highly recommend!"
    }
  ],
  "hasPart": [
    {
      "@type": "WebPage",
      "@id": "https://www.mcapturephotography.com/packages",
      "url": "https://www.mcapturephotography.com/packages",
      "name": "Packages & Pricing",
      "description": "Affordable wedding photography packages including elopements, short coverage and full-day wedding photography in Sydney and across NSW."
    },
    {
      "@type": "WebPage",
      "@id": "https://www.mcapturephotography.com/contact-7",
      "url": "https://www.mcapturephotography.com/contact-7",
      "name": "Contact McApture Photography",
      "description": "Contact McApture Photography, a natural candid wedding photographer based in Glen Alpine, NSW, to discuss your wedding or engagement photography."
    },
    {
      "@type": "WebPage",
      "@id": "https://www.mcapturephotography.com/photo-albums",
      "url": "https://www.mcapturephotography.com/photo-albums",
      "name": "Photo Albums",
      "description": "Wedding photo albums from McApture Photography, showcasing different wedding styles and cultural celebrations."
    },
    {
      "@type": "WebPage",
      "@id": "https://www.mcapturephotography.com/engagement-sessions",
      "url": "https://www.mcapturephotography.com/engagement-sessions",
      "name": "Engagement Sessions",
      "description": "Engagement photography sessions by McApture Photography designed to capture the connection between couples before their wedding day."
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
