---
title: "ImDrawList"
description: "A window's raw drawing buffer."
slug: modders/scripting/reference/lua/imdrawlist
titleCaseHeadings: false
---

A window's raw drawing buffer. Everything here draws in SCREEN coordinates, immediately, on top of what the window has already submitted.

## Methods

### AddBezierCubic

```
ImDrawList:AddBezierCubic(point1X: number, point1Y: number, point2X: number, point2Y: number, point3X: number, point3Y: number, point4X: number, point4Y: number, color: int, thickness: number, numSegments: int)
```

A cubic Bezier through four control points.

| Parameter | Type | Description |
| --- | --- | --- |
| `point1X` | `number` |  |
| `point1Y` | `number` |  |
| `point2X` | `number` |  |
| `point2Y` | `number` |  |
| `point3X` | `number` |  |
| `point3Y` | `number` |  |
| `point4X` | `number` |  |
| `point4Y` | `number` |  |
| `color` | `int` |  |
| `thickness` | `number` |  |
| `numSegments` | `int` | 0 uses the style tolerance. Optional. |

### AddBezierQuadratic

```
ImDrawList:AddBezierQuadratic(point1X: number, point1Y: number, point2X: number, point2Y: number, point3X: number, point3Y: number, color: int, thickness: number, numSegments: int)
```

A quadratic Bezier through three control points.

| Parameter | Type | Description |
| --- | --- | --- |
| `point1X` | `number` |  |
| `point1Y` | `number` |  |
| `point2X` | `number` |  |
| `point2Y` | `number` |  |
| `point3X` | `number` |  |
| `point3Y` | `number` |  |
| `color` | `int` |  |
| `thickness` | `number` |  |
| `numSegments` | `int` | 0 uses the style tolerance. Optional. |

### AddCircle

```
ImDrawList:AddCircle(centerX: number, centerY: number, radius: number, color: int, numSegments: int, thickness: number)
```

A circle outline.

| Parameter | Type | Description |
| --- | --- | --- |
| `centerX` | `number` |  |
| `centerY` | `number` |  |
| `radius` | `number` |  |
| `color` | `int` |  |
| `numSegments` | `int` | 0 auto-chooses from the radius. Optional. |
| `thickness` | `number` | Optional; default 1. |

### AddCircleFilled

```
ImDrawList:AddCircleFilled(centerX: number, centerY: number, radius: number, color: int, numSegments: int)
```

A filled circle.

| Parameter | Type | Description |
| --- | --- | --- |
| `centerX` | `number` |  |
| `centerY` | `number` |  |
| `radius` | `number` |  |
| `color` | `int` |  |
| `numSegments` | `int` | 0 auto-chooses from the radius. Optional. |

### AddEllipse

```
ImDrawList:AddEllipse(centerX: number, centerY: number, radiusX: number, radiusY: number, color: int, rotation: number, numSegments: int, thickness: number)
```

An ellipse outline.

| Parameter | Type | Description |
| --- | --- | --- |
| `centerX` | `number` |  |
| `centerY` | `number` |  |
| `radiusX` | `number` |  |
| `radiusY` | `number` |  |
| `color` | `int` |  |
| `rotation` | `number` | Radians. Optional. |
| `numSegments` | `int` | 0 auto-chooses. Optional. |
| `thickness` | `number` | Optional; default 1. |

### AddEllipseFilled

```
ImDrawList:AddEllipseFilled(centerX: number, centerY: number, radiusX: number, radiusY: number, color: int, rotation: number, numSegments: int)
```

A filled ellipse.

| Parameter | Type | Description |
| --- | --- | --- |
| `centerX` | `number` |  |
| `centerY` | `number` |  |
| `radiusX` | `number` |  |
| `radiusY` | `number` |  |
| `color` | `int` |  |
| `rotation` | `number` | Radians. Optional. |
| `numSegments` | `int` | 0 auto-chooses. Optional. |

