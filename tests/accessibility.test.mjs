import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { root } from "./helpers.mjs";

const css = fs.readFileSync(`${root}/styles.css`, "utf8");

function luminance(hex) {
  const channels = hex.slice(1).match(/../g).map(value => parseInt(value, 16) / 255)
    .map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrast(foreground, background) {
  const first = luminance(foreground);
  const second = luminance(background);
  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

test("las combinaciones de texto principales cumplen WCAG AA", () => {
  const themes = [...css.matchAll(/html\[data-appearance="([^"]+)"\]\s*\{([\s\S]*?)\n\}/g)];
  assert.equal(themes.length, 5);
  const pairs = [
    ["text", "bg"],
    ["text", "surface"],
    ["muted", "surface"],
    ["muted", "surface-soft"],
    ["accent", "surface"],
    ["accent-strong", "surface"],
    ["gold", "surface-soft"],
    ["danger", "surface"]
  ];
  for (const [, name, block] of themes) {
    const variables = Object.fromEntries(
      [...block.matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})/g)].map(match => [match[1], match[2]])
    );
    for (const [foreground, background] of pairs) {
      assert.ok(variables[foreground] && variables[background], `${name}: faltan ${foreground}/${background}`);
      assert.ok(
        contrast(variables[foreground], variables[background]) >= 4.5,
        `${foreground}/${background} no alcanza 4.5:1`
      );
    }
  }
});

test("se respetan reducción de movimiento, foco visible y enlace de salto", () => {
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /\.skip-link:focus/);
});
