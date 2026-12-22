(function () {
  const loadChatbot = (businessId) => {
    const iframeUrl = `https://app.kalpai.in/business/${businessId}`;

    const mount = () => {
      // Create the chatbot widget container
      const widgetContainer = document.createElement("div");
      widgetContainer.id = "chatbot-widget-container";
      widgetContainer.style.position = "fixed";
      widgetContainer.style.bottom = "20px";
      widgetContainer.style.right = "20px";
      widgetContainer.style.zIndex = "9999";

      // The chat bubble. A real button, so it works with a keyboard and screen readers.
      const chatBubble = document.createElement("button");
      chatBubble.type = "button";
      chatBubble.id = "chatbot-bubble";
      chatBubble.setAttribute("aria-label", "Open chat");
      chatBubble.setAttribute("aria-expanded", "false");
      chatBubble.setAttribute("aria-controls", "chatbot-iframe-container");
      chatBubble.style.width = "60px";
      chatBubble.style.height = "60px";
      chatBubble.style.padding = "0";
      chatBubble.style.border = "none";
      chatBubble.style.backgroundColor = "#007bff";
      chatBubble.style.borderRadius = "50%";
      chatBubble.style.display = "flex";
      chatBubble.style.justifyContent = "center";
      chatBubble.style.alignItems = "center";
      chatBubble.style.cursor = "pointer";
      chatBubble.style.color = "#fff";
      chatBubble.style.fontSize = "24px";
      chatBubble.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.2)";
      chatBubble.innerHTML = "💬";

      // The chat window. Sized to fit small phones, and hidden (not just moved
      // off-screen) while closed so it can't be tabbed into.
      const iframeContainer = document.createElement("div");
      iframeContainer.id = "chatbot-iframe-container";
      iframeContainer.style.position = "fixed";
      iframeContainer.style.bottom = "90px";
      iframeContainer.style.right = "20px";
      iframeContainer.style.width = "min(400px, calc(100vw - 40px))";
      iframeContainer.style.height = "min(600px, calc(100vh - 110px))";
      iframeContainer.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.2)";
      iframeContainer.style.backgroundColor = "#fff";
      iframeContainer.style.borderRadius = "8px";
      iframeContainer.style.overflow = "hidden";
      iframeContainer.style.transform = "translateY(calc(100% + 110px))";
      iframeContainer.style.visibility = "hidden";
      iframeContainer.style.transition = "transform 0.4s ease, visibility 0s linear 0.4s";

      // The iframe is only created the first time the chat is opened. Loading it
      // up front made every page view fetch the chat app (and its cookies), even
      // for visitors who never open the chat.
      let iframe = null;
      const ensureIframe = () => {
        if (iframe) return;
        iframe = document.createElement("iframe");
        iframe.src = iframeUrl;
        iframe.title = "Chat with us";
        iframe.style.width = "100%";
        iframe.style.height = "100%";
        iframe.style.border = "none";
        iframeContainer.appendChild(iframe);
      };

      // Toggle the chatbot on click
      let isOpen = false;
      chatBubble.addEventListener("click", () => {
        isOpen = !isOpen;
        if (isOpen) {
          ensureIframe();
          iframeContainer.style.transition = "transform 0.4s ease, visibility 0s";
          iframeContainer.style.visibility = "visible";
          iframeContainer.style.transform = "translateY(0)";
        } else {
          iframeContainer.style.transition = "transform 0.4s ease, visibility 0s linear 0.4s";
          iframeContainer.style.visibility = "hidden";
          iframeContainer.style.transform = "translateY(calc(100% + 110px))";
        }
        chatBubble.setAttribute("aria-expanded", String(isOpen));
        chatBubble.setAttribute("aria-label", isOpen ? "Close chat" : "Open chat");
      });

      widgetContainer.appendChild(chatBubble);
      widgetContainer.appendChild(iframeContainer);
      document.body.appendChild(widgetContainer);
    };

    // Works whether the script is in <head>, deferred, async or added late.
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mount);
    } else {
      mount();
    }
  };

  const script = document.currentScript;
  const businessId = script && script.getAttribute("data-business-id");

  if (businessId) {
    loadChatbot(businessId);
  } else {
    console.error("Chatbot: No business ID provided.");
  }
})();