### AddLine

```
ImDrawList:AddLine(point1X: number, point1Y: number, point2X: number, point2Y: number, color: int, thickness: number)
```

A straight line.

| Parameter | Type | Description |
| --- | --- | --- |
| `point1X` | `number` |  |
| `point1Y` | `number` |  |
| `point2X` | `number` |  |
| `point2Y` | `number` |  |
| `color` | `int` | Packed colour. |
| `thickness` | `number` | Optional; default 1. |

### AddNgon

```
ImDrawList:AddNgon(centerX: number, centerY: number, radius: number, color: int, numSegments: int, thickness: number)
```

A regular polygon outline with an exact segment count.

| Parameter | Type | Description |
| --- | --- | --- |
| `centerX` | `number` |  |
| `centerY` | `number` |  |
| `radius` | `number` |  |
| `color` | `int` |  |
| `numSegments` | `int` |  |
| `thickness` | `number` | Optional; default 1. |

### AddNgonFilled

```
ImDrawList:AddNgonFilled(centerX: number, centerY: number, radius: number, color: int, numSegments: int)
```

A filled regular polygon with an exact segment count.

| Parameter | Type | Description |
| --- | --- | --- |
| `centerX` | `number` |  |
| `centerY` | `number` |  |
| `radius` | `number` |  |
| `color` | `int` |  |
| `numSegments` | `int` |  |

### AddQuad

```
ImDrawList:AddQuad(point1X: number, point1Y: number, point2X: number, point2Y: number, point3X: number, point3Y: number, point4X: number, point4Y: number, color: int, thickness: number)
```

A four-point outline.

| Parameter | Type | Description |
| --- | --- | --- |
| `point1X` | `number` |  |
| `point1Y` | `number` |  |
| `point2X` | `number` |  |
| `point2Y` | `number` |  |
| `point3X` | `number` |  |
| `point3Y` | `number` |  |
| `point4X` | `number` |  |
| `point4Y` | `number` |  |
| `color` | `int` |  |
| `thickness` | `number` | Optional; default 1. |

### AddQuadFilled

```
ImDrawList:AddQuadFilled(point1X: number, point1Y: number, point2X: number, point2Y: number, point3X: number, point3Y: number, point4X: number, point4Y: number, color: int)
```

A filled quad. Must be convex.

| Parameter | Type | Description |
| --- | --- | --- |
| `point1X` | `number` |  |
| `point1Y` | `number` |  |
| `point2X` | `number` |  |
| `point2Y` | `number` |  |
| `point3X` | `number` |  |
| `point3Y` | `number` |  |
| `point4X` | `number` |  |
| `point4Y` | `number` |  |
| `color` | `int` |  |

### AddRect

```
ImDrawList:AddRect(point1X: number, point1Y: number, point2X: number, point2Y: number, color: int, rounding: number, flags: int, thickness: number)
```

A rectangle outline.

| Parameter | Type | Description |
| --- | --- | --- |
| `point1X` | `number` |  |
| `point1Y` | `number` |  |
| `point2X` | `number` |  |
| `point2Y` | `number` |  |
| `color` | `int` | Packed colour. |
| `rounding` | `number` | Corner radius. Optional. |
| `flags` | `int` | Which corners to round. Optional. |
| `thickness` | `number` | Optional; default 1. |

### AddRectFilled

```
ImDrawList:AddRectFilled(point1X: number, point1Y: number, point2X: number, point2Y: number, color: int, rounding: number, flags: int)
```

A filled rectangle.

| Parameter | Type | Description |
| --- | --- | --- |
| `point1X` | `number` |  |
| `point1Y` | `number` |  |
| `point2X` | `number` |  |
| `point2Y` | `number` |  |
| `color` | `int` | Packed colour. |
| `rounding` | `number` | Corner radius. Optional. |
| `flags` | `int` | Which corners to round. Optional. |

