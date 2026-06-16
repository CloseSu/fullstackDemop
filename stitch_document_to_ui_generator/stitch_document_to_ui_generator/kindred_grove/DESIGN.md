# Design System Specification: The Sanctuary Editorial

## 1. Overview & Creative North Star
**Creative North Star: "The Living Sanctuary"**

This design system rejects the clinical, cold nature of traditional animal shelter interfaces in favor of a "High-End Editorial" experience. We are not building a database; we are curating a digital home for vulnerable lives. 

To move beyond the "template" look, this system utilizes **Organic Asymmetry** and **Tonal Depth**. By breaking the rigid 12-column grid with overlapping images and intentional "white space as a feature," we create a rhythm that feels human, empathetic, and premium. The goal is to make every donor feel like they are flipping through a high-end coffee table book about hope, and every admin feel they are working within a sophisticated, calm workspace.

---

## 2. Colors & Surface Philosophy

The palette is rooted in the earth: Soft Sage (`primary`) represents the healing process, while Warm Terracotta (`secondary`) represents the hearth and home. The Cream (`surface`) acts as the "fine paper" upon which our story is told.

### The "No-Line" Rule
Standard 1px solid borders are strictly prohibited for sectioning. Boundaries must be defined solely through background color shifts or subtle tonal transitions. 
- Use `surface-container-low` sections sitting on a `surface` background to define content blocks.
- Transitioning from `surface` to `surface-container-highest` creates a natural "structural" break without the visual noise of a line.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers—like stacked sheets of fine, heavy-weight paper.
- **Base Layer:** `surface` (#fcf9f0) or `background`.
- **Primary Content Blocks:** `surface-container-low` (#f6f3ea).
- **Interactive Cards:** `surface-container-lowest` (#ffffff).
- **Secondary Utility (Admins):** `surface-container-high` (#ebe8df).

### The "Glass & Gradient" Rule
To add "soul" to the digital interface:
- **Floating Elements:** Use Glassmorphism for navigation bars and floating action cards. Apply `surface` at 80% opacity with a `20px` backdrop-blur.
- **Signature Textures:** For Hero sections and primary CTAs, use a subtle linear gradient (Top-Left to Bottom-Right) transitioning from `primary` (#476644) to `primary_container` (#87a982). This provides a soft, luminous quality that flat colors lack.

---

## 3. Typography

The typographic system relies on a high-contrast scale to create an editorial feel.

- **Display & Headlines (Plus Jakarta Sans):** These are our "Voice." They should be used with generous leading (1.2) and tracking (-0.02) to feel authoritative and modern. The dramatic scale of `display-lg` (3.5rem) should be used for emotional impact statements.
- **Title & Body (Manrope):** This is our "Empathy." Manrope provides a friendly, approachable geometric structure. 
- **Hierarchy of Trust:** Use `title-lg` for animal names and `body-md` for their backstories. Ensure a clear vertical rhythm where the gap between a headline and its body is significantly smaller than the gap between the body and the next element.

---

## 4. Elevation & Depth

We avoid the "floating in a void" look of standard Material Design. Depth is achieved through **Tonal Layering**.

- **The Layering Principle:** Instead of shadows, place a `surface-container-lowest` card on a `surface-container-low` section. The subtle shift in cream tones provides a "soft lift" that feels premium.
- **Ambient Shadows:** When a floating effect is required (e.g., a "Donate Now" modal), use an "Extra-Diffused" shadow: 
    - `X: 0, Y: 12, Blur: 40px, Spread: 0`
    - Color: `on_surface` (#1c1c17) at **5% opacity**. This mimics natural sunlight rather than a computer-generated drop shadow.
- **The "Ghost Border" Fallback:** If a border is required for accessibility (e.g., in high-density admin tables), use `outline_variant` at **15% opacity**. Never use a 100% opaque border.
- **Glassmorphism:** Use semi-transparent surface tokens for "overlays." When an image is behind a text block, use a `surface` container at 70% opacity with a backdrop-blur to maintain readability while keeping the animal's photo integrated into the UI.

---

## 5. Components

### Buttons
- **Shape:** Use the `xl` (3rem) or `full` roundedness scale. 
- **Primary:** `primary` background with `on_primary` text. Use a subtle inner-glow (top-down white gradient at 10% opacity) to make the button feel tactile.
- **Secondary (Donor focus):** `secondary` background. This is reserved for "High Emotion" actions like "Adopt Me" or "Emergency Fund."

### Cards & Animal Profiles
- **Style:** No dividers. Use `DEFAULT` (1rem) roundedness for small cards and `lg` (2rem) for featured profiles.
- **Layout:** Use "Negative Space Headers." Ensure the animal's name has at least `2rem` of padding around it to breathe.
- **Admin Lists:** Forbid the use of divider lines. Separate list items using a subtle `surface-container` background shift on hover.

### Inputs & Interaction
- **Input Fields:** Soft `surface-container-highest` backgrounds with no border. On focus, transition to a 1px `primary` ghost-border.
- **Icons:** Heart and Paw icons must be custom-drawn with rounded terminals (ends) to match the `plusJakartaSans` weight. Never use sharp-edged icons.

### Custom Component: The "Impact Card"
A floating, glassmorphic card that sits partially over a high-resolution photo of an animal. It uses `surface` at 80% opacity, `backdrop-blur`, and contains a `headline-sm` call to action.

---

## 6. Do's and Don'ts

### Do:
- **Asymmetry:** Let images bleed off one side of the container while text is centered.
- **Tonal Transition:** Use `surface-dim` to define the footer area rather than a hard line.
- **Generous Leading:** Increase line height for body text to 1.6 to enhance readability for older donors.
- **Human-Centric Copy:** Use the `label-md` token for "technical" data (e.g., Weight: 12lbs) but keep it secondary to the emotional narrative.

### Don't:
- **Never** use pure black (#000000) for text. Use `on_surface` (#1c1c17) to keep the contrast soft.
- **Never** use the default 4px rounded corners. It looks like a legacy bootstrap site. Use `DEFAULT` (1rem) as your minimum.
- **Avoid** the "Grid Lock." If every element is perfectly aligned in a box, the design loses its "Sanctuary" soul. Let elements overlap by 16px to 32px to create depth.
- **No Hard Shadows:** If a shadow looks like a shadow, it’s too dark. It should feel like a "glow of depth."