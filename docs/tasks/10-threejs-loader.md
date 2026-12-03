# Task 10 — Three.js Dumbbell Loader

## Task Information

- **Task ID:** 10
- **Title:** Branded three.js loading screen
- **Objective:** Show a short branded intro before the first page render, built around a 3D dumbbell.
- **Scope:** `LoadingScreen` layout component, loader styles, translations, package dependencies.

## Technical Instructions

- **Branch:** `ui/threejs-loader`.
- **Dependencies:** Tasks 01–09 complete.
- **Runtime:** `three` is imported dynamically inside the client effect. It is not part of the initial route bundle.

### Behavior

- The overlay renders on the server so it is visible before hydration.
- It waits for the window load event and the first WebGL frame, with a 3s minimum display and a 6s safety exit.
- The dumbbell starts as a bare handle and assembles over the loading period: inner plates, outer plates, then end bolts.
- Exit is a 550ms fade; scroll is locked while the overlay is visible.
- The loader shows once per document. Client-side navigation and locale switching skip it; a hard reload shows it again.
- Without JavaScript the overlay is hidden via the existing `<noscript>` block.

### Scene

- Handle: chrome shaft with a darker knurled grip sleeve, bump-mapped diamond pattern, and machined end bands.
- Plates: lathe-turned rubber profiles with chamfered edges, inner loadable plates, steel bolt stems, end caps, and hex sockets.
- Branding: accent rings on the plate circumference, outer faces, and collars.
- Lighting: PMREM environment from three's `RoomEnvironment`, plus a key light, accent fill, and rim light for metal reflections.
- A CSS shadow grounds the floating object.
- The dumbbell rotates slowly and floats once assembled. During assembly the plates slide in along the handle; under `prefers-reduced-motion: reduce`, the final assembled pose is shown statically.

### Accessibility

- The overlay is `role="status"` with a localized `aria-label`; the canvas is decorative.
- The visible wordmark and progress bar communicate loading without exposing a fake percentage.

## Acceptance Criteria

- `npm run build` and `npm run lint` pass.
- Loader appears on a hard page load and disappears without blocking interaction.
- Dumbbell begins unassembled and is fully assembled within the 3s loading window.
- Loader does not reappear on client navigation or locale switching.
- Reduced motion keeps the dumbbell static and the progress bar static.
- JavaScript-disabled pages hide the overlay.
- WebGL failure still dismisses the overlay.
- `PROJECT_PROGRESS.md` task 10 row → `done`.