### AddRectFilledMultiColor

```
ImDrawList:AddRectFilledMultiColor(point1X: number, point1Y: number, point2X: number, point2Y: number, colorUpperLeft: int, colorUpperRight: int, colorBottomRight: int, colorBottomLeft: int)
```

A filled rectangle with a colour per corner. Never rounded.

| Parameter | Type | Description |
| --- | --- | --- |
| `point1X` | `number` |  |
| `point1Y` | `number` |  |
| `point2X` | `number` |  |
| `point2Y` | `number` |  |
| `colorUpperLeft` | `int` |  |
| `colorUpperRight` | `int` |  |
| `colorBottomRight` | `int` |  |
| `colorBottomLeft` | `int` |  |

### AddText

```
ImDrawList:AddText(posX: number, posY: number, color: int, text: string, textEnd: any)
```

Text in the current font, at a screen position.

| Parameter | Type | Description |
| --- | --- | --- |
| `posX` | `number` |  |
| `posY` | `number` |  |
| `color` | `int` |  |
| `text` | `string` |  |
| `textEnd` | `any` | Ignored. Optional. |

### AddTriangle

```
ImDrawList:AddTriangle(point1X: number, point1Y: number, point2X: number, point2Y: number, point3X: number, point3Y: number, color: int, thickness: number)
```

A triangle outline.

| Parameter | Type | Description |
| --- | --- | --- |
| `point1X` | `number` |  |
| `point1Y` | `number` |  |
| `point2X` | `number` |  |
| `point2Y` | `number` |  |
| `point3X` | `number` |  |
| `point3Y` | `number` |  |
| `color` | `int` |  |
| `thickness` | `number` | Optional; default 1. |

### AddTriangleFilled

```
ImDrawList:AddTriangleFilled(point1X: number, point1Y: number, point2X: number, point2Y: number, point3X: number, point3Y: number, color: int)
```

A filled triangle.

| Parameter | Type | Description |
| --- | --- | --- |
| `point1X` | `number` |  |
| `point1Y` | `number` |  |
| `point2X` | `number` |  |
| `point2Y` | `number` |  |
| `point3X` | `number` |  |
| `point3Y` | `number` |  |
| `color` | `int` |  |

### GetClipRectMax

```
ImDrawList:GetClipRectMax() -> ImVec2
```

Bottom-right of the current clip rectangle.

**Returns** `ImVec2`

### GetClipRectMin

```
ImDrawList:GetClipRectMin() -> ImVec2
```

Top-left of the current clip rectangle.

**Returns** `ImVec2`

### PathArcTo

```
ImDrawList:PathArcTo(centerX: number, centerY: number, radius: number, aMin: number, aMax: number, numSegments: int)
```

Append a circular arc, in radians, to the path.

| Parameter | Type | Description |
| --- | --- | --- |
| `centerX` | `number` |  |
| `centerY` | `number` |  |
| `radius` | `number` |  |
| `aMin` | `number` |  |
| `aMax` | `number` |  |
| `numSegments` | `int` | 0 auto-chooses. Optional. |

### PathArcToFast

```
ImDrawList:PathArcToFast(centerX: number, centerY: number, radius: number, aMinOf12: int, aMaxOf12: int)
```

Append an arc using precomputed angles: the circle is twelve steps, and the two arguments are step indices. Cheaper than PathArcTo.

| Parameter | Type | Description |
| --- | --- | --- |
| `centerX` | `number` |  |
| `centerY` | `number` |  |
| `radius` | `number` |  |
| `aMinOf12` | `int` |  |
| `aMaxOf12` | `int` |  |

### PathBezierCubicCurveTo

```
ImDrawList:PathBezierCubicCurveTo(point2X: number, point2Y: number, point3X: number, point3Y: number, point4X: number, point4Y: number, numSegments: int)
```

Append a cubic Bezier to the path. The first control point is the path's current end.

