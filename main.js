const API_KEY = "58|LmdLOrSyprVtGgmQR1KWyMMAmaniX9HcJqRYUy6nd617981b";
const CAMERA_SLUG = "14th-line-street-rostov-on-don";

const iframe = document.getElementById("camFrame");
const statusEl = document.getElementById("status");

function setStatus(message) {
  if (!statusEl) return;
  if (!message) {
    statusEl.classList.add("hidden");
  } else {
    statusEl.textContent = message;
    statusEl.classList.remove("hidden");
  }
}

async function loadCamera() {
  try {
    setStatus("Loading camera…");
    const res = await fetch(`https://openwebcamdb.com/api/v1/webcams/${CAMERA_SLUG}`, {
      headers: {
        Authorization: "Bearer " + API_KEY
      }
    });

    if (!res.ok) {
      throw new Error(`Request failed: ${res.status}`);
    }

    const data = await res.json();
    const webcamPage = data?.webcam?.permalink;

    if (!webcamPage) {
      throw new Error("Camera link not available");
    }

    iframe.src = webcamPage;
    iframe.onload = () => setStatus("");
  } catch (err) {
    console.error(err);
    setStatus("Unable to load camera feed.");
  }
}

loadCamera();