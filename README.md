# Design Tokens & Style Dictionary Integration Demo

This repository is an interactive demonstration project illustrating how to integrate modern **Design Tokens** into a frontend web application using standard specifications and automation tools.

---

## Purpose of the Project

The goal of this project is to showcase a production-ready workflow for bridging the gap between designers (working in tools like Figma) and developers. It demonstrates how to consume design decisions (colors, spacing, typography, borders) defined in a platform-agnostic way, compile them automatically, and use them to power a dynamic-themed web user interface.

---

## Industry Standards & Tools Used

### 1. W3C Design Tokens Community Group (DTCG) Standard

To prevent lock-in to specific design tools, this project uses the official format specified by the **W3C Design Tokens Community Group (DTCG)**.

- Design decisions are stored in a standard **JSON** format.
- Token metadata keys are prefixed with a dollar sign (such as `$value`, `$type`, and `$description`) to distinguish them from nested token groups.
- This ensures that any compatible tool can export and process these files seamlessly.

### 2. Amazon Style Dictionary

We use **Style Dictionary v4** (a build system by Amazon) to process these JSON files. Style Dictionary resolves references (e.g., pointing a semantic color alias to a global hex code) and compiles the tokens into target platforms. In this web-focused project, it outputs standard CSS custom properties (variables).

---

## Architecture & How It Works

The token structure is divided into layers to maximize flexibility and support dynamic theming:

```
[ Globals (Base Palette) ] ──► [ Semantic Themes (Light/Dark) ] ──► [ Compiled CSS Variables ]
```

1. **Token Separation**:
   - **`tokens/globals.json`**: Defines the base raw values (palette colors, spacing scales, border-radii).
   - **`tokens/themes/theme-light.json`**: Mapea semantic aliases (e.g., `--semantic-color-bg-canvas`) to global reference tokens for the light theme.
   - **`tokens/themes/theme-dark.json`**: Mapea the same semantic aliases to darker values for the dark theme.

2. **Compilation**:
   The build script (`build.js`) compiles these into separate stylesheets under `build/css/`:
   - `theme-light.css` (attached to `:root, [data-theme="light"]`, containing globals and light semantic properties).
   - `theme-dark.css` (attached to `[data-theme="dark"]`, containing only dark semantic overrides).

3. **Loading & CSS Cascade Order**:
   In [index.html](index.html), stylesheets are imported in a strict sequential order to allow correct cascading:
   - **First**: The compiled design tokens stylesheets (`theme-light.css` and `theme-dark.css`) are loaded. This declares all CSS custom properties on the HTML document.
   - **Second**: The component stylesheet (`style.css`) is loaded. This stylesheet _references_ the compiled custom properties (e.g., `background-color: var(--semantic-color-bg-canvas);`).

---

## Getting Started

### Installation

Install the project dependencies (including `style-dictionary`):

```bash
npm install
```

### Compile Design Tokens

Run the compilation pipeline to generate the CSS assets:

```bash
npm run build-tokens
```