| Parameter | Type | Description |
| --- | --- | --- |
| `point2X` | `number` |  |
| `point2Y` | `number` |  |
| `point3X` | `number` |  |
| `point3Y` | `number` |  |
| `point4X` | `number` |  |
| `point4Y` | `number` |  |
| `numSegments` | `int` | 0 uses the style tolerance. Optional. |

### PathBezierQuadraticCurveTo

```
ImDrawList:PathBezierQuadraticCurveTo(point2X: number, point2Y: number, point3X: number, point3Y: number, numSegments: int)
```

Append a quadratic Bezier to the path. The first control point is the path's current end.

| Parameter | Type | Description |
| --- | --- | --- |
| `point2X` | `number` |  |
| `point2Y` | `number` |  |
| `point3X` | `number` |  |
| `point3Y` | `number` |  |
| `numSegments` | `int` | 0 uses the style tolerance. Optional. |

### PathClear

```
ImDrawList:PathClear()
```

Start a new path, discarding whatever was being built.

### PathEllipticalArcTo

```
ImDrawList:PathEllipticalArcTo(centerX: number, centerY: number, radiusX: number, radiusY: number, rotation: number, aMin: number, aMax: number, numSegments: int)
```

Append an elliptical arc, in radians, to the path.

| Parameter | Type | Description |
| --- | --- | --- |
| `centerX` | `number` |  |
| `centerY` | `number` |  |
| `radiusX` | `number` |  |
| `radiusY` | `number` |  |
| `rotation` | `number` |  |
| `aMin` | `number` |  |
| `aMax` | `number` |  |
| `numSegments` | `int` | 0 auto-chooses. Optional. |

### PathFillConvex

```
ImDrawList:PathFillConvex(color: int)
```

Fill the path and clear it. The path must be convex.

| Parameter | Type | Description |
| --- | --- | --- |
| `color` | `int` |  |

### PathLineTo

```
ImDrawList:PathLineTo(posX: number, posY: number)
```

Append a point to the path.

| Parameter | Type | Description |
| --- | --- | --- |
| `posX` | `number` |  |
| `posY` | `number` |  |

### PathLineToMergeDuplicate

```
ImDrawList:PathLineToMergeDuplicate(posX: number, posY: number)
```

Append a point unless it is the same as the last one.

| Parameter | Type | Description |
| --- | --- | --- |
| `posX` | `number` |  |
| `posY` | `number` |  |

### PathRect

```
ImDrawList:PathRect(point1X: number, point1Y: number, point2X: number, point2Y: number, rounding: number, flags: int)
```

Append a rectangle to the path.

| Parameter | Type | Description |
| --- | --- | --- |
| `point1X` | `number` |  |
| `point1Y` | `number` |  |
| `point2X` | `number` |  |
| `point2Y` | `number` |  |
| `rounding` | `number` | Optional. |
| `flags` | `int` | Which corners to round. Optional. |

### PathStroke

```
ImDrawList:PathStroke(color: int, flags: int, thickness: number)
```

Stroke the path and clear it.

| Parameter | Type | Description |
| --- | --- | --- |
| `color` | `int` |  |
| `flags` | `int` | ImDrawFlags.Closed to close the path. Optional. |
| `thickness` | `number` | Optional; default 1. |

### PopClipRect

```
ImDrawList:PopClipRect()
```

Undo one PushClipRect.

### PushClipRect

```
ImDrawList:PushClipRect(posXmin: number, posYmin: number, posXmax: number, posYmax: number, intersectWithCurrent: bool)
```

Clip subsequent draws to a rectangle. Always pair with PopClipRect.

| Parameter | Type | Description |
| --- | --- | --- |
| `posXmin` | `number` |  |
| `posYmin` | `number` |  |
| `posXmax` | `number` |  |
| `posYmax` | `number` |  |
| `intersectWithCurrent` | `bool` | Optional; default false. |
