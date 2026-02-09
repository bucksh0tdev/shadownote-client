export async function getFingerprint() {
  const data = {};

  data.userAgent = navigator.userAgent || null;
  data.language = navigator.language || null;
  data.languages = navigator.languages || null;
  data.platform = navigator.platform || null;
  data.cookieEnabled = navigator.cookieEnabled;
  data.doNotTrack = navigator.doNotTrack;
  data.timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || null;

  data.screen = {
    width: window.screen.width,
    height: window.screen.height,
    availWidth: window.screen.availWidth,
    availHeight: window.screen.availHeight,
    colorDepth: window.screen.colorDepth,
    pixelDepth: window.screen.pixelDepth,
    dpr: window.devicePixelRatio,
  };

  data.hardwareConcurrency = navigator.hardwareConcurrency || null;
  data.deviceMemory = navigator.deviceMemory || null;
  data.maxTouchPoints = navigator.maxTouchPoints || 0;

  if (navigator.connection) {
    data.connection = {
      downlink: navigator.connection.downlink,
      effectiveType: navigator.connection.effectiveType,
      rtt: navigator.connection.rtt,
      saveData: navigator.connection.saveData,
    };
  }

  if (navigator.userAgentData) {
    data.userAgentData = {
      brands: navigator.userAgentData.brands,
      mobile: navigator.userAgentData.mobile,
      platform: navigator.userAgentData.platform,
    };
  }

  if (navigator.getBattery) {
    try {
      const battery = await navigator.getBattery();
      data.battery = {
        charging: battery.charging,
        level: battery.level,
        chargingTime: battery.chargingTime,
        dischargingTime: battery.dischargingTime,
      };
    } catch (_) {}
  }

  if (navigator.permissions) {
    try {
      const cam = await navigator.permissions.query({ name: "camera" });
      const mic = await navigator.permissions.query({ name: "microphone" });
      data.permissions = {
        camera: cam.state,
        microphone: mic.state,
      };
    } catch (_) {}
  }

  data.webgl = getWebglInfo();

  data.fonts = detectFonts();

  data.webrtc = await getWebRTCIPs();

  return data;
}

function getWebglInfo() {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl");

    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    return {
      vendor: gl.getParameter(ext.UNMASKED_VENDOR_WEBGL),
      renderer: gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),
    };
  } catch {
    return null;
  }
}

function detectFonts() {
  const baseFonts = ["monospace", "sans-serif", "serif"];
  const testFonts = [
    "Arial", "Roboto", "Helvetica", "Courier",
    "Georgia", "Times New Roman", "Verdana",
  ];

  const testString = "mmmmmmmmmmlli";
  const testSize = "72px";

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  const width = {};
  const detected = [];

  baseFonts.forEach(font => {
    ctx.font = `${testSize} ${font}`;
    width[font] = ctx.measureText(testString).width;
  });

  testFonts.forEach(font => {
    baseFonts.forEach(base => {
      ctx.font = `${testSize} '${font}', ${base}`;
      const m = ctx.measureText(testString).width;

      if (m !== width[base]) {
        detected.push(font);
      }
    });
  });

  return detected;
}

async function getWebRTCIPs() {
  return new Promise((resolve) => {
    const ips = [];

    try {
      const pc = new RTCPeerConnection({ iceServers: [] });

      pc.createDataChannel("");
      pc.createOffer().then(offer => pc.setLocalDescription(offer));

      pc.onicecandidate = (event) => {
        if (!event || !event.candidate) {
          resolve(ips);
          return;
        }

        const parts = event.candidate.candidate.split(" ");
        const ip = parts[4];

        if (ip && !ips.includes(ip)) ips.push(ip);
      };
    } catch {
      resolve([]);
    }
  });
}
