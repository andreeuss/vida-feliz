import assert from "node:assert/strict";
import test from "node:test";
import { loadApp } from "./helpers.mjs";

test("convierte la imagen WebP completa a JPEG conservando dimensiones", async () => {
  const calls = { bitmapClosed: false, canvas: null, draw: null, mime: null, quality: null };
  const app = loadApp({
    window: {
      async createImageBitmap() {
        return { width: 1080, height: 1080, close() { calls.bitmapClosed = true; } };
      }
    },
    createCanvas() {
      const canvas = {
        width: 0,
        height: 0,
        getContext(kind, options) {
          assert.equal(kind, "2d");
          assert.equal(options.alpha, false);
          return { drawImage(...args) { calls.draw = args; } };
        },
        toBlob(callback, mime, quality) {
          calls.mime = mime;
          calls.quality = quality;
          callback(new Blob(["jpeg"], { type: mime }));
        }
      };
      calls.canvas = canvas;
      return canvas;
    }
  });
  const file = await app.api.jpegFileFromWebpBlob("IE-0001", new Blob(["webp"], { type: "image/webp" }));
  assert.equal(file.name, "IE-0001.jpg");
  assert.equal(file.type, "image/jpeg");
  assert.equal(calls.canvas.width, 1080);
  assert.equal(calls.canvas.height, 1080);
  assert.equal(calls.draw.length, 5);
  assert.equal(calls.mime, "image/jpeg");
  assert.equal(calls.quality, 0.92);
  assert.equal(calls.bitmapClosed, true);
});

test("libera el bitmap aunque falle la generación JPEG", async () => {
  let closed = false;
  const app = loadApp({
    window: {
      async createImageBitmap() {
        return { width: 1080, height: 1080, close() { closed = true; } };
      }
    },
    createCanvas() {
      return {
        width: 0,
        height: 0,
        getContext() { return { drawImage() {} }; },
        toBlob(callback) { callback(null); }
      };
    }
  });
  await assert.rejects(app.api.jpegFileFromWebpBlob("IE-0001", new Blob(["webp"])), /JPEG/);
  assert.equal(closed, true);
});

test("usa HTMLImageElement si createImageBitmap no está disponible", async () => {
  let revoked = false;
  const originalRevoke = URL.revokeObjectURL;
  URL.revokeObjectURL = () => { revoked = true; };
  class FakeImage {
    constructor() {
      this.naturalWidth = 1080;
      this.naturalHeight = 1080;
    }
    set src(value) {
      this._src = value;
      this.onload();
    }
  }
  try {
    const app = loadApp({
      createImage: () => new FakeImage(),
      createCanvas() {
        return {
          width: 0,
          height: 0,
          getContext() { return { drawImage() {} }; },
          toBlob(callback, mime) { callback(new Blob(["jpeg"], { type: mime })); }
        };
      }
    });
    const file = await app.api.jpegFileFromWebpBlob("IE-0020", new Blob(["webp"]));
    assert.equal(file.name, "IE-0020.jpg");
    assert.equal(file.type, "image/jpeg");
    assert.equal(revoked, true);
  } finally {
    URL.revokeObjectURL = originalRevoke;
  }
});

test("shareInstant solicita la imagen completa y comparte el JPEG cuando es compatible", async () => {
  const events = { fetched: null, shared: null, canShare: null };
  const app = loadApp({
    navigator: {
      canShare(data) {
        events.canShare = data;
        return data.files?.[0]?.type === "image/jpeg";
      },
      async share(data) { events.shared = data; }
    },
    fetch: async url => {
      events.fetched = String(url);
      return new Response(new Blob(["webp"], { type: "image/webp" }), { status: 200 });
    },
    window: {
      async createImageBitmap() {
        return { width: 1080, height: 1080, close() {} };
      }
    }
  });
  await app.api.shareInstant("IE-0001");
  assert.match(events.fetched, /assets\/images\/instantes\/full\/IE-0001\.webp$/);
  assert.equal(events.canShare.files[0].name, "IE-0001.jpg");
  assert.equal(events.shared.files[0].type, "image/jpeg");
  assert.equal(app.api.state.sharingInstantId, null);
});
