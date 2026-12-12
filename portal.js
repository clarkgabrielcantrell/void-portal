(() => {
  const targetUrl = "https://" + "web-v2-9go" + ".pages.dev";
  const win = window.open("about:blank", "_blank");

  if (!win) {
    alert("Pop-up blocked! Click the pop-up icon in your Chromebook address bar and select 'Always allow', then refresh.");
    return;
  }

  win.document.title = "My Drive - Google Drive";
  const link = win.document.createElement("link");
  link.rel = "icon";
  link.href = "https://gstatic.com";
  win.document.head.appendChild(link);

  const iframe = win.document.createElement("iframe");
  iframe.src = targetUrl;
  iframe.style.cssText = "position:fixed; inset:0; width:100vw; height:100vh; border:none; margin:0; padding:0;";
  win.document.body.style.margin = "0";
  win.document.body.appendChild(iframe);

  window.location.replace("https://google.com");
})();
