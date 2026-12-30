/*
 * Invitely interactive card kit.
 *
 * Injected into every interactive template, right after the card data
 * (window.__INVITE_DATA__), so a template can rely on `window.Invite`.
 * Works the same inside the app (react-native-webview, or an iframe on the
 * web) and in an exported single HTML file opened in any phone browser.
 * No network access is needed for anything here.
 */
(function () {
  "use strict";

  var raw = (typeof window !== "undefined" && window.__INVITE_DATA__) || {};
  var mode = (typeof window !== "undefined" && window.__INVITE_MODE__) || "export";

  // ---------------------------------------------------------------- utils
  function str(v) {
    return typeof v === "string" ? v.trim() : v == null ? "" : String(v).trim();
  }
  function obj(v) {
    return v && typeof v === "object" && !Array.isArray(v) ? v : {};
  }
  function arr(v) {
    return Array.isArray(v) ? v : [];
  }
  function hex(v) {
    var s = str(v);
    return /^#[0-9a-fA-F]{3}([0-9a-fA-F]{3})?$/.test(s) ? s : "";
  }
  function esc(s) {
    return str(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  function safeUrl(u) {
    var s = str(u);
    if (!s) return "";
    if (/^(https?:|data:image\/|data:audio\/|blob:|file:)/i.test(s)) return s;
    return "";
  }

  // ------------------------------------------------------------ normalise
  function person(p) {
    p = obj(p);
    return { name: str(p.name), father: str(p.father), mother: str(p.mother) };
  }
  var idSeq = 0;
  function event(e) {
    e = obj(e);
    return {
      id: str(e.id) || "ev" + ++idSeq,
      name: str(e.name),
      date: /^\d{4}-\d{2}-\d{2}$/.test(str(e.date)) ? str(e.date) : "",
      time: /^\d{1,2}:\d{2}$/.test(str(e.time)) ? str(e.time) : "",
      venue: str(e.venue),
      address: str(e.address),
      dressCode: str(e.dressCode),
      colors: arr(e.colors).map(hex).filter(Boolean).slice(0, 4),
      note: str(e.note),
    };
  }
  var w = obj(raw.wedding);
  var r = obj(raw.reception);
  var m = obj(raw.music);
  var rs = obj(raw.rsvp);
  var data = {
    version: 1,
    lang: raw.lang === "hinglish" ? "hinglish" : "en",
    bride: person(raw.bride),
    groom: person(raw.groom),
    order: raw.order === "groom-first" ? "groom-first" : "bride-first",
    blessing: str(raw.blessing),
    invitationLine: str(raw.invitationLine),
    closingLine: str(raw.closingLine),
    hashtag: str(raw.hashtag),
    wedding: {
      date: /^\d{4}-\d{2}-\d{2}$/.test(str(w.date)) ? str(w.date) : "",
      time: /^\d{1,2}:\d{2}$/.test(str(w.time)) ? str(w.time) : "",
      venue: str(w.venue),
      address: str(w.address),
      mapsUrl: safeUrl(w.mapsUrl),
      note: str(w.note),
    },
    functions: arr(raw.functions)
      .map(event)
      .filter(function (e) {
        return e.name;
      }),
    reception: {
      enabled: !!r.enabled && !!(str(r.date) || str(r.venue)),
      date: /^\d{4}-\d{2}-\d{2}$/.test(str(r.date)) ? str(r.date) : "",
      time: /^\d{1,2}:\d{2}$/.test(str(r.time)) ? str(r.time) : "",
      venue: str(r.venue),
      address: str(r.address),
      dressCode: str(r.dressCode),
      note: str(r.note),
    },
    photos: arr(raw.photos)
      .map(function (p) {
        p = obj(p);
        return { src: safeUrl(p.src), caption: str(p.caption), place: str(p.place), year: str(p.year) };
      })
      .filter(function (p) {
        return p.src;
      }),
    music: {
      style: ["shehnai", "santoor", "piano", "none"].indexOf(m.style) >= 0 ? m.style : "shehnai",
      src: safeUrl(m.src),
      title: str(m.title),
      link: /^https?:/i.test(str(m.link)) ? str(m.link) : "",
    },
    rsvp: { name: str(rs.name), phone: str(rs.phone) },
  };

  // ------------------------------------------------------------- language
  var STRINGS = {
    en: {
      tapToOpen: "Tap to open",
      openInvitation: "Open invitation",
      saveTheDate: "Save the date",
      pullToReveal: "Pull to reveal",
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
      countdownTitle: "Counting down to forever",
      married: "Just married!",
      addToCalendar: "Add to calendar",
      festivities: "Wedding festivities",
      ourStory: "Our story",
      reception: "Grand reception",
      howToReach: "How to reach",
      getDirections: "Get directions",
      copyAddress: "Copy address",
      copied: "Address copied",
      dressCode: "Dress code",
      venue: "Venue",
      date: "Date",
      time: "Time",
      swipe: "Swipe",
      scroll: "Scroll",
      ourSong: "Our song",
      playMusic: "Play music",
      pauseMusic: "Pause music",
      withLove: "With love",
      sonOf: "Son of",
      daughterOf: "Daughter of",
      togetherWith: "Together with their families",
      requestPleasure: "request the pleasure of your company at the wedding of",
      inviteYou: "You are invited",
      weddingOf: "The wedding of",
      and: "&",
      seeYou: "We can't wait to celebrate with you",
      rsvp: "RSVP",
      callToRsvp: "Call to RSVP",
      bride: "Bride",
      groom: "Groom",
      pheras: "Pheras at",
      wedding: "Wedding",
      onwards: "onwards",
      scrollHint: "Scroll down",
    },
    hinglish: {
      tapToOpen: "Kholne ke liye tap karein",
      openInvitation: "Nimantran kholiye",
      saveTheDate: "Tareekh yaad rakhiye",
      pullToReveal: "Kheenchiye aur dekhiye",
      days: "Din",
      hours: "Ghante",
      minutes: "Minute",
      seconds: "Second",
      countdownTitle: "Shubh ghadi bas aane ko hai",
      married: "Shaadi mubarak!",
      addToCalendar: "Calendar mein jodiye",
      festivities: "Shaadi ke jashn",
      ourStory: "Hamari kahani",
      reception: "Grand reception",
      howToReach: "Kaise pahunchein",
      getDirections: "Raasta dekhiye",
      copyAddress: "Pata copy karein",
      copied: "Pata copy ho gaya",
      dressCode: "Dress code",
      venue: "Sthal",
      date: "Tareekh",
      time: "Samay",
      swipe: "Swipe karein",
      scroll: "Scroll karein",
      ourSong: "Hamara gaana",
      playMusic: "Music chalaiye",
      pauseMusic: "Music rokiye",
      withLove: "Pyaar sahit",
      sonOf: "Suputra",
      daughterOf: "Suputri",
      togetherWith: "Parivaar ke aashirwad ke saath",
      requestPleasure: "aapko saadar aamantrit karte hain, shubh vivaah mein",
      inviteYou: "Aap saadar aamantrit hain",
      weddingOf: "Shubh vivaah",
      and: "&",
      seeYou: "Aapka intezaar rahega",
      rsvp: "RSVP",
      callToRsvp: "Aane ki khabar dijiye",
      bride: "Dulhan",
      groom: "Dulha",
      pheras: "Phere",
      wedding: "Shaadi",
      onwards: "se",
      scrollHint: "Neeche scroll karein",
    },
  };
  function t(key) {
    var table = STRINGS[data.lang] || STRINGS.en;
    return table[key] != null ? table[key] : STRINGS.en[key] != null ? STRINGS.en[key] : key;
  }
  function pick(variants) {
    if (!variants || typeof variants !== "object") return str(variants);
    return variants[data.lang] != null ? variants[data.lang] : variants.en != null ? variants.en : "";
  }

  // --------------------------------------------------------------- names
  var brideName = data.bride.name;
  var groomName = data.groom.name;
  var brideFirst = data.order !== "groom-first";
  var first = brideFirst ? brideName || t("bride") : groomName || t("groom");
  var second = brideFirst ? groomName || t("groom") : brideName || t("bride");
  function initial(s) {
    var c = str(s).charAt(0);
    return c ? c.toUpperCase() : "";
  }
  var names = {
    bride: brideName || t("bride"),
    groom: groomName || t("groom"),
    first: first,
    second: second,
    firstPerson: brideFirst ? data.bride : data.groom,
    secondPerson: brideFirst ? data.groom : data.bride,
    pair: first + " & " + second,
    initials: initial(first) && initial(second) ? initial(first) + "&" + initial(second) : "",
    filled: !!(brideName || groomName),
  };

  // ---------------------------------------------------------------- dates
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var DAYS_HI = ["Ravivaar", "Somvaar", "Mangalvaar", "Budhvaar", "Guruvaar", "Shukravaar", "Shanivaar"];
  function parseDate(iso, time) {
    var d = str(iso);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return null;
    var p = d.split("-").map(Number);
    var hm = /^\d{1,2}:\d{2}$/.test(str(time)) ? str(time).split(":").map(Number) : [0, 0];
    var date = new Date(p[0], p[1] - 1, p[2], hm[0], hm[1], 0, 0);
    return isNaN(date.getTime()) ? null : date;
  }
  function formatDate(iso, style) {
    var d = parseDate(iso);
    if (!d) return "";
    var day = d.getDate();
    var mon = MONTHS[d.getMonth()];
    var wd = (data.lang === "hinglish" ? DAYS_HI : DAYS)[d.getDay()];
    switch (style) {
      case "short":
        return day + " " + mon.slice(0, 3) + " " + d.getFullYear(); // 20 Feb 2027
      case "dayMonth":
        return day + " " + mon; // 20 February
      case "dayMonthShort":
        return day + " " + mon.slice(0, 3); // 20 Feb
      case "weekday":
        return wd;
      case "weekdayShort":
        return wd.slice(0, 3);
      case "day":
        return String(day);
      case "dayPadded":
        return (day < 10 ? "0" : "") + day;
      case "month":
        return mon;
      case "monthShort":
        return mon.slice(0, 3);
      case "monthNum":
        return (d.getMonth() < 9 ? "0" : "") + (d.getMonth() + 1);
      case "year":
        return String(d.getFullYear());
      case "numeric":
        return (day < 10 ? "0" : "") + day + "." + (d.getMonth() < 9 ? "0" : "") + (d.getMonth() + 1) + "." + d.getFullYear();
      case "full":
      default:
        return wd + ", " + day + " " + mon + " " + d.getFullYear();
    }
  }
  function formatTime(hhmm) {
    var s = str(hhmm);
    if (!/^\d{1,2}:\d{2}$/.test(s)) return "";
    var p = s.split(":").map(Number);
    var h = p[0] % 12 || 12;
    return h + ":" + (p[1] < 10 ? "0" : "") + p[1] + " " + (p[0] < 12 ? "am" : "pm");
  }

  function weddingDate() {
    return parseDate(data.wedding.date, data.wedding.time || "00:00");
  }

  /** Calls cb({days,hours,minutes,seconds,done,valid}) now and every second. Returns stop(). */
  function countdown(cb, target) {
    var when = target instanceof Date ? target : weddingDate();
    function tick() {
      if (!when) {
        cb({ days: 0, hours: 0, minutes: 0, seconds: 0, done: false, valid: false });
        return;
      }
      var diff = Math.max(0, when.getTime() - Date.now());
      var s = Math.floor(diff / 1000);
      cb({
        days: Math.floor(s / 86400),
        hours: Math.floor((s % 86400) / 3600),
        minutes: Math.floor((s % 3600) / 60),
        seconds: s % 60,
        done: diff === 0,
        valid: true,
      });
    }
    tick();
    var id = setInterval(tick, 1000);
    return function stop() {
      clearInterval(id);
    };
  }
  function pad2(n) {
    return (n < 10 ? "0" : "") + n;
  }

  // -------------------------------------------------- bridge to the host
  function post(msg) {
    try {
      if (window.ReactNativeWebView && window.ReactNativeWebView.postMessage) {
        window.ReactNativeWebView.postMessage(JSON.stringify(msg));
        return true;
      }
      if (window.parent && window.parent !== window && window.__INVITE_HOST__ === "iframe") {
        window.parent.postMessage({ source: "invitely-card", payload: msg }, "*");
        return true;
      }
    } catch (e) {}
    return false;
  }

  function open(url) {
    var u = str(url);
    if (!/^(https?:|tel:|mailto:|geo:)/i.test(u)) return;
    if (post({ type: "open", url: u })) return;
    var win = window.open(u, "_blank", "noopener");
    if (!win) location.href = u;
  }

  function copy(text) {
    var s = str(text);
    if (!s) return Promise.resolve(false);
    if (post({ type: "copy", text: s })) return Promise.resolve(true);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(s).then(
        function () {
          return true;
        },
        function () {
          return legacyCopy(s);
        }
      );
    }
    return Promise.resolve(legacyCopy(s));
  }
  function legacyCopy(s) {
    try {
      var ta = document.createElement("textarea");
      ta.value = s;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  function haptic() {
    if (post({ type: "haptic" })) return;
    try {
      if (navigator.vibrate) navigator.vibrate(12);
    } catch (e) {}
  }

  // --------------------------------------------------------- places/maps
  function placeText(place) {
    var p = obj(place);
    return [str(p.venue), str(p.address)].filter(Boolean).join(", ");
  }
  function mapsLink(place) {
    var p = place ? obj(place) : data.wedding;
    if (p.mapsUrl && /^https?:/i.test(p.mapsUrl)) return p.mapsUrl;
    var q = placeText(p);
    return q ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q) : "";
  }
  function directions(place) {
    var u = mapsLink(place);
    if (u) open(u);
  }
  function copyAddress(place) {
    return copy(placeText(place || data.wedding));
  }

  // ------------------------------------------------------------ calendar
  function calDate(d) {
    return d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) + "T" + pad2(d.getHours()) + pad2(d.getMinutes()) + "00";
  }
  function calendarUrl(ev) {
    var e = ev ? obj(ev) : { name: t("wedding") + ": " + names.pair, date: data.wedding.date, time: data.wedding.time, venue: data.wedding.venue, address: data.wedding.address };
    var start = parseDate(e.date, e.time || "10:00");
    if (!start) return "";
    var end = new Date(start.getTime() + (e.time ? 3 : 10) * 3600 * 1000);
    var title = e.name === undefined ? names.pair : e.name;
    if (ev && title && title.indexOf(names.first) < 0) title = title + " · " + names.pair;
    var params = [
      "action=TEMPLATE",
      "text=" + encodeURIComponent(title),
      "dates=" + calDate(start) + "/" + calDate(end),
      "details=" + encodeURIComponent(data.closingLine || t("seeYou")),
      "location=" + encodeURIComponent(placeText(e)),
    ];
    return "https://calendar.google.com/calendar/render?" + params.join("&");
  }
  function addToCalendar(ev) {
    var u = calendarUrl(ev);
    if (u) open(u);
  }

  // -------------------------------------------------------------- events
  function events() {
    return data.functions.slice();
  }
  function hasPlace(p) {
    p = obj(p);
    return !!(str(p.venue) || str(p.address) || str(p.mapsUrl));
  }

  // --------------------------------------------------------------- music
  var reduced = false;
  try {
    reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  } catch (e) {}

  var listeners = [];
  var music = {
    playing: false,
    started: false,
    kind: data.music.src ? "file" : data.music.style !== "none" ? "synth" : data.music.link ? "link" : "none",
    label: data.music.title || (data.music.src || data.music.style !== "none" ? t("playMusic") : data.music.link ? t("ourSong") : ""),
    onChange: function (cb) {
      if (typeof cb === "function") listeners.push(cb);
      return function () {
        listeners = listeners.filter(function (l) {
          return l !== cb;
        });
      };
    },
  };
  function emit() {
    listeners.forEach(function (l) {
      try {
        l(music.playing);
      } catch (e) {}
    });
  }

  var audioEl = null;
  var fadeTimer = null;
  function fileAudio() {
    if (!audioEl) {
      audioEl = new Audio(data.music.src);
      audioEl.loop = true;
      audioEl.volume = 0;
      audioEl.preload = "auto";
    }
    return audioEl;
  }
  function fadeTo(el, target, ms, done) {
    clearInterval(fadeTimer);
    var steps = Math.max(1, Math.round(ms / 50));
    var startV = el.volume;
    var i = 0;
    fadeTimer = setInterval(function () {
      i++;
      el.volume = Math.max(0, Math.min(1, startV + ((target - startV) * i) / steps));
      if (i >= steps) {
        clearInterval(fadeTimer);
        if (done) done();
      }
    }, 50);
  }

  // Original procedural tunes (no recordings, nothing to license).
  var synth = null;
  function makeSynth(style) {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    var ctx = new AC();
    var master = ctx.createGain();
    master.gain.value = 0;
    var comp = ctx.createDynamicsCompressor ? ctx.createDynamicsCompressor() : null;
    if (comp) {
      master.connect(comp);
      comp.connect(ctx.destination);
    } else master.connect(ctx.destination);

    // Soft room: a short feedback delay.
    var delay = ctx.createDelay(1.0);
    delay.delayTime.value = style === "piano" ? 0.32 : 0.27;
    var fb = ctx.createGain();
    fb.gain.value = 0.32;
    var wet = ctx.createGain();
    wet.gain.value = 0.35;
    delay.connect(fb);
    fb.connect(delay);
    delay.connect(wet);
    wet.connect(master);
    var bus = ctx.createGain();
    bus.connect(master);
    bus.connect(delay);

    var base = style === "piano" ? 261.63 : 246.94; // C4 / B3 as Sa
    var nodes = [];

    // Drone (tanpura-like) for the Indian styles; soft pad for piano.
    function droneVoice(freq, type, vol, cutoff) {
      var o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = freq;
      var o2 = ctx.createOscillator();
      o2.type = type;
      o2.frequency.value = freq * 1.003;
      var f = ctx.createBiquadFilter();
      f.type = "lowpass";
      f.frequency.value = cutoff;
      var g = ctx.createGain();
      g.gain.value = vol;
      var lfo = ctx.createOscillator();
      lfo.frequency.value = 0.18 + Math.random() * 0.1;
      var lg = ctx.createGain();
      lg.gain.value = vol * 0.4;
      lfo.connect(lg);
      lg.connect(g.gain);
      o.connect(f);
      o2.connect(f);
      f.connect(g);
      g.connect(master);
      o.start();
      o2.start();
      lfo.start();
      nodes.push(o, o2, lfo);
    }
    if (style !== "piano") {
      droneVoice(base / 2, "sawtooth", 0.035, 700);
      droneVoice((base / 2) * 1.5, "sawtooth", 0.02, 600);
      droneVoice(base / 4, "triangle", 0.05, 400);
    } else {
      droneVoice(base / 2, "triangle", 0.03, 500);
    }

    // Scales as semitone offsets from Sa.
    var scale = style === "piano" ? [0, 2, 4, 7, 9, 12, 14, 16] : [0, 2, 4, 7, 9, 12, 14, 16, 19]; // pentatonic (Bhupali-like)
    var chords = [
      [0, 4, 7],
      [7, 11, 14],
      [9, 12, 16],
      [5, 9, 12],
    ];

    function note(semi, when, dur, vol) {
      var freq = base * Math.pow(2, semi / 12);
      var g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, when);
      var o = ctx.createOscillator();
      var o2 = null;
      if (style === "shehnai") {
        // Reedy voice: square through a band-pass, slow attack, vibrato.
        o.type = "square";
        var bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.value = freq * 2.2;
        bp.Q.value = 1.4;
        var vib = ctx.createOscillator();
        vib.frequency.value = 5.2;
        var vg = ctx.createGain();
        vg.gain.value = freq * 0.012;
        vib.connect(vg);
        vg.connect(o.frequency);
        vib.start(when);
        vib.stop(when + dur + 0.2);
        o.connect(bp);
        bp.connect(g);
        g.gain.exponentialRampToValueAtTime(vol, when + 0.18);
        g.gain.setValueAtTime(vol, when + dur * 0.7);
        g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
      } else if (style === "santoor") {
        // Struck strings: two detuned sines with a fast decay.
        o.type = "triangle";
        o2 = ctx.createOscillator();
        o2.type = "sine";
        o2.frequency.value = freq * 2.005;
        o2.connect(g);
        o.connect(g);
        g.gain.exponentialRampToValueAtTime(vol, when + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
      } else {
        // Piano-ish: sine + soft triangle, quick attack, long tail.
        o.type = "sine";
        o2 = ctx.createOscillator();
        o2.type = "triangle";
        o2.frequency.value = freq;
        var g2 = ctx.createGain();
        g2.gain.value = 0.3;
        o2.connect(g2);
        g2.connect(g);
        o.connect(g);
        g.gain.exponentialRampToValueAtTime(vol, when + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
      }
      o.frequency.value = freq;
      g.connect(bus);
      o.start(when);
      o.stop(when + dur + 0.05);
      if (o2) {
        o2.start(when);
        o2.stop(when + dur + 0.05);
      }
    }

    var nextTime = ctx.currentTime + 0.3;
    var step = 0;
    var deg = 2;
    var timer = null;
    function schedule() {
      while (nextTime < ctx.currentTime + 1.2) {
        if (style === "piano") {
          var chord = chords[Math.floor(step / 8) % chords.length];
          var pos = step % 8;
          var arp = [0, 1, 2, 1, 2, 1, 0, 2][pos];
          note(chord[arp] + (pos > 3 ? 12 : 0), nextTime, 1.8, 0.09);
          if (pos === 0) note(chord[0] - 12, nextTime, 3.2, 0.06);
          nextTime += 0.42;
        } else {
          // Gentle random walk on the scale, resting on Sa every phrase.
          var phrasePos = step % 8;
          if (phrasePos === 7) deg = Math.random() < 0.5 ? 0 : 5;
          else deg = Math.max(0, Math.min(scale.length - 1, deg + [-2, -1, -1, 1, 1, 2, 0][Math.floor(Math.random() * 7)]));
          var semi = scale[deg];
          if (style === "shehnai") {
            var dur = phrasePos === 7 ? 2.4 : [0.6, 0.9, 1.2][Math.floor(Math.random() * 3)];
            if (Math.random() < 0.85 || phrasePos === 7) note(semi, nextTime, dur, 0.05);
            nextTime += dur * 0.92;
          } else {
            note(semi, nextTime, 1.6, 0.08);
            if (Math.random() < 0.35) note(semi, nextTime + 0.11, 1.2, 0.045);
            nextTime += [0.3, 0.3, 0.6][Math.floor(Math.random() * 3)];
          }
        }
        step++;
      }
    }
    return {
      start: function () {
        if (ctx.state === "suspended" && ctx.resume) ctx.resume();
        if (!timer) {
          nextTime = Math.max(nextTime, ctx.currentTime + 0.1);
          schedule();
          timer = setInterval(schedule, 250);
        }
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
        master.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 3);
      },
      stop: function () {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
        master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
        setTimeout(function () {
          if (!music.playing) {
            clearInterval(timer);
            timer = null;
            if (ctx.suspend) ctx.suspend();
          }
        }, 700);
      },
    };
  }

  music.play = function () {
    if (music.kind === "link") {
      open(data.music.link);
      return;
    }
    if (music.kind === "none") return;
    try {
      if (music.kind === "file") {
        var a = fileAudio();
        var p = a.play();
        if (p && p.catch) p.catch(function () {
          music.playing = false;
          emit();
        });
        fadeTo(a, 0.7, 2500);
      } else {
        if (!synth) synth = makeSynth(data.music.style);
        if (!synth) return;
        synth.start();
      }
      music.playing = true;
      music.started = true;
      emit();
    } catch (e) {
      music.playing = false;
      emit();
    }
  };
  music.pause = function () {
    if (!music.playing) return;
    music.playing = false;
    if (music.kind === "file" && audioEl) {
      fadeTo(audioEl, 0, 500, function () {
        if (!music.playing) audioEl.pause();
      });
    } else if (synth) synth.stop();
    emit();
  };
  music.toggle = function () {
    if (music.playing) music.pause();
    else music.play();
  };
  /** Call on the guest's first tap (e.g. opening the cover). Starts music once. */
  music.start = function () {
    if (music.started || music.kind === "none" || music.kind === "link") return;
    music.play();
  };
  document.addEventListener("visibilitychange", function () {
    if (document.hidden && music.playing) {
      music.pause();
      music._resume = true;
    } else if (!document.hidden && music._resume) {
      music._resume = false;
      music.play();
    }
  });

  // ------------------------------------------------------------ DOM help
  function h(tag, attrs, children) {
    var el = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === "class") el.className = v;
      else if (k === "text") el.textContent = v;
      else if (k === "style" && typeof v === "object") Object.assign(el.style, v);
      else if (k.slice(0, 2) === "on" && typeof v === "function") el.addEventListener(k.slice(2).toLowerCase(), v);
      else el.setAttribute(k, v === true ? "" : v);
    });
    [].concat(children == null ? [] : children).forEach(function (c) {
      if (c == null || c === false) return;
      el.appendChild(typeof c === "string" || typeof c === "number" ? document.createTextNode(String(c)) : c);
    });
    return el;
  }

  /** Adds `className` (default "in") to elements when they scroll into view. */
  function reveal(selector, opts) {
    opts = opts || {};
    var cls = opts.className || "in";
    var els = typeof selector === "string" ? document.querySelectorAll(selector) : selector;
    els = Array.prototype.slice.call(els || []);
    if (!("IntersectionObserver" in window) || reduced) {
      els.forEach(function (e) {
        e.classList.add(cls);
      });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add(cls);
            if (opts.once !== false) io.unobserve(en.target);
          } else if (opts.once === false) en.target.classList.remove(cls);
        });
      },
      { threshold: opts.threshold != null ? opts.threshold : 0.18, rootMargin: opts.rootMargin || "0px 0px -8% 0px" }
    );
    els.forEach(function (e) {
      io.observe(e);
    });
  }

  /**
   * Wires a CSS scroll-snap track to dot buttons and optional prev/next
   * buttons. Returns { go(i), index() }.
   */
  function carousel(track, opts) {
    opts = opts || {};
    if (!track) return { go: function () {}, index: function () { return 0; } };
    var slides = Array.prototype.slice.call(track.children);
    var dotsEl = opts.dots || null;
    var current = 0;
    var dots = [];
    if (dotsEl) {
      dotsEl.innerHTML = "";
      slides.forEach(function (_, i) {
        var d = h("button", { type: "button", class: opts.dotClass || "dot", "aria-label": "Slide " + (i + 1) });
        d.addEventListener("click", function () {
          go(i);
        });
        dotsEl.appendChild(d);
        dots.push(d);
      });
    }
    function mark(i) {
      current = i;
      dots.forEach(function (d, j) {
        d.classList.toggle("active", j === i);
        d.setAttribute("aria-current", j === i ? "true" : "false");
      });
      slides.forEach(function (s, j) {
        s.classList.toggle("active", j === i);
      });
      if (opts.onChange) opts.onChange(i);
    }
    function go(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      var s = slides[i];
      if (!s) return;
      var left = track.scrollLeft + (s.getBoundingClientRect().left - track.getBoundingClientRect().left) - (track.clientWidth - s.clientWidth) / 2;
      if (track.scrollTo) track.scrollTo({ left: left, behavior: reduced ? "auto" : "smooth" });
      else track.scrollLeft = left;
      mark(i);
    }
    var raf = 0;
    track.addEventListener(
      "scroll",
      function () {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(function () {
          var tr = track.getBoundingClientRect();
          var mid = tr.left + tr.width / 2;
          var best = 0;
          var bestD = Infinity;
          slides.forEach(function (s, j) {
            var b = s.getBoundingClientRect();
            var c = b.left + b.width / 2;
            var dd = Math.abs(c - mid);
            if (dd < bestD) {
              bestD = dd;
              best = j;
            }
          });
          if (best !== current) mark(best);
        });
      },
      { passive: true }
    );
    if (opts.prev) opts.prev.addEventListener("click", function () { go(current - 1); });
    if (opts.next) opts.next.addEventListener("click", function () { go(current + 1); });
    mark(0);
    return {
      go: go,
      index: function () {
        return current;
      },
    };
  }

  /** A small toast at the bottom of the screen. */
  var toastEl = null;
  var toastTimer = null;
  function toast(text) {
    if (!toastEl) {
      toastEl = h("div", { role: "status", "aria-live": "polite", "data-invite-toast": "" });
      var s = toastEl.style;
      s.position = "fixed";
      s.left = "50%";
      s.bottom = "28px";
      s.transform = "translateX(-50%) translateY(20px)";
      s.background = "rgba(20,16,14,0.88)";
      s.color = "#fff";
      s.padding = "10px 16px";
      s.borderRadius = "999px";
      s.font = "500 14px/1.2 system-ui, -apple-system, sans-serif";
      s.opacity = "0";
      s.transition = "opacity .25s, transform .25s";
      s.zIndex = "9999";
      s.pointerEvents = "none";
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = text;
    requestAnimationFrame(function () {
      toastEl.style.opacity = "1";
      toastEl.style.transform = "translateX(-50%) translateY(0)";
    });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.style.opacity = "0";
      toastEl.style.transform = "translateX(-50%) translateY(20px)";
    }, 1800);
  }

  /**
   * A default floating music button (bottom-right). Templates may style it
   * through CSS variables: --invite-music-bg, --invite-music-fg,
   * --invite-music-ring, or pass { className } to replace the look.
   * Returns the button, or null when there is no music at all.
   */
  function musicButton(opts) {
    opts = opts || {};
    if (music.kind === "none") return null;
    var btn = h("button", {
      type: "button",
      class: opts.className || "invite-music",
      "aria-label": music.kind === "link" ? t("ourSong") : t("playMusic"),
    });
    if (!opts.className) {
      var st = document.createElement("style");
      st.textContent =
        ".invite-music{position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:9000;width:48px;height:48px;border-radius:50%;border:1px solid var(--invite-music-ring,rgba(212,175,55,.8));background:var(--invite-music-bg,rgba(30,10,10,.72));color:var(--invite-music-fg,#f6dfa0);display:flex;align-items:center;justify-content:center;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);box-shadow:0 6px 18px rgba(0,0,0,.25);cursor:pointer;padding:0}" +
        ".invite-music svg{width:22px;height:22px}" +
        ".invite-music .bars{display:none;gap:2px;align-items:flex-end;height:18px}" +
        ".invite-music .bars i{width:3px;background:currentColor;border-radius:2px;animation:invmb 1s ease-in-out infinite}" +
        ".invite-music .bars i:nth-child(2){animation-delay:.2s}.invite-music .bars i:nth-child(3){animation-delay:.4s}" +
        ".invite-music.on .bars{display:flex}.invite-music.on .note{display:none}" +
        "@keyframes invmb{0%,100%{height:5px}50%{height:18px}}" +
        "@media (prefers-reduced-motion:reduce){.invite-music .bars i{animation:none;height:12px}}";
      document.head.appendChild(st);
    }
    btn.innerHTML =
      '<svg class="note" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg><span class="bars" aria-hidden="true"><i></i><i></i><i></i></span>';
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      music.toggle();
    });
    music.onChange(function (on) {
      btn.classList.toggle("on", on);
      btn.setAttribute("aria-label", on ? t("pauseMusic") : music.kind === "link" ? t("ourSong") : t("playMusic"));
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    (opts.parent || document.body).appendChild(btn);
    return btn;
  }

  function ready(fn) {
    if (document.readyState !== "loading") setTimeout(fn, 0);
    else document.addEventListener("DOMContentLoaded", fn);
  }

  window.addEventListener("error", function (e) {
    post({ type: "error", message: String((e && e.message) || e) });
  });

  window.Invite = {
    data: data,
    mode: mode,
    lang: data.lang,
    t: t,
    pick: pick,
    names: names,
    esc: esc,
    h: h,
    fmt: { date: formatDate, time: formatTime, pad2: pad2 },
    parseDate: parseDate,
    weddingDate: weddingDate,
    countdown: countdown,
    events: events,
    photos: data.photos,
    photo: function (i) {
      var p = data.photos[i || 0];
      return p ? p.src : "";
    },
    hasPlace: hasPlace,
    placeText: placeText,
    mapsLink: mapsLink,
    directions: directions,
    copy: copy,
    copyAddress: copyAddress,
    calendarUrl: calendarUrl,
    addToCalendar: addToCalendar,
    open: open,
    haptic: haptic,
    music: music,
    musicButton: musicButton,
    reveal: reveal,
    carousel: carousel,
    toast: toast,
    ready: ready,
    reducedMotion: reduced,
    has: {
      names: names.filled,
      parents: !!(data.bride.father || data.bride.mother || data.groom.father || data.groom.mother),
      date: !!data.wedding.date,
      venue: hasPlace(data.wedding),
      functions: data.functions.length > 0,
      reception: data.reception.enabled,
      photos: data.photos.length > 0,
      story: data.photos.length > 0,
      music: music.kind !== "none",
      rsvp: !!data.rsvp.phone,
    },
  };

  post({ type: "ready" });
})();
