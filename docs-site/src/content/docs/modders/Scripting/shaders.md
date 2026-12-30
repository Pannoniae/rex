---
title: Interface shaders
description: Pixel shaders, render targets, blur and glow for script interfaces in REX and M2EX.
titleCaseHeadings: false
---

**REX and M2EX.** Script interfaces can draw with their own pixel shaders. Use them for gradients, glows, blurred backgrounds and rounded masks. Two objects do this: `ROBJ_SHADER` draws a shader, and `ROBJ_RENDER_TARGET` keeps a drawing for a shader to use.

## ROBJ_SHADER

Draws the element's box with a pixel shader. Transforms, clipping (`clipChildren` of a parent) and
`opacity` apply as for any element.

| Property | Default | Meaning |
| --- | --- | --- |
| `shader` | required | HLSL file, VFS path under `data/` (a mod's file wins), e.g. `"ui/shaders/radial.hlsl"` |
| `params` | none | Up to 16 values for `P[0..15]`: each `[x, y, z, w]` (shorter fills from x) or a number (x). Or a function `@(rect) [...]` called every frame with `{w, h}` |
| `source`, `source2` | none | `"rt:<name>"` (a render target) or a `Picture(...)`. Bound as `Source` / `Source2` |
| `backdrop` | `false` | `Backdrop` = a copy of what is already drawn under the box (+ `backdropMargin` px, default 32). Under layer: map only. Over layer: map + native UI |
| `blendMode` | `"premultiplied"` | `"premultiplied"`, `"alpha"`, `"additive"`, `"opaque"` |
| `color`, `brightness` | white, 1 | Tint, as `i.tint` (premultiplied, opacity included) |
| `output` | none | `"rt:<name>"`: run as a PASS into that target (whole target, box ignored) instead of drawing on screen |
| `outputScale` | 1 | Pass target size relative to the screen (0.5 = half-res blur) |
| `clearOutput` | `true` | Clear the pass target first |

Shader errors go to `system.log` (`UiFx: shader '...' failed: file(line): message`) and the element
draws nothing. Shaders recompile on `script_reload`.

## ROBJ_RENDER_TARGET

`{ rendObj = ROBJ_RENDER_TARGET, target = "rt:name", clear = true, size = flex(), children = [...] }`

The children draw into the target instead of the screen.
Targets are screen-sized RGBA8, premultiplied, kept between frames, and freed after 120 frames
unused. Give the element a size on screen: an element whose box is off screen or empty is skipped,
and then its children draw to the screen. Children with their own `zOrder` are drawn elsewhere in
the order and escape the capture.

Order is draw order: put the capture first, the passes next, the element that shows the result last.

## Writing a shader

The file holds `float4 shade(ShaderIn i)` (and any helpers). The engine adds the rest. Return
PREMULTIPLIED colour (`rgb * a`). Mod shaders may not declare their own globals or cbuffers; use `P[]`.

```hlsl
struct ShaderIn {
    float2 uv;        // 0..1 over the box
    float2 px;        // pixels from the box's left-top
    float2 size;      // box size in pixels
    float2 screenUv;  // 0..1 over the surface: sample screen-sized targets and Backdrop with this
    float2 screenPx;
    float  time;      // seconds
    float4 tint;      // element colour x opacity, premultiplied
    float  opacity;
};
// Textures: Source, Source2, Backdrop (+ SourceSamp, Source2Samp, BackdropSamp, linear clamp)
float4 sampleSource(uv); sampleSource2(uv); sampleBackdrop(uv);  // white / transparent when unbound
bool hasSource(); hasSource2(); hasBackdrop();
float2 sourceTexel(); source2Texel(); screenTexel();               // 1 / size
float4 blur9(which /*0 Source, 1 Source2, 2 Backdrop*/, uv, dirPx);
float sdRoundBox(p, halfSize, radius); sdCircle(p, r); coverage(d); // signed distance in px, AA
float4 premul(c); linearGradient(uv, from, to, c0, c1); radialGradient(px, centre, r, inner, outer);
```

## Stock shaders (`data/ui/shaders/`)

| File | Draws | Params |
| --- | --- | --- |
| `image.hlsl` | a picture or target | P0.x: 1 = screen-sized source |
| `blur.hlsl` | a blur in one direction | P0 = [dirX, dirY, input 0/1/2, coords 0 box / 1 screen] |
| `radial.hlsl` | a round gradient | P0 inner, P1 outer colour, P2 = [cx, cy, r] (0 = centred) |
| `rounded_gradient.hlsl` | a rounded box with a gradient and border | P0, P1 colours, P2 = [radius, angle deg, border px], P3 border colour |
| `rounded_mask.hlsl` | a rounded cut-out | P0 = [radius, coords] |
| `glow.hlsl` | glow, halo, drop shadow | P0 colour, P1 = [radius, strength, offX, offY], P2 = [coords, knockout] |
| `vignette.hlsl` | darker edges | P0 colour, P1 = [inner, outer] |

Colours in params are straight rgba 0..1.

## Examples

Soft radial halo:

```js
{ rendObj = ROBJ_SHADER, size = [hdpx(200), hdpx(200)], shader = "ui/shaders/radial.hlsl",
  params = [[1, 0.85, 0.4, 0.8], [1, 0.85, 0.4, 0]] }
```

Glow around shapes drawn by script (capture, glow, then the shapes on top):

```js
let shapes = { rendObj = ROBJ_VECTOR_CANVAS, size = flex(), draw = drawBorders }
return {
  size = flex()
  children = [
    { rendObj = ROBJ_RENDER_TARGET, target = "rt:borders", size = flex(), children = shapes }
    { rendObj = ROBJ_SHADER, size = flex(), shader = "ui/shaders/glow.hlsl", source = "rt:borders",
      params = [[1, 0.8, 0.2, 1], [12, 1.2, 0, 0], [1, 1]], blendMode = "additive" }
    { rendObj = ROBJ_SHADER, size = flex(), shader = "ui/shaders/image.hlsl", source = "rt:borders", params = [[1]] }
  ]
}
```

Frosted-glass panel (backdrop blur, two directions):

```js
{ size = [hdpx(400), hdpx(300)], children = [
  { rendObj = ROBJ_SHADER, size = flex(), shader = "ui/shaders/blur.hlsl", backdrop = true,
    output = "rt:frostH", params = [[3, 0, 2, 1]] }
  { rendObj = ROBJ_SHADER, size = flex(), shader = "ui/shaders/blur.hlsl", source = "rt:frostH",
    params = [[0, 3, 0, 1]] }
]}
```

Half-res blur of a capture:

```js
{ rendObj = ROBJ_SHADER, size = [1, 1], shader = "ui/shaders/blur.hlsl", source = "rt:map",
  output = "rt:mapH", outputScale = 0.5, params = [[2, 0, 0, 0]] }
{ rendObj = ROBJ_SHADER, size = [1, 1], shader = "ui/shaders/blur.hlsl", source = "rt:mapH",
  output = "rt:mapBlur", outputScale = 0.5, params = [[0, 2, 0, 0]] }
{ rendObj = ROBJ_SHADER, size = flex(), shader = "ui/shaders/image.hlsl", source = "rt:mapBlur", params = [[1]] }
```
