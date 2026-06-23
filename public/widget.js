/**
 * open-therapy-chatbot — embeddable widget
 *
 * Drop this into any website with a single <script> tag:
 *
 *   <script
 *     src="https://YOUR-DEPLOYMENT/widget.js"
 *     data-api="https://YOUR-DEPLOYMENT"
 *     data-accent="#2f6f6a"
 *     data-title="Anchor Psychotherapy"
 *     defer></script>
 *
 * It renders a floating chat button + panel inside a Shadow DOM, so the host
 * site's CSS can never leak in or out. No frameworks, no build step.
 */
(function () {
  "use strict";

  // ── Resolve config from the <script> tag's data-* attributes ──────────────
  var script =
    document.currentScript ||
    (function () {
      var s = document.getElementsByTagName("script");
      return s[s.length - 1];
    })();

  var API_BASE = (script && script.getAttribute("data-api")) || "";
  // If no data-api is given, assume the widget is served from the same origin.
  if (!API_BASE) {
    try {
      API_BASE = new URL(script.src).origin;
    } catch (e) {
      API_BASE = "";
    }
  }
  API_BASE = API_BASE.replace(/\/+$/, "");

  var ACCENT = (script && script.getAttribute("data-accent")) || "#2f6f6a";
  var TITLE = (script && script.getAttribute("data-title")) || "Chat with us";
  var POSITION = (script && script.getAttribute("data-position")) || "right"; // right | left

  // ── State ─────────────────────────────────────────────────────────────────
  var messages = []; // {role, content}
  var open = false;
  var sending = false;
  var greeting =
    "Hi! I'm a virtual assistant here to help with questions about our practice, what to expect in therapy, and how to get started. How can I help today?";

  // ── Build the UI inside a Shadow DOM ──────────────────────────────────────
  var host = document.createElement("div");
  host.setAttribute("id", "otc-widget-root");
  document.body.appendChild(host);
  var root = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;

  var style = document.createElement("style");
  style.textContent = [
    ":host, * { box-sizing: border-box; }",
    ".otc-launcher{position:fixed;bottom:20px;" +
      (POSITION === "left" ? "left:20px;" : "right:20px;") +
      "z-index:2147483000;width:60px;height:60px;border-radius:50%;border:none;cursor:pointer;" +
      "background:" +
      ACCENT +
      ";color:#fff;box-shadow:0 6px 24px rgba(0,0,0,.22);display:flex;align-items:center;justify-content:center;transition:transform .15s ease,box-shadow .15s ease;}",
    ".otc-launcher:hover{transform:translateY(-2px);box-shadow:0 10px 28px rgba(0,0,0,.28);}",
    ".otc-launcher svg{width:28px;height:28px;}",
    ".otc-panel{position:fixed;bottom:92px;" +
      (POSITION === "left" ? "left:20px;" : "right:20px;") +
      "z-index:2147483000;width:380px;max-width:calc(100vw - 32px);height:560px;max-height:calc(100vh - 120px);" +
      "background:#fff;border-radius:16px;box-shadow:0 12px 48px rgba(0,0,0,.24);display:flex;flex-direction:column;overflow:hidden;" +
      "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;opacity:0;transform:translateY(12px) scale(.98);pointer-events:none;transition:opacity .18s ease,transform .18s ease;}",
    ".otc-panel.otc-open{opacity:1;transform:none;pointer-events:auto;}",
    ".otc-header{background:" +
      ACCENT +
      ";color:#fff;padding:16px 18px;display:flex;align-items:center;gap:10px;}",
    ".otc-header h3{margin:0;font-size:15px;font-weight:600;line-height:1.2;}",
    ".otc-header .otc-sub{font-size:12px;opacity:.85;margin-top:2px;}",
    ".otc-close{margin-left:auto;background:transparent;border:none;color:#fff;cursor:pointer;font-size:22px;line-height:1;opacity:.85;padding:2px 6px;}",
    ".otc-close:hover{opacity:1;}",
    ".otc-body{flex:1;overflow-y:auto;padding:16px;background:#f7f8f9;display:flex;flex-direction:column;gap:10px;}",
    ".otc-msg{max-width:85%;padding:10px 13px;border-radius:14px;font-size:14px;line-height:1.45;white-space:pre-wrap;word-wrap:break-word;}",
    ".otc-msg.otc-bot{align-self:flex-start;background:#fff;color:#1f2a2e;border:1px solid #e6e9eb;border-bottom-left-radius:4px;}",
    ".otc-msg.otc-user{align-self:flex-end;background:" +
      ACCENT +
      ";color:#fff;border-bottom-right-radius:4px;}",
    ".otc-msg a{color:inherit;text-decoration:underline;}",
    ".otc-typing{align-self:flex-start;display:flex;gap:4px;padding:12px 14px;background:#fff;border:1px solid #e6e9eb;border-radius:14px;border-bottom-left-radius:4px;}",
    ".otc-typing span{width:7px;height:7px;border-radius:50%;background:#b3bcc1;animation:otc-bounce 1.2s infinite ease-in-out;}",
    ".otc-typing span:nth-child(2){animation-delay:.15s;}",
    ".otc-typing span:nth-child(3){animation-delay:.3s;}",
    "@keyframes otc-bounce{0%,60%,100%{transform:translateY(0);opacity:.6;}30%{transform:translateY(-5px);opacity:1;}}",
    ".otc-footer{border-top:1px solid #e6e9eb;background:#fff;padding:10px;}",
    ".otc-inputrow{display:flex;gap:8px;align-items:flex-end;}",
    ".otc-input{flex:1;resize:none;border:1px solid #d6dadd;border-radius:12px;padding:10px 12px;font-size:14px;font-family:inherit;max-height:120px;line-height:1.4;outline:none;}",
    ".otc-input:focus{border-color:" + ACCENT + ";}",
    ".otc-send{border:none;background:" +
      ACCENT +
      ";color:#fff;border-radius:12px;width:40px;height:40px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex:0 0 auto;}",
    ".otc-send:disabled{opacity:.5;cursor:not-allowed;}",
    ".otc-send svg{width:18px;height:18px;}",
    ".otc-disclaimer{font-size:10.5px;color:#8a949a;text-align:center;margin-top:7px;line-height:1.35;}",
  ].join("");
  root.appendChild(style);

  var container = document.createElement("div");
  container.innerHTML =
    '<button class="otc-launcher" aria-label="Open chat">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>' +
    "</button>" +
    '<div class="otc-panel" role="dialog" aria-label="Chat">' +
    '<div class="otc-header"><div><h3>' +
    escapeHtml(TITLE) +
    "</h3><div class=\"otc-sub\">Virtual assistant • not a substitute for therapy</div></div>" +
    '<button class="otc-close" aria-label="Close chat">&times;</button></div>' +
    '<div class="otc-body" id="otc-body"></div>' +
    '<div class="otc-footer">' +
    '<div class="otc-inputrow">' +
    '<textarea class="otc-input" id="otc-input" rows="1" placeholder="Type your message…"></textarea>' +
    '<button class="otc-send" id="otc-send" aria-label="Send">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>' +
    "</button></div>" +
    '<div class="otc-disclaimer">This AI assistant provides general information only and is not therapy, medical advice, or a crisis service. In an emergency call 911 or 988.</div>' +
    "</div></div>";
  root.appendChild(container);

  var launcher = root.querySelector(".otc-launcher");
  var panel = root.querySelector(".otc-panel");
  var closeBtn = root.querySelector(".otc-close");
  var body = root.querySelector("#otc-body");
  var input = root.querySelector("#otc-input");
  var sendBtn = root.querySelector("#otc-send");

  // ── Branding from the backend (optional, best-effort) ─────────────────────
  if (API_BASE) {
    fetch(API_BASE + "/api/practice")
      .then(function (r) {
        return r.ok ? r.json() : null;
      })
      .then(function (info) {
        if (!info) return;
        if (info.practiceName) {
          var h3 = root.querySelector(".otc-header h3");
          if (h3 && TITLE === "Chat with us") h3.textContent = info.practiceName;
        }
        if (info.greeting) greeting = info.greeting;
        // Reset the opening message if the chat hasn't started yet.
        if (messages.length === 0) renderGreetingIfEmpty();
      })
      .catch(function () {});
  }

  // ── Interaction ───────────────────────────────────────────────────────────
  launcher.addEventListener("click", toggle);
  closeBtn.addEventListener("click", toggle);
  sendBtn.addEventListener("click", send);
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  });
  input.addEventListener("input", function () {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 120) + "px";
  });

  function toggle() {
    open = !open;
    panel.classList.toggle("otc-open", open);
    if (open) {
      renderGreetingIfEmpty();
      setTimeout(function () {
        input.focus();
      }, 50);
    }
  }

  function renderGreetingIfEmpty() {
    if (body.childElementCount === 0) {
      addBubble("bot", greeting);
    }
  }

  function addBubble(who, text) {
    var el = document.createElement("div");
    el.className = "otc-msg " + (who === "user" ? "otc-user" : "otc-bot");
    el.innerHTML = linkify(escapeHtml(text));
    body.appendChild(el);
    body.scrollTop = body.scrollHeight;
    return el;
  }

  function showTyping() {
    var t = document.createElement("div");
    t.className = "otc-typing";
    t.id = "otc-typing";
    t.innerHTML = "<span></span><span></span><span></span>";
    body.appendChild(t);
    body.scrollTop = body.scrollHeight;
  }
  function hideTyping() {
    var t = root.querySelector("#otc-typing");
    if (t) t.remove();
  }

  function send() {
    var text = (input.value || "").trim();
    if (!text || sending) return;
    input.value = "";
    input.style.height = "auto";
    addBubble("user", text);
    messages.push({ role: "user", content: text });
    dispatch();
  }

  function dispatch() {
    sending = true;
    sendBtn.disabled = true;
    showTyping();

    fetch(API_BASE + "/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: messages }),
    })
      .then(function (r) {
        return r.json().then(function (data) {
          return { ok: r.ok, data: data };
        });
      })
      .then(function (res) {
        hideTyping();
        if (res.ok && res.data && res.data.reply) {
          addBubble("bot", res.data.reply);
          messages.push({ role: "assistant", content: res.data.reply });
        } else {
          addBubble(
            "bot",
            (res.data && res.data.error) ||
              "Sorry, I'm having trouble right now. Please try again, or contact the practice directly."
          );
        }
      })
      .catch(function () {
        hideTyping();
        addBubble(
          "bot",
          "Sorry, I couldn't reach the assistant. Please check your connection or contact the practice directly."
        );
      })
      .finally(function () {
        sending = false;
        sendBtn.disabled = false;
        input.focus();
      });
  }

  // ── Helpers ───────────────────────────────────────────────────────────────
  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function linkify(safeHtml) {
    // Turn URLs, emails, and phone numbers (already HTML-escaped) into links.
    return safeHtml
      .replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>')
      .replace(/([a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,})/g, '<a href="mailto:$1">$1</a>')
      .replace(/(\(?\d{3}\)?[\s.\-]\d{3}[\s.\-]\d{4})/g, '<a href="tel:$1">$1</a>');
  }
})();
