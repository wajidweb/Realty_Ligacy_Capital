# Project Plan: Realty Legacy Capital Static Website

## 1. Executive Summary
**Realty Legacy Capital** is a luxury private investment platform focused on institutional-grade, asset-backed opportunities in Malta and Southern Europe. This project involves the development of a high-end, static website using **Next.js** and **Tailwind CSS**. The site must serve as a digital flagship that conveys exclusivity, wealth preservation, and institutional discipline.

---

## 2. Strategic Brand Positioning
Based on the Brand Manual, the website must embody two specific archetypes:
*   **The Steward:** Signalling trust, stability, and the protection of capital.
*   **The Architect:** Signalling vision, intelligent structuring, and long-term creation.

**Core Values to Project:**
*   Sophistication & Calm
*   Intelligence & Exclusivity
*   Enduring Value (Legacy)

**Positioning Note:** The site must explicitly differentiate the company from "Real Estate Agencies" or "Property Marketers." It is a **Private Investment Platform.**

---

## 3. Visual Identity System (Tailwind CSS Configuration)

To ensure consistency, the following brand specifications will be baked into the Tailwind configuration:

### 3.1 Color Palette
*   **Primary Navy:** `#0D1B2A` (Authority, Stability)
*   **Matte Gold:** `#C9A15B` (Wealth, Premium Positioning)
*   **Sand:** `#E7DCC3` (Heritage, Malta Limestone)
*   **Stone Grey:** `#B5B7BA` (Modernity, Balance)
*   **Charcoal:** `#1E1E1F` (Depth, Sophistication)

### 3.2 Typography
*   **Headlines:** `Playfair Display` (Serif) - Signals luxury and editorial authority.
*   **Body:** `Inter` (Sans-Serif) - Signals clarity, modernity, and readability.

### 3.3 UI Principles
*   **Minimal:** Strip away unnecessary elements.
*   **Elegant:** Use fine lines and intentional alignment.
*   **Spacious:** High padding and margins (`py-24`, `px-12` or more).
*   **Cinematic:** Use large, high-quality imagery with subtle parallax or fade effects.

---

## 4. Information Architecture (Site Map)

Since this is a static website, we will implement a high-impact single-page scroll or a minimal multi-page structure.

### Section 1: Hero (The Gate)
*   **Content:** "Access Institutional-Grade Investment Opportunities..."
*   **CTA:** "By Invitation Only" – Request Investor Access / Download Memorandum.
*   **Visual:** Full-screen cinematic aerial of the Maltese coastline.

### Section 2: Credibility Strip (Social Proof)
*   **Stats:** 
    *   2.9M+ Annual Visitors
    *   €3.2B Tourism Economy
    *   EU Member State
    *   Prime Mediterranean Investment Hub

### Section 3: Investment Philosophy
*   **Messaging:** "Structured Investments. Real Assets. Enduring Legacy."
*   **Focus:** Capital preservation, long-term appreciation, and operational resilience.

### Section 4: Strategic Investment Sectors
Interactive grid displaying the four pillars:
1.  **Premium Real Estate:** Hospitality-led mixed-use.
2.  **Health & Wellness:** Private healthcare and longevity concepts.
3.  **Technology & Digital Infrastructure:** AI-aligned and future-focused ventures.
4.  **Transport & Strategic Mobility:** Logistics and regional connectivity.

### Section 5: Flagship Platform (Sliema, Malta)
Detailed showcase of the inaugural asset:
*   **Structure:** 6 independent revenue streams (Boutique Hotel, Rooftop Restaurant, Private Members Club, Office Suites, Conference Facilities, English Language School).
*   **Investment Overview:** Prime location, €3.7M platform, 8-year horizon.

### Section 6: Strategy & Differentiators
*   **Market Intelligence:** Local Malta expertise + regulatory insight.
*   **Global Network:** Family offices, institutional partners, and strategic operators.

### Section 7: Investment Products
*   **Equity Participation:** Direct asset participation and long-term appreciation.
*   **Secured Debt Instruments:** Fixed-income, asset-backed security, predictable yield.

### Section 8: Final CTA & Footer
*   **Copy:** "Private Access. Institutional Vision."
*   **Form:** Lead capture for "Schedule Private Consultation."
*   **Legal:** Footer statement regarding the platform's focus.

---

## 5. Technical Implementation Plan (Next.js + Tailwind)

### 5.1 Tech Stack
*   **Framework:** Next.js (App Router)
*   **Styling:** Tailwind CSS
*   **Icons:** Lucide React (minimalist stroke icons)
*   **Animations:** Framer Motion (for "Sophisticated & Calm" scroll reveals)
*   **Deployment:** Vercel or Netlify (Static Export)

### 5.2 Component Breakdown
*   `Navbar.tsx`: Transparent to solid transition on scroll.
*   `Hero.tsx`: High-z-index text over a darkened video/image background.
*   `StatGrid.tsx`: Animating numbers for the Credibility Strip.
*   `SectorCard.tsx`: Hover-effect cards for the four investment sectors.
*   `PortfolioShowcase.tsx`: A "blueprint" style layout for the Sliema asset.
*   `ContactForm.tsx`: Custom styled inputs with Gold/Navy accents.

---

## 6. Content & Copy Guidelines

### 6.1 Tone of Voice
*   **Do:** Use "Precise, Controlled, Sophisticated" language. Use numbers and specifics.
*   **Don't:** Use hype, superlatives (e.g., "The best ever"), or aggressive sales language.

### 6.2 CTA Language
*   **Approved:** "Request Investor Access", "View Opportunities", "Schedule Consultation".
*   **Forbidden:** "Buy Now", "Join Today", "Sign Up".

### 6.3 Imagery Requirements
*   **Mandatory:** Malta architecture, coastal aerials, luxury interiors.
*   **Forbidden:** Generic stock photos, handshakes, flashy/neon visuals.

---

## 7. Roadmap & Milestones
1.  **Phase 1: Setup & Config:** Tailwind theme setup (colors/fonts).
2.  **Phase 2: Hero & Identity:** Implementation of the first fold and navigation.
3.  **Phase 3: Core Sections:** Building the Philosophy and Sector grids.
4.  **Phase 4: Flagship Showcase:** Detailed layout for the Sliema asset.
5.  **Phase 5: Refinement:** Adding Framer Motion reveals and cinematic transitions.
6.  **Phase 6: Deployment:** Static export and final review.
