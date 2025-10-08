# AI Creative Portal (Void Dreams)

A modern web application built with React, TypeScript, and Vite. This project was originally scaffolded by the [Lovable](https://lovable.dev) AI development platform.

**Note:** This README has been updated to reflect the project's technical details more accurately. The original Lovable README can be found in the commit history.

## Project Purpose

Based on the project's name, this application is likely intended to be a web portal for AI-driven creative tools, possibly for generating art, music, or text based on user prompts. The inclusion of 3D libraries (`three`, `react-three/fiber`) suggests it may have features for generating or displaying 3D models.

*(TODO: Add a more detailed description of what this application does, its target audience, and its key features.)*

## Technology Stack

- **Framework:** React
- **Build Tool:** Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **3D/Animation:** Three.js, React Three Fiber, Framer Motion, GSAP

## Getting Started

1.  **Clone the repository.**
2.  **Install Dependencies:**
    ```bash
    # This project uses Bun
    bun install
    ```
3.  **Start the Development Server:**
    ```bash
    bun run dev
    ```

## Dependency Anomaly

Please be aware that the `three` package in `package.json` points to a non-standard, file-based dependency. This may cause issues with package managers other than the one used to create it (likely Bun). If you encounter issues, you may need to resolve this dependency manually.