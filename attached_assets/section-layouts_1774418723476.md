# Section Layout Blueprints — Fortified Technologies
Extracted: 2026-03-25
Source: https://fortified-tech.com/

This file documents the **internal layout structure** of every section on each page.
Use it as the structural blueprint when rebuilding in Replit — it shows exactly how
content is arranged inside each section (column counts, element types, order, and nesting).

---

## How to Read This File

```
[SECTION] — top-level page section
  [COLUMN: row/column, width%] — sub-container defining the layout
    [WIDGET TYPE] — leaf element with key properties
```

**Widget types:**
- `[H1/H2/H3]` — heading with text, color, font-size
- `[TEXT BLOCK]` — paragraph/text content
- `[IMAGE]` — image widget with filename and alt
- `[BUTTON]` — CTA button with text, href, colors
- `[ICON-BOX]` — icon + title + description block (most common service card pattern)
- `[LOOP GRID]` — dynamic post/article grid (auto-populated from CMS)
- `[ACCORDION]` — FAQ accordion
- `[LOGO SLIDER]` — partner/client logo carousel
- `[FORM]` — contact/lead form
- `[SPACER]` / `[DIVIDER]` — layout spacing elements

**Section types:**
- `flex-boxed` — max-width container centered on page (most common)
- `flex-full` — full browser width
- `grid` — CSS grid layout (used for card grids)

---

## Page: home
URL: `https://fortified-tech.com/`

### Section 1: "SECURE YOUR BUSINESS WITH SEAMLESS TECHNOLOGY INTEGRATION"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `transparent` |
| Background Image | CSS `background-image` — https://fortified-tech.com/wp-content/uploads/2025/11/CY53-E_BBox_In_Situ_BG.png |
| Padding Top | `0px` |
| Padding Bottom | `0px` |
| Min Height | `830px` |

**Layout tree:**
```
[COLUMN: column, 66% wide]
  [H1] "SECURE YOUR BUSINESS WITH SEAMLESS TECHNOLOGY INTEGRATION" — color: rgb(255, 255, 255), size: 46px
  [H5] "Deliver confidence, security, and reliability where it matters most for you." — color: rgb(244, 245, 241), size: 20px
  [COLUMN: row, 100% wide]
    [BUTTON] "Explore Our Services" → https://fortified-tech.com/services/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
    [BUTTON] "Request A Quote" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
    [BUTTON] "Book a Virtual Call" → https://outlook.office.com/book/FortifiedTechSales@tpcom.ca/?ismsaljsauthenabled=true | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

### Section 2: "YOUR LOCAL SECURITY PARTNER"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 3 |
| Column Widths | 19% / 54% / 36% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[IMAGE] fortified-technologies_horizontal-icon_volt-navy-1024x154.png | alt: ""
[H2] "YOUR LOCAL SECURITY PARTNER" — color: rgb(0, 31, 62), size: 40px
[SPAN] "Bridging advanced technology with your real-world needs." — color: rgba(0, 0, 0, 0.75), size: 18px
```

---

### Section 3: "TAILORED SOLUTIONS FOR COMPLEX CHALLENGES"

| Property | Value |
|---|---|
| Type | `grid` |
| Columns | 3 |
| Column Widths | 29% / 29% / 29% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 32% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [SPACER] height: 50px
  [COLUMN: column, 100% wide]
    [H3] "TAILORED SOLUTIONS FOR COMPLEX CHALLENGES" — color: rgb(0, 31, 62), size: 24px
    [ICON LIST] 1 items: Access 7+ integrated systems; from surveillance to air quali
    [BUTTON] "Learn More" →  | bg: rgb(255, 255, 255) | color: rgb(0, 31, 62)
[COLUMN: column, 32% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [SPACER] height: 50px
  [COLUMN: column, 100% wide]
    [H3] "SIMPLIFIED MANAGEMENT PLATFORMS" — color: rgb(0, 31, 62), size: 24px
    [ICON LIST] 1 items: Manage everything easily; through a single, intuitive platfo
    [BUTTON] "Explore Now" →  | bg: rgb(255, 255, 255) | color: rgb(0, 31, 62)
[COLUMN: column, 32% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [SPACER] height: 50px
  [COLUMN: column, 100% wide]
    [H3] "UNMATCHED CUSTOMER SUPPORT" — color: rgb(0, 31, 62), size: 24px
    [ICON LIST] 1 items: Receive dedicated support with expert guidance focused on yo
    [BUTTON] "Contact Us" →  | bg: rgb(255, 255, 255) | color: rgb(0, 31, 62)
```

---

### Section 4: "THE FORTIFIED DIFFERENCE"

| Property | Value |
|---|---|
| Type | `flex-full` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 96% wide | bg: rgb(244, 245, 241)]
  [COLUMN: row, 100% wide]
    [COLUMN: row, 45% wide]
      [COLUMN: column, undefined | bg: undefined]
      [COLUMN: column, undefined | bg: undefined]
    [COLUMN: column, 45% wide]
      [SPAN] "About Us" — color: rgba(0, 0, 0, 0.75), size: 12px
      [H2] "THE FORTIFIED DIFFERENCE" — color: rgb(0, 31, 62), size: 46px
      [TEXT BLOCK] "At Fortified Technologies, we don’t invent the platforms, we make them work for you...."
      [COLUMN: column, undefined | bg: undefined]
  [COLUMN: column, 100% wide]
    [COLUMN: column, 95% wide]
      [H2] "PROUDLY TRUSTED BY:" — color: rgb(0, 31, 62), size: 46px
      [WIDGET: shortcode.default]
      [WIDGET: shortcode.default]
```

---

### Section 5: "OUR VALUE IS IN BRIDGING THE GAP BETWEEN POWERFUL TECHNOLOGIES AND REA"

| Property | Value |
|---|---|
| Type | `flex-full` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 96% wide | bg: rgb(0, 31, 62)]
  [COLUMN: column, 100% wide]
    [SPAN] "Why Choose Fortified Technologies?" — color: rgb(0, 31, 62), size: 12px
    [DIVIDER]
    [H2] "OUR VALUE IS IN BRIDGING THE GAP BETWEEN POWERFUL TECHNOLOGIES AND REAL-WORLD APPLICATION. WE SPECIA" — color: rgb(216, 225, 229), size: 46px
  [COLUMN: row, 100% wide]
    [COLUMN: column, 27% wide]
      [ICON-BOX] icon-position: top | title: "COMPREHENSIVE PORTFOLIO" | desc: "You gain access to a complete suite of integrated security, ..."
    [COLUMN: column, 100%]
    [COLUMN: column, 27% wide]
      [ICON-BOX] icon-position: top | title: "SIMPLIFIED MANAGEMENT" | desc: "You manage all your systems from one intuitive platform...."
    [COLUMN: column, 100%]
    [COLUMN: column, 27% wide]
      [ICON-BOX] icon-position: top | title: "DEDICATED SUPPORT" | desc: "You receive ongoing guidance to ensure your solutions contin..."
```

---

### Section 6: "SERVING INDUSTRIES ACROSS CANADA"

| Property | Value |
|---|---|
| Type | `flex-full` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 96% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 100% wide]
    [COLUMN: row, 100% wide]
      [COLUMN: column, undefined | bg: undefined]
      [COLUMN: column, undefined | bg: undefined]
```

---

### Section 7: "TRUSTED BY BUSINESSES, PROVEN BY RESULTS."

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Column Widths | 53% / 36% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 58% wide]
  [SPAN] "Our Services" — color: rgba(0, 0, 0, 0.75), size: 12px
  [H2] "TRUSTED BY BUSINESSES, PROVEN BY RESULTS." — color: rgb(0, 31, 62), size: 46px
[SPAN] "Our value is in bridging the gap between powerful technologies and real-world application. Discover " — color: rgba(0, 0, 0, 0.75), size: 18px
```

---

### Section 8: "Section 8"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[LOOP GRID] 9 items, 4 columns
```

---

### Section 9: "Section 9"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 100% wide | bg: rgb(0, 31, 62)]
  [COLUMN: column, 100% wide]
    [CAROUSEL] 5 slides
  [COLUMN: column, 100% wide]
    [H5] "What Our Clients Say" — color: rgb(244, 245, 241), size: 20px
    [COLUMN: row, 83% wide]
      [COLUMN: column, undefined | bg: undefined]
      [BUTTON] "Read All Testimonials" → https://fortified-tech.com/customers/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
  [COLUMN: column, 100% wide]
    [H5] "What Our Clients Say" — color: rgb(244, 245, 241), size: 20px
    [COLUMN: row, 83% wide]
      [COLUMN: column, undefined | bg: undefined]
      [BUTTON] "Read All Testimonials" → https://fortified-tech.com/customers/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

### Section 10: "START TODAY WITH FORTIFIED TECHNOLOGIES"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 60% wide]
  [SPAN] "Get In Touch" — color: rgba(0, 0, 0, 0.75), size: 12px
  [H2] "START TODAY WITH FORTIFIED TECHNOLOGIES" — color: rgb(0, 31, 62), size: 46px
```

---

### Section 11: "Section 11"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 2 |
| Column Widths | 96% / 96% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 100% wide]
[COLUMN: row, 100% wide]
  [COLUMN: column, 38% wide | bg: rgba(0, 31, 62, 0.4)]
    [COLUMN: column, 100% wide]
      [H5] "Have a Question for us?" — color: rgb(255, 255, 255), size: 20px
      [SPAN] "Fill out the form, and let’s talk about how we can support your business with tailored solutions." — color: rgb(255, 255, 255), size: 18px
      [BUTTON] "Get in Touch" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
    [COLUMN: column, 100% wide | bg: rgb(244, 245, 241)]
      [COLUMN: column, undefined | bg: undefined]
      [DIVIDER]
      [COLUMN: column, undefined | bg: undefined]
  [COLUMN: column, 48% wide]
    [COLUMN: row, 100% wide | bg: rgb(0, 31, 62)]
      [IMAGE] fortified-technologies_horizontal-icon_volt-steel-300x46.png | alt: ""
      [H5] "Fortified Technologies Gallery" — color: rgb(255, 255, 255), size: 20px
    [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
      [GALLERY] ? images
      [DIVIDER]
      [COLUMN: column, undefined | bg: undefined]
```

---

### Section 12: "ELEVATE SECURITY.
SIMPLIFY MANAGEMENT.
GET STARTED TODAY."

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `rgb(0, 31, 62)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 100% wide]
  [H3] "ELEVATE SECURITY.
SIMPLIFY MANAGEMENT.
GET STARTED TODAY." — color: rgb(216, 225, 229), size: 46px
  [H5] "Have questions about how these solutions support your organization? Let’s talk about what you need." — color: rgb(244, 245, 241), size: 20px
  [BUTTON] "Get In Touch" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

## Page: proactive-security
URL: `https://fortified-tech.com/services/proactive-security/`

### Section 1: "SECURITY AS A PLATFORM (SAAP)"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 2 |
| Column Widths | 90% / 90% / 90% |
| Background | `rgb(244, 245, 241)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: row, 100% wide]
  [SPAN] "Home" — color: rgba(0, 0, 0, 0.75), size: 18px
  [SPAN] "> Services" — color: rgba(0, 0, 0, 0.75), size: 18px
  [SPAN] "> Proactive Security" — color: rgba(0, 0, 0, 0.75), size: 18px
[DIVIDER]
[COLUMN: column, 100% wide]
  [H1] "SECURITY AS A PLATFORM (SAAP)" — color: rgb(0, 31, 62), size: 46px
  [WIDGET: theme-post-excerpt.default]
```

---

### Section 2: "THE FUTURE OF PHYSICAL SECURITY"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 2 |
| Column Widths | 45% / 41% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 50% wide]
[COLUMN: column, 45% wide]
  [SPAN] "What We Do" — color: rgba(0, 0, 0, 0.75), size: 12px
  [H2] "THE FUTURE OF PHYSICAL SECURITY" — color: rgb(0, 31, 62), size: 46px
  [TEXT BLOCK] "..."
  [TEXT BLOCK] "..."
  [COLUMN: row, 100% wide]
    [ICON LIST] 5 items: Video Surveillance / Access Control / Alerts & incidents
    [ICON LIST] 2 items: Environmental and Air Quality Monitoring / Workplace/ Guest Management
  [TEXT BLOCK] "..."
  [COLUMN: row, 100% wide]
    [BUTTON] "Connect Us Now" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

### Section 3: "YOU STAY IN COMMAND"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Column Widths | 7% / 90% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[SPAN] "Why Choose Us" — color: rgba(0, 0, 0, 0.75), size: 12px
[COLUMN: row, 100% wide]
  [COLUMN: column, 58% wide]
    [H2] "YOU STAY IN COMMAND" — color: rgb(0, 31, 62), size: 46px
  [SPAN] "You stay in control of your security environment by identifying issues early and responding before t" — color: rgba(0, 0, 0, 0.75), size: 18px
```

---

### Section 4: "Section 4"

| Property | Value |
|---|---|
| Type | `grid` |
| Columns | 4 |
| Column Widths | 22% / 22% / 22% / 22% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 24% wide | bg: rgb(244, 245, 241)]
  [H4] "Improved Efficiency" — color: rgb(0, 31, 62), size: 20px
  [TEXT BLOCK] "..."
[COLUMN: column, 24% wide | bg: rgb(244, 245, 241)]
  [H4] "Enhanced Security" — color: rgb(0, 31, 62), size: 20px
  [TEXT BLOCK] "..."
[COLUMN: column, 24% wide | bg: rgb(244, 245, 241)]
  [H4] "Cost-Effective & Simple" — color: rgb(0, 31, 62), size: 20px
  [TEXT BLOCK] "..."
[COLUMN: column, 24% wide | bg: rgb(244, 245, 241)]
  [H4] "Flexibility" — color: rgb(0, 31, 62), size: 20px
  [TEXT BLOCK] "..."
```

---

### Section 5: "ADVANCED SECURITY, DELIVERED BY FORTIFIED"

| Property | Value |
|---|---|
| Type | `flex-full` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 96% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 50% wide]
    [SPAN] "Our Process" — color: rgba(0, 0, 0, 0.75), size: 12px
    [H2] "ADVANCED SECURITY, DELIVERED BY FORTIFIED" — color: rgb(0, 31, 62), size: 46px
    [TEXT BLOCK] "Fortified Technologies integrates industry-leading Command Platforms to give clients a truly unified approach to physica..."
    [COLUMN: column, 100% wide]
      [H5] "One Platform. Expertly Implemented. Fully Optimized." — color: rgb(0, 31, 62), size: 20px
      [TEXT BLOCK] "Through the advanced security platforms, clients gain a single, cloud-based dashboard that brings together video securit..."
    [COLUMN: column, 100% wide]
      [H5] "From Platform to Performance" — color: rgb(0, 31, 62), size: 20px
      [TEXT BLOCK] "..."
  [COLUMN: column, 40% wide]
    [IMAGE] fortified-technologies_favicon_brandicon_volt-1024x1024.png | alt: ""
```

---

### Section 6: "Section 6"

| Property | Value |
|---|---|
| Type | `flex-full` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 96% wide]
  [COLUMN: row, 100% wide]
    [BUTTON] "View On YouTube" → https://www.youtube.com/watch?v=QwSngXrWUoc&t=1s | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

### Section 7: "POWERFUL FEATURES DESIGNED FOR COMPREHENSIVE PROTECTION"

| Property | Value |
|---|---|
| Type | `flex-full` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 96% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 100% wide]
    [COLUMN: row, 100% wide]
      [COLUMN: column, undefined | bg: undefined]
      [COLUMN: column, undefined | bg: undefined]
```

---

### Section 8: "START YOUR
JOURNEY WITH US TODAY"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `rgb(0, 31, 62)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 100% wide]
  [H3] "START YOUR
JOURNEY WITH US TODAY" — color: rgb(216, 225, 229), size: 46px
  [H5] "Find out how Fortified Technologies can raise your business’ security and connectivity." — color: rgb(244, 245, 241), size: 20px
  [BUTTON] "Build A Quote" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

## Page: access-control
URL: `https://fortified-tech.com/services/access-control/`

### Section 1: "ACCESS CONTROL"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 2 |
| Column Widths | 90% / 90% / 90% |
| Background | `rgb(244, 245, 241)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: row, 100% wide]
  [SPAN] "Home" — color: rgba(0, 0, 0, 0.75), size: 18px
  [SPAN] "> Services" — color: rgba(0, 0, 0, 0.75), size: 18px
  [SPAN] "> Access Control" — color: rgba(0, 0, 0, 0.75), size: 18px
[DIVIDER]
[COLUMN: column, 100% wide]
  [H1] "ACCESS CONTROL" — color: rgb(0, 31, 62), size: 46px
  [WIDGET: theme-post-excerpt.default]
```

---

### Section 2: "THE NEW ERA OF INTEGRATED SECURITY SOLUTIONS"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 2 |
| Column Widths | 45% / 41% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 50% wide]
[COLUMN: column, 45% wide]
  [SPAN] "What We Do" — color: rgba(0, 0, 0, 0.75), size: 12px
  [H2] "THE NEW ERA OF INTEGRATED SECURITY SOLUTIONS" — color: rgb(0, 31, 62), size: 46px
  [TEXT BLOCK] "At Fortified Technologies, we specialize in integrating advanced access control solutions, delivering a seamless experie..."
  [COLUMN: row, 100% wide]
    [BUTTON] "Connect Us Now" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

### Section 3: "WHAT IS ADVANCED ACCESS CONTROL?"

| Property | Value |
|---|---|
| Type | `flex-full` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 96% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 45% wide]
    [SPAN] "What We Do" — color: rgba(0, 0, 0, 0.75), size: 12px
    [H2] "WHAT IS ADVANCED ACCESS CONTROL?" — color: rgb(0, 31, 62), size: 46px
    [TEXT BLOCK] "Advanced Access Control simplifies facility access with easy-to-deploy devices and cloud-based management, creating a sy..."
    [ICON LIST] 6 items: Cloud-Based Management - No on-premise servers required. Clo / Seamless Integration with Security Cameras – Link access con / AI-Powered Insights – Detect tailgating, unauthorized access
    [TEXT BLOCK] "Each camera integrates seamlessly with the cloud-based platform, ensuring real-time monitoring, AI-powered analytics, an..."
  [COLUMN: column, 50% wide]
    [IMAGE] fortified-technologies_favicon_brandicon_volt-1024x1024.png | alt: ""
```

---

### Section 4: "FORTIFIED ACCESS CONTROL SOLUTIONS"

| Property | Value |
|---|---|
| Type | `flex-full` |
| Columns | 1 |
| Background | `rgb(255, 255, 255)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 96% wide | bg: rgb(255, 255, 255)]
  [COLUMN: column, 100% wide]
    [COLUMN: row, 100% wide]
      [COLUMN: column, undefined | bg: undefined]
      [COLUMN: column, undefined | bg: undefined]
```

---

### Section 5: "Section 5"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 100% wide]
  [TEXT BLOCK] "Each access control device integrates seamlessly with the cloud-based platform, ensuring real-time monitoring, AI-powere..."
  [COLUMN: row, 100% wide]
    [BUTTON] "Learn More" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
    [BUTTON] "Connect Us Now" → https://fortified-tech.com/contact-us/ | bg: rgb(255, 255, 255) | color: rgb(0, 31, 62)
```

---

### Section 6: "HOW ACCESS CONTROL ENHANCES BUSINESS OPERATIONS"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Column Widths | 7% / 90% |
| Background | `rgb(245, 244, 241)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[SPAN] "Beyond Security" — color: rgba(0, 0, 0, 0.75), size: 12px
[COLUMN: column, 100% wide]
  [COLUMN: column, 60% wide]
    [H2] "HOW ACCESS CONTROL ENHANCES BUSINESS OPERATIONS" — color: rgb(0, 31, 62), size: 46px
  [SPAN] "Our intelligent access control solutions do more than just secure entry points—they help businesses " — color: rgba(0, 0, 0, 0.75), size: 18px
```

---

### Section 7: "OPERATIONAL INSIGHTS & EFFICIENCY"

| Property | Value |
|---|---|
| Type | `grid` |
| Columns | 3 |
| Column Widths | 29% / 29% / 29% |
| Background | `rgb(245, 244, 241)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 32% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [SPACER] height: 50px
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [H3] "OPERATIONAL INSIGHTS & EFFICIENCY" — color: rgb(0, 31, 62), size: 24px
    [ICON LIST] 3 items: People & Space Utilization – Monitor foot traffic patterns t / Queue & Wait Time Analysis – Identify bottlenecks in service / Inventory & Asset Tracking – Use video analytics to monitor 
[COLUMN: column, 32% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [SPACER] height: 50px
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [H3] "WORKPLACE SAFETY & COMPLIANCE" — color: rgb(0, 31, 62), size: 24px
    [ICON LIST] 3 items: Health & Safety Monitoring – Ensure compliance with workplac / Environmental Monitoring – Integrated sensors track air qual / Incident Documentation – Capture and analyze workplace incid
[COLUMN: column, 32% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [SPACER] height: 50px
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [H3] "ENHANCED CUSTOMER & EMPLOYEE EXPERIENCE" — color: rgb(0, 31, 62), size: 24px
    [ICON LIST] 3 items: Smart Access Control – Integrate surveillance with access co / AI-Powered Insights – Leverage facial recognition and behavi / Remote Monitoring & Management – Enable managers to oversee 
```

---

### Section 8: "YOUR TRUSTED VERKADA ACCESS CONTROL INTEGRATORS"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `rgb(0, 31, 62)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 100% wide]
  [H3] "YOUR TRUSTED VERKADA ACCESS CONTROL INTEGRATORS" — color: rgb(216, 225, 229), size: 46px
  [TEXT BLOCK] "At Fortified Technologies, we specialize in designing, integrating, and deploying Verkada access control solutions for b..."
  [BUTTON] "Build A Quote" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

## Page: intercom-systems
URL: `https://fortified-tech.com/services/intercom-systems/`

### Section 1: "INTERCOM SYSTEMS"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 2 |
| Column Widths | 90% / 90% / 90% |
| Background | `rgb(244, 245, 241)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: row, 100% wide]
  [SPAN] "Home" — color: rgba(0, 0, 0, 0.75), size: 18px
  [SPAN] "> Services" — color: rgba(0, 0, 0, 0.75), size: 18px
  [SPAN] "> Intercom Systems" — color: rgba(0, 0, 0, 0.75), size: 18px
[DIVIDER]
[COLUMN: column, 100% wide]
  [H1] "INTERCOM SYSTEMS" — color: rgb(0, 31, 62), size: 46px
  [WIDGET: theme-post-excerpt.default]
```

---

### Section 2: "CLOUD-MANAGED ENTRY COMMUNICATION, BUILT FOR MODERN OPERATIONS"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 2 |
| Column Widths | 45% / 41% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 50% wide]
[COLUMN: column, 45% wide]
  [SPAN] "What We Do" — color: rgba(0, 0, 0, 0.75), size: 12px
  [H2] "CLOUD-MANAGED ENTRY COMMUNICATION, BUILT FOR MODERN OPERATIONS" — color: rgb(0, 31, 62), size: 46px
  [TEXT BLOCK] "At Fortified Technologies we specialize in integrating advanced intercom solutions, delivering a seamless experience fro..."
  [COLUMN: row, 100% wide]
    [BUTTON] "Connect Us Now" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

### Section 3: "WHY INTERCOM?"

| Property | Value |
|---|---|
| Type | `flex-full` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 96% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 45% wide]
    [SPAN] "What We Do" — color: rgba(0, 0, 0, 0.75), size: 12px
    [H2] "WHY INTERCOM?" — color: rgb(0, 31, 62), size: 46px
    [TEXT BLOCK] "Cloud-managed video intercom systems combine high-definition video, clear audio, and smart access control, creating a se..."
    [ICON LIST] 6 items: Effortless Cloud-Based Call Management – Answer calls, manag / Integrated Video & Audio – See and speak with visitors in hi / Talkdown & Interject - Use the intercom as a two-way speaker
  [COLUMN: column, 50% wide]
    [IMAGE] fortified-technologies_favicon_brandicon_volt-1024x1024.png | alt: ""
```

---

### Section 4: "INTERCOM SOLUTIONS"

| Property | Value |
|---|---|
| Type | `flex-full` |
| Columns | 1 |
| Background | `rgb(255, 255, 255)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 96% wide | bg: rgb(255, 255, 255)]
  [COLUMN: column, 100% wide]
    [COLUMN: row, 100% wide]
      [COLUMN: column, undefined | bg: undefined]
      [COLUMN: column, undefined | bg: undefined]
```

---

### Section 5: "Section 5"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 100% wide]
  [TEXT BLOCK] "Each intercom integrates seamlessly into cloud-based platforms, ensuring real-time monitoring, AI-driven analytics, and ..."
  [COLUMN: row, 100% wide]
    [BUTTON] "Learn More" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
    [BUTTON] "Connect Us Now" → https://fortified-tech.com/contact-us/ | bg: rgb(255, 255, 255) | color: rgb(0, 31, 62)
```

---

### Section 6: "HOW INTERCOM ENHANCES BUSINESS OPERATIONS"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Column Widths | 7% / 90% |
| Background | `rgb(245, 244, 241)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[SPAN] "Beyond Security" — color: rgba(0, 0, 0, 0.75), size: 12px
[COLUMN: column, 100% wide]
  [COLUMN: column, 60% wide]
    [H2] "HOW INTERCOM ENHANCES BUSINESS OPERATIONS" — color: rgb(0, 31, 62), size: 46px
  [SPAN] "Intelligent intercom solutions do more than just manage entry points—they help businesses optimize o" — color: rgba(0, 0, 0, 0.75), size: 18px
```

---

### Section 7: "OPERATIONAL EFFICIENCY & WORKPLACE INTELLIGENCE"

| Property | Value |
|---|---|
| Type | `grid` |
| Columns | 3 |
| Column Widths | 29% / 29% / 29% |
| Background | `rgb(245, 244, 241)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 32% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [SPACER] height: 50px
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [H3] "OPERATIONAL EFFICIENCY & WORKPLACE INTELLIGENCE" — color: rgb(0, 31, 62), size: 24px
    [ICON LIST] 4 items: Visitor Management & Call Routing – Automate call workflows, / AI-Powered Call Analytics –Detect entry trends, unauthorized / AI-Powered Camera Analytics – Each intercom comes with a ful
[COLUMN: column, 32% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [SPACER] height: 50px
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [H3] "WORKPLACE SAFETY & COMPLIANCE" — color: rgb(0, 31, 62), size: 24px
    [ICON LIST] 3 items: Emergency Lockdown & Alerts – Instantly secure entry points  / Health & Safety Monitoring –Ensure compliance with workplace / Incident Documentation – Capture and analyze entry events to
[COLUMN: column, 32% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [SPACER] height: 50px
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [H3] "SMART ACCESS & REMOTE MANAGEMENT" — color: rgb(0, 31, 62), size: 24px
    [ICON LIST] 3 items: Integrated Access Control –Secure facilities with door acces / Mobile & Keycard Access– Enable secure entry with mobile cre / AI-Powered Security Insights – Detect tailgating, unauthoriz
```

---

### Section 8: "YOUR TRUSTED YOUR TRUSTED INTERCOM INTEGRATORS"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `rgb(0, 31, 62)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 100% wide]
  [H3] "YOUR TRUSTED YOUR TRUSTED INTERCOM INTEGRATORS" — color: rgb(216, 225, 229), size: 46px
  [TEXT BLOCK] "At Fortified Technologies we specialize in designing, integrating, and deploying  intercom solutions for businesses acro..."
  [BUTTON] "Build A Quote" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

## Page: live-video-alarm
URL: `https://fortified-tech.com/services/live-video-alarm/`

### Section 1: "LIVE VIDEO ALARM"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 2 |
| Column Widths | 90% / 90% / 90% |
| Background | `rgb(244, 245, 241)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: row, 100% wide]
  [SPAN] "Home" — color: rgba(0, 0, 0, 0.75), size: 18px
  [SPAN] "> Services" — color: rgba(0, 0, 0, 0.75), size: 18px
  [SPAN] "> Live Video Alarm" — color: rgba(0, 0, 0, 0.75), size: 18px
[DIVIDER]
[COLUMN: column, 100% wide]
  [H1] "LIVE VIDEO ALARM" — color: rgb(0, 31, 62), size: 46px
  [WIDGET: theme-post-excerpt.default]
```

---

### Section 2: "PROACTIVE DETERRENCE. REAL-TIME VERIFICATION. IMMEDIATE RESPONSE."

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 2 |
| Column Widths | 45% / 41% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 50% wide]
[COLUMN: column, 45% wide]
  [SPAN] "What We Do" — color: rgba(0, 0, 0, 0.75), size: 12px
  [H2] "PROACTIVE DETERRENCE. REAL-TIME VERIFICATION. IMMEDIATE RESPONSE." — color: rgb(0, 31, 62), size: 46px
  [TEXT BLOCK] "At Fortified Technologies, we revolutionize the traditional alarm system by providing our partners with the next generat..."
  [COLUMN: row, 100% wide]
    [BUTTON] "Connect Us Now" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

### Section 3: "WHAT IS AN ADVANCED ALARM?"

| Property | Value |
|---|---|
| Type | `flex-full` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 96% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 45% wide]
    [SPAN] "What We Do" — color: rgba(0, 0, 0, 0.75), size: 12px
    [H2] "WHAT IS AN ADVANCED ALARM?" — color: rgb(0, 31, 62), size: 46px
    [TEXT BLOCK] "Cloud-managed alarm system combines AI-powered threat detection, real-time alerts, and professional monitoring to give b..."
    [ICON LIST] 7 items: Cloud-Based Alarm Management – Arm, disarm, and monitor alar / AI-Powered Video Verification – Reduce false alarms with int / 24/7 Professional Monitoring - Trained agents verify alarms 
  [COLUMN: column, 50% wide]
    [IMAGE] fortified-technologies_favicon_brandicon_volt-1024x1024.png | alt: ""
```

---

### Section 4: "ALARM SOLUTIONS"

| Property | Value |
|---|---|
| Type | `flex-full` |
| Columns | 1 |
| Background | `rgb(255, 255, 255)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 96% wide | bg: rgb(255, 255, 255)]
  [COLUMN: column, 100% wide]
    [COLUMN: row, 100% wide]
      [COLUMN: column, undefined | bg: undefined]
      [COLUMN: column, undefined | bg: undefined]
```

---

### Section 5: "HOW ADVACNED ALARMS IMPROVE OPERATIONS"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Column Widths | 7% / 90% |
| Background | `rgb(245, 244, 241)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[SPAN] "Beyond Security" — color: rgba(0, 0, 0, 0.75), size: 12px
[COLUMN: column, 100% wide]
  [COLUMN: column, 60% wide]
    [H2] "HOW ADVACNED ALARMS IMPROVE OPERATIONS" — color: rgb(0, 31, 62), size: 46px
  [SPAN] "Advanced alarms are more than just intrusion detection systems—they help businesses create safer wor" — color: rgba(0, 0, 0, 0.75), size: 18px
```

---

### Section 6: "EMERGENCY PREPAREDNESS & INCIDENT RESPONSE"

| Property | Value |
|---|---|
| Type | `grid` |
| Columns | 2 |
| Column Widths | 44% / 44% |
| Background | `rgb(245, 244, 241)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 49% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [SPACER] height: 50px
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [H3] "EMERGENCY PREPAREDNESS & INCIDENT RESPONSE" — color: rgb(0, 31, 62), size: 24px
    [ICON LIST] 3 items: Fast Emergency Alerts –Verkada’s professional monitoring ens / Security Compliance & Documentation –Maintain detailed recor / Customizable Alarm Triggers – Set specific conditions for al
[COLUMN: column, 49% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [SPACER] height: 50px
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [H3] "OPERATIONAL EFFICIENCY & WORKPLACE SAFETY" — color: rgb(0, 31, 62), size: 24px
    [ICON LIST] 4 items: Automated Scheduling – Set custom arming and disarming sched / AI-Powered Threat Detection – Reduce false alarms by leverag / Multi-Site Management – Manage alarms across multiple locati
```

---

### Section 7: "YOUR TRUSTED ADVANCED ALARM INTEGRATION EXPERTS"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `rgb(0, 31, 62)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 100% wide]
  [H3] "YOUR TRUSTED ADVANCED ALARM INTEGRATION EXPERTS" — color: rgb(216, 225, 229), size: 46px
  [TEXT BLOCK] "At Fortified Technologies our team works closely with businesses to design, install, and optimize customized alarm syste..."
  [BUTTON] "Build A Quote" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

## Page: connectivity-solutions
URL: `https://fortified-tech.com/services/connectivity-solutions/`

### Section 1: "CONNECTIVITY SOLUTIONS"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 2 |
| Column Widths | 90% / 90% / 90% |
| Background | `rgb(244, 245, 241)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: row, 100% wide]
  [SPAN] "Home" — color: rgba(0, 0, 0, 0.75), size: 18px
  [SPAN] "> Services" — color: rgba(0, 0, 0, 0.75), size: 18px
  [SPAN] "> Connectivity Solutions" — color: rgba(0, 0, 0, 0.75), size: 18px
[DIVIDER]
[COLUMN: column, 100% wide]
  [H1] "CONNECTIVITY SOLUTIONS" — color: rgb(0, 31, 62), size: 46px
  [WIDGET: theme-post-excerpt.default]
```

---

### Section 2: "CONNECTIVITY BUILT FOR MODERN BUSINESS OPERATIONS"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 2 |
| Column Widths | 45% / 41% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 50% wide]
[COLUMN: column, 45% wide]
  [SPAN] "What We Do" — color: rgba(0, 0, 0, 0.75), size: 12px
  [H2] "CONNECTIVITY BUILT FOR MODERN BUSINESS OPERATIONS" — color: rgb(0, 31, 62), size: 46px
  [TEXT BLOCK] "As the world evolves, seamless connectivity is non-negotiable. Our Connectivity Solutions make certain that businesses r..."
  [COLUMN: row, 100% wide]
    [BUTTON] "Connect Us Now" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

### Section 3: "RELIABLE NETWORKS THAT POWER PRODUCTIVITY"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Column Widths | 7% / 90% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[SPAN] "Why Choose Us" — color: rgba(0, 0, 0, 0.75), size: 12px
[COLUMN: row, 100% wide]
  [COLUMN: column, 100% wide]
    [H2] "RELIABLE NETWORKS THAT POWER PRODUCTIVITY" — color: rgb(0, 31, 62), size: 46px
```

---

### Section 4: "Section 4"

| Property | Value |
|---|---|
| Type | `grid` |
| Columns | 4 |
| Column Widths | 22% / 22% / 22% / 22% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 24% wide | bg: rgb(244, 245, 241)]
  [H4] "Business Continuity" — color: rgb(0, 31, 62), size: 20px
  [TEXT BLOCK] "..."
[COLUMN: column, 24% wide | bg: rgb(244, 245, 241)]
  [H4] "Increased Productivity" — color: rgb(0, 31, 62), size: 20px
  [TEXT BLOCK] "..."
[COLUMN: column, 24% wide | bg: rgb(244, 245, 241)]
  [H4] "Secure Communication" — color: rgb(0, 31, 62), size: 20px
  [TEXT BLOCK] "..."
[COLUMN: column, 24% wide | bg: rgb(244, 245, 241)]
  [H4] "Easy Management" — color: rgb(0, 31, 62), size: 20px
  [TEXT BLOCK] "..."
```

---

### Section 5: "BUILT FOR PERFORMANCE, VISIBILITY, AND SCALE"

| Property | Value |
|---|---|
| Type | `flex-full` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 96% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 50% wide]
    [SPAN] "Our Process" — color: rgba(0, 0, 0, 0.75), size: 12px
    [H2] "BUILT FOR PERFORMANCE, VISIBILITY, AND SCALE" — color: rgb(0, 31, 62), size: 46px
    [TEXT BLOCK] "Our Connectivity Solutions ensure that businesses remain operationally resilient and connected, even in challenging circ..."
    [COLUMN: column, 100% wide]
      [H5] "Centralized Network Visibility & Remote Management" — color: rgb(0, 31, 62), size: 20px
      [TEXT BLOCK] "These solutions integrate with the Command Platform, giving IT teams the ability to monitor network performance, manage ..."
    [COLUMN: column, 100% wide]
      [H5] "Secure, Scalable Network Architecture by Design" — color: rgb(0, 31, 62), size: 20px
      [TEXT BLOCK] "This safeguards business continuity, allowing critical operations to continue uninterrupted, which is especially valuabl..."
  [COLUMN: column, 40% wide]
    [IMAGE] fortified-technologies_favicon_brandicon_volt-1024x1024.png | alt: ""
```

---

### Section 6: "FORTIFIED ACCESS CONTROL SOLUTIONS"

| Property | Value |
|---|---|
| Type | `flex-full` |
| Columns | 1 |
| Background | `rgb(255, 255, 255)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 96% wide | bg: rgb(255, 255, 255)]
  [COLUMN: column, 100% wide]
    [COLUMN: row, 100% wide]
      [COLUMN: column, undefined | bg: undefined]
      [COLUMN: column, undefined | bg: undefined]
```

---

### Section 7: "CONNECTIVITY SOLUTIONS TO PUT YOUR BRAND ON"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `rgb(0, 31, 62)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 100% wide]
  [H3] "CONNECTIVITY SOLUTIONS TO PUT YOUR BRAND ON" — color: rgb(216, 225, 229), size: 46px
  [BUTTON] "Build A Quote" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

## Page: cabling-services
URL: `https://fortified-tech.com/services/cabling-services/`

### Section 1: "CABLING"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 2 |
| Column Widths | 90% / 90% / 90% |
| Background | `rgb(244, 245, 241)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: row, 100% wide]
  [SPAN] "Home" — color: rgba(0, 0, 0, 0.75), size: 18px
  [SPAN] "> Services" — color: rgba(0, 0, 0, 0.75), size: 18px
  [SPAN] "> Cabling Services" — color: rgba(0, 0, 0, 0.75), size: 18px
[DIVIDER]
[COLUMN: column, 100% wide]
  [H1] "CABLING" — color: rgb(0, 31, 62), size: 46px
  [WIDGET: theme-post-excerpt.default]
```

---

### Section 2: "STRUCTURED INFRASTRUCTURE BUILT FOR PERFORMANCE AND GROWTH"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 2 |
| Column Widths | 45% / 41% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 50% wide]
[COLUMN: column, 45% wide]
  [SPAN] "What We Do" — color: rgba(0, 0, 0, 0.75), size: 12px
  [H2] "STRUCTURED INFRASTRUCTURE BUILT FOR PERFORMANCE AND GROWTH" — color: rgb(0, 31, 62), size: 46px
  [TEXT BLOCK] "For 30 years, Fortified Technologies has specialized in providing exceptional cabling and infrastructure installation. P..."
  [COLUMN: row, 100% wide]
    [BUTTON] "Connect Us Now" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

### Section 3: "A STRONG FOUNDATION FOR RELIABLE CONNECTIVITY"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Column Widths | 7% / 90% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[SPAN] "Why Choose Us" — color: rgba(0, 0, 0, 0.75), size: 12px
[COLUMN: row, 100% wide]
  [COLUMN: column, 100% wide]
    [H2] "A STRONG FOUNDATION FOR RELIABLE CONNECTIVITY" — color: rgb(0, 31, 62), size: 46px
```

---

### Section 4: "Section 4"

| Property | Value |
|---|---|
| Type | `grid` |
| Columns | 4 |
| Column Widths | 22% / 22% / 22% / 22% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 24% wide | bg: rgb(244, 245, 241)]
  [H4] "Reliability" — color: rgb(0, 31, 62), size: 20px
  [TEXT BLOCK] "..."
[COLUMN: column, 24% wide | bg: rgb(244, 245, 241)]
  [H4] "Scalability" — color: rgb(0, 31, 62), size: 20px
  [TEXT BLOCK] "..."
[COLUMN: column, 24% wide | bg: rgb(244, 245, 241)]
  [H4] "Cost Efficiency" — color: rgb(0, 31, 62), size: 20px
  [TEXT BLOCK] "..."
[COLUMN: column, 24% wide | bg: rgb(244, 245, 241)]
  [H4] "Professional Installation" — color: rgb(0, 31, 62), size: 20px
  [TEXT BLOCK] "..."
```

---

### Section 5: "CABLING INFRASTRUCTURE BUILT FOR PERFORMANCE AND GROWTH"

| Property | Value |
|---|---|
| Type | `flex-full` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 96% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 50% wide]
    [SPAN] "Our Process" — color: rgba(0, 0, 0, 0.75), size: 12px
    [H2] "CABLING INFRASTRUCTURE BUILT FOR PERFORMANCE AND GROWTH" — color: rgb(0, 31, 62), size: 46px
    [TEXT BLOCK] "Fortified Technologies’ Cabling Services provide businesses with a strong foundation for their communication and IT infr..."
    [COLUMN: column, 100% wide]
      [H5] "End-to-End Cabling Solutions for Modern Environments" — color: rgb(0, 31, 62), size: 20px
      [TEXT BLOCK] "We specialize in structured cabling, fiber optic installations, audio-visual cabling, and low-voltage wiring, delivering..."
    [COLUMN: column, 100% wide]
      [H5] "High-Performance, Standards-Compliant Installations" — color: rgb(0, 31, 62), size: 20px
      [TEXT BLOCK] "We use high-quality materials, adhere to industry standards, and provide detailed documentation for every installation...."
  [COLUMN: column, 40% wide]
    [IMAGE] fortified-technologies_favicon_brandicon_volt-1024x1024.png | alt: ""
```

---

### Section 6: "COMPREHENSIVE CABLING EXPERTISE"

| Property | Value |
|---|---|
| Type | `flex-full` |
| Columns | 1 |
| Background | `rgb(255, 255, 255)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 100% wide]
  [COLUMN: row, 100% wide]
    [COLUMN: column, 49% wide]
      [COLUMN: column, undefined | bg: undefined]
    [COLUMN: row, 49% wide]
      [COLUMN: column, undefined | bg: undefined]
      [COLUMN: column, undefined | bg: undefined]
      [COLUMN: column, undefined | bg: undefined]
      [COLUMN: column, undefined | bg: undefined]
      [COLUMN: column, undefined | bg: undefined]
```

---

### Section 7: "HAVE A COHESIVE AND WELL-OILED MACHINE ALL-DAY EVERY-DAY."

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `rgb(0, 31, 62)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 100% wide]
  [H3] "HAVE A COHESIVE AND WELL-OILED MACHINE ALL-DAY EVERY-DAY." — color: rgb(216, 225, 229), size: 46px
  [BUTTON] "Build A Quote" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

## Page: security-assessment-cpted
URL: `https://fortified-tech.com/services/security-assessment-cpted/`

### Section 1: "SECURITY ASSESSMENT - CPTED"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 2 |
| Column Widths | 90% / 90% / 90% |
| Background | `rgb(244, 245, 241)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: row, 100% wide]
  [SPAN] "Home" — color: rgba(0, 0, 0, 0.75), size: 18px
  [SPAN] "> Services" — color: rgba(0, 0, 0, 0.75), size: 18px
  [SPAN] "> Security Assessment (CPTED)" — color: rgba(0, 0, 0, 0.75), size: 18px
[DIVIDER]
[COLUMN: column, 100% wide]
  [H1] "SECURITY ASSESSMENT - CPTED" — color: rgb(0, 31, 62), size: 46px
  [WIDGET: theme-post-excerpt.default]
```

---

### Section 2: "CRIME PREVENTION THROUGH ENVIRONMENTAL DESIGN"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 2 |
| Column Widths | 45% / 41% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 50% wide]
[COLUMN: column, 45% wide]
  [SPAN] "What We Do" — color: rgba(0, 0, 0, 0.75), size: 12px
  [H2] "CRIME PREVENTION THROUGH ENVIRONMENTAL DESIGN" — color: rgb(0, 31, 62), size: 46px
  [TEXT BLOCK] "Our Security Assessment Services incorporate CPTED principles to help businesses design safer environments...."
  [COLUMN: row, 100% wide]
    [BUTTON] "Connect Us Now" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

### Section 3: "A STRONG FOUNDATION FOR RELIABLE CONNECTIVITY"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Column Widths | 7% / 90% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[SPAN] "Why Choose Us" — color: rgba(0, 0, 0, 0.75), size: 12px
[COLUMN: row, 100% wide]
  [COLUMN: column, 100% wide]
    [H2] "A STRONG FOUNDATION FOR RELIABLE CONNECTIVITY" — color: rgb(0, 31, 62), size: 46px
```

---

### Section 4: "Section 4"

| Property | Value |
|---|---|
| Type | `grid` |
| Columns | 4 |
| Column Widths | 22% / 22% / 22% / 22% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 24% wide | bg: rgb(244, 245, 241)]
  [H4] "Proactive Security Measures" — color: rgb(0, 31, 62), size: 20px
  [TEXT BLOCK] "..."
[COLUMN: column, 24% wide | bg: rgb(244, 245, 241)]
  [H4] "Enhanced Property Safety" — color: rgb(0, 31, 62), size: 20px
  [TEXT BLOCK] "..."
[COLUMN: column, 24% wide | bg: rgb(244, 245, 241)]
  [H4] "Regulatory Compliance" — color: rgb(0, 31, 62), size: 20px
  [TEXT BLOCK] "..."
[COLUMN: column, 24% wide | bg: rgb(244, 245, 241)]
  [H4] "Expert Guidance" — color: rgb(0, 31, 62), size: 20px
  [TEXT BLOCK] "Benefit from our extensive experience in security design...."
```

---

### Section 5: "STRATEGIC SECURITY ASSESSMENTS USING CPTED PRINCIPLES"

| Property | Value |
|---|---|
| Type | `flex-full` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 96% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 50% wide]
    [SPAN] "Our Process" — color: rgba(0, 0, 0, 0.75), size: 12px
    [H2] "STRATEGIC SECURITY ASSESSMENTS USING CPTED PRINCIPLES" — color: rgb(0, 31, 62), size: 46px
    [TEXT BLOCK] "Our Security Assessment Services incorporate CPTED principles, offering businesses a strategic approach to enhancing saf..."
    [COLUMN: column, 100% wide]
      [H5] "Comprehensive CPTED Site Evaluation & Risk Identification" — color: rgb(0, 31, 62), size: 20px
      [TEXT BLOCK] "Our team conducts comprehensive evaluations, assessing lighting, landscaping, building access points, and natural survei..."
    [COLUMN: column, 100% wide]
      [H5] "Design-Integrated Security Strategies & Actionable Guidance" — color: rgb(0, 31, 62), size: 20px
      [TEXT BLOCK] "Our reports include detailed analyses and actionable steps, such as enhancing sightlines, improving lighting, strategica..."
  [COLUMN: column, 40% wide]
    [IMAGE] fortified-technologies_favicon_brandicon_volt-1024x1024.png | alt: ""
```

---

### Section 6: "WHAT YOU RECEIVE FROM A CPTED ASSESSMENT"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: row, 100% wide]
  [COLUMN: column, 49% wide]
    [COLUMN: column, 90% wide]
      [SPAN] "Solutions" — color: rgba(0, 0, 0, 0.75), size: 12px
      [H2] "WHAT YOU RECEIVE FROM A CPTED ASSESSMENT" — color: rgb(0, 31, 62), size: 46px
      [BUTTON] "LEARN MORE" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
  [COLUMN: row, 49% wide]
    [COLUMN: column, 48% wide | bg: rgb(244, 245, 241)]
      [COLUMN: column, undefined | bg: undefined]
      [BUTTON] "Discover Now" → https://fortified-tech.com/contact-us/ | bg: rgb(255, 255, 255) | color: rgb(0, 31, 62)
    [COLUMN: column, 48% wide | bg: rgb(244, 245, 241)]
      [H5] "Customized Recommendations" — color: rgb(0, 31, 62), size: 20px
      [SPAN] "Tailored strategies based on specific business needs." — color: rgba(0, 0, 0, 0.6), size: 18px
      [BUTTON] "Discover Now" → https://fortified-tech.com/contact-us/ | bg: rgb(255, 255, 255) | color: rgb(0, 31, 62)
    [COLUMN: column, 48% wide | bg: rgb(244, 245, 241)]
      [COLUMN: column, undefined | bg: undefined]
      [BUTTON] "Discover Now" → https://fortified-tech.com/contact-us/ | bg: rgb(255, 255, 255) | color: rgb(0, 31, 62)
    [COLUMN: column, 48% wide | bg: rgb(244, 245, 241)]
      [COLUMN: column, undefined | bg: undefined]
      [BUTTON] "Discover Now" → https://fortified-tech.com/contact-us/ | bg: rgb(255, 255, 255) | color: rgb(0, 31, 62)
    [COLUMN: column, 48% wide | bg: rgb(244, 245, 241)]
      [COLUMN: column, undefined | bg: undefined]
      [BUTTON] "Discover Now" → https://fortified-tech.com/contact-us/ | bg: rgb(255, 255, 255) | color: rgb(0, 31, 62)
```

---

### Section 7: "START YOUR JOURNEY WITH US TODAY"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `rgb(0, 31, 62)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 100% wide]
  [H3] "START YOUR JOURNEY WITH US TODAY" — color: rgb(216, 225, 229), size: 46px
  [BUTTON] "Build A Quote" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

## Page: air-quality-monitoring
URL: `https://fortified-tech.com/services/air-quality-monitoring/`

### Section 1: "AIR QUALITY MONITORING & VAPE DETECTION"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 2 |
| Column Widths | 90% / 90% / 90% |
| Background | `rgb(244, 245, 241)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: row, 100% wide]
  [SPAN] "Home" — color: rgba(0, 0, 0, 0.75), size: 18px
  [SPAN] "> Services" — color: rgba(0, 0, 0, 0.75), size: 18px
  [SPAN] "> Air Quality Monitoring" — color: rgba(0, 0, 0, 0.75), size: 18px
[DIVIDER]
[COLUMN: column, 100% wide]
  [H1] "AIR QUALITY MONITORING & VAPE DETECTION" — color: rgb(0, 31, 62), size: 46px
  [WIDGET: theme-post-excerpt.default]
```

---

### Section 2: "INTELLIGENT ENVIRONMENTAL MONITORING FOR HEALTHIER INDOOR SPACES"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 2 |
| Column Widths | 45% / 41% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 50% wide]
[COLUMN: column, 45% wide]
  [SPAN] "What We Do" — color: rgba(0, 0, 0, 0.75), size: 12px
  [H2] "INTELLIGENT ENVIRONMENTAL MONITORING FOR HEALTHIER INDOOR SPACES" — color: rgb(0, 31, 62), size: 46px
  [TEXT BLOCK] "At Fortified Technologies, we help organizations create healthier, safer environments with intelligent air quality senso..."
  [COLUMN: row, 100% wide]
    [BUTTON] "Connect Us Now" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

### Section 3: "WHAT IS AIR QUALITY MONITORING?"

| Property | Value |
|---|---|
| Type | `flex-full` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 96% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 45% wide]
    [SPAN] "What We Do" — color: rgba(0, 0, 0, 0.75), size: 12px
    [H2] "WHAT IS AIR QUALITY MONITORING?" — color: rgb(0, 31, 62), size: 46px
    [TEXT BLOCK] "Cloud-connected air quality sensors provide continuous environmental insights, helping organizations ensure clean air, p..."
    [ICON LIST] 6 items: Real-Time Environmental Tracking – Continuously monitor CO2  / AI-Powered Hazard Detection – Identify vape, smoke, chemical / Seamless Security Integration – Pair air quality sensors wit
  [COLUMN: column, 50% wide]
    [IMAGE] fortified-technologies_favicon_brandicon_volt-1024x1024.png | alt: ""
```

---

### Section 4: "AIR QUALITY SENSOR SOLUTIONS"

| Property | Value |
|---|---|
| Type | `flex-full` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 96% wide | bg: rgb(255, 255, 255)]
  [COLUMN: row, 100% wide]
    [COLUMN: row, 45% wide]
      [COLUMN: column, undefined | bg: undefined]
      [COLUMN: column, undefined | bg: undefined]
    [COLUMN: column, 45% wide]
      [SPAN] "Solutions" — color: rgba(0, 0, 0, 0.75), size: 12px
      [H2] "AIR QUALITY SENSOR SOLUTIONS" — color: rgb(0, 31, 62), size: 46px
      [TEXT BLOCK] "Sensors offers a range of smart environmental sensors designed for workplaces, schools, healthcare settings, and commerc..."
      [COLUMN: column, undefined | bg: undefined]
```

---

### Section 5: "IMPROVING WORKPLACE SAFETY & EFFICIENCY"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Column Widths | 8% / 90% |
| Background | `rgb(245, 244, 241)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[SPAN] "Beyond Air Quality" — color: rgba(0, 0, 0, 0.75), size: 12px
[COLUMN: column, 100% wide]
  [COLUMN: column, 60% wide]
    [H2] "IMPROVING WORKPLACE SAFETY & EFFICIENCY" — color: rgb(0, 31, 62), size: 46px
  [SPAN] "Intelligent sensors don’t just track air quality — they help businesses create safer, more efficient" — color: rgba(0, 0, 0, 0.75), size: 18px
```

---

### Section 6: "HEALTH & SAFETY ENHANCEMENTS"

| Property | Value |
|---|---|
| Type | `grid` |
| Columns | 2 |
| Column Widths | 44% / 44% |
| Background | `rgb(245, 244, 241)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 49% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [SPACER] height: 50px
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [H3] "HEALTH & SAFETY ENHANCEMENTS" — color: rgb(0, 31, 62), size: 24px
    [ICON LIST] 5 items: Optimized Air Quality – Ensure proper ventilation and pollut / Vape & Smoke Detection – Instantly identify unauthorized smo / Environmental Hazard Alerts – Detect chemical exposure, toxi
[COLUMN: column, 49% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [SPACER] height: 50px
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [H3] "OPERATIONAL BENEFITS" — color: rgb(0, 31, 62), size: 24px
    [ICON LIST] 3 items: Automated Air Quality Reports – Generate detailed environmen / Multi-Site Monitoring – Track air quality across different l / Smart Building Integration – Pair air sensors with HVAC syst
```

---

### Section 7: "YOUR TRUSTED AIR QUALITY INTEGRATION EXPERTS"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `rgb(0, 31, 62)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 100% wide]
  [H3] "YOUR TRUSTED AIR QUALITY INTEGRATION EXPERTS" — color: rgb(216, 225, 229), size: 46px
  [TEXT BLOCK] "At Fortified Technologies, we work with businesses to design, install, and optimize air quality monitoring systems, ensu..."
  [BUTTON] "Build A Quote" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

## Page: guest-management
URL: `https://fortified-tech.com/services/guest-management-workplace-solutions/`

### Section 1: "WORKPLACE: GUEST AND MAILROOM MANAGEMENT"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 2 |
| Column Widths | 90% / 90% / 90% |
| Background | `rgb(244, 245, 241)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: row, 100% wide]
  [SPAN] "Home" — color: rgba(0, 0, 0, 0.75), size: 18px
  [SPAN] "> Services" — color: rgba(0, 0, 0, 0.75), size: 18px
  [SPAN] "> Guest Management & Workplace Solutions" — color: rgba(0, 0, 0, 0.75), size: 18px
[DIVIDER]
[COLUMN: column, 100% wide]
  [H1] "WORKPLACE: GUEST AND MAILROOM MANAGEMENT" — color: rgb(0, 31, 62), size: 46px
  [WIDGET: theme-post-excerpt.default]
```

---

### Section 2: "INTELLIGENT WORKPLACE EXPERIENCES, DESIGNED FOR SECURITY AND EFFICIENC"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 2 |
| Column Widths | 45% / 41% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 50% wide]
[COLUMN: column, 45% wide]
  [SPAN] "What We Do" — color: rgba(0, 0, 0, 0.75), size: 12px
  [H2] "INTELLIGENT WORKPLACE EXPERIENCES, DESIGNED FOR SECURITY AND EFFICIENCY" — color: rgb(0, 31, 62), size: 46px
  [TEXT BLOCK] "At Fortified Technologies, we help businesses create a secure, efficient, and modern visitor experience with intelligent..."
  [COLUMN: row, 100% wide]
    [BUTTON] "Connect Us Now" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

### Section 3: "A SMARTER WAY TO MANAGE VISITORS"

| Property | Value |
|---|---|
| Type | `flex-full` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 96% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 45% wide]
    [SPAN] "What We Do" — color: rgba(0, 0, 0, 0.75), size: 12px
    [H2] "A SMARTER WAY TO MANAGE VISITORS" — color: rgb(0, 31, 62), size: 46px
    [TEXT BLOCK] "Integrate visitor check-in, security, and access control into a single cloud-based platform, making it effortless to tra..."
    [ICON LIST] 5 items: Touchless Check-In – Guests check in via QR codes or mobile  / Customizable Visitor Experience – Tailor check-in flows with / Automatic Host Alerts – Employees receive instant notificati
  [COLUMN: column, 50% wide]
    [IMAGE] fortified-technologies_favicon_brandicon_volt-1024x1024.png | alt: ""
```

---

### Section 4: "ENHANCING WORKPLACE SECURITY & EFFICIENCY"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 100% wide]
  [COLUMN: column, 60% wide]
    [H2] "ENHANCING WORKPLACE SECURITY & EFFICIENCY" — color: rgb(0, 31, 62), size: 46px
  [SPAN] "Advanced guest management does more than just track visitors—it improves workplace organization, sec" — color: rgba(0, 0, 0, 0.75), size: 18px
```

---

### Section 5: "OPERATIONAL BENEFITS"

| Property | Value |
|---|---|
| Type | `grid` |
| Columns | 4 |
| Column Widths | 44% / 44% / 44% / 44% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 49% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [SPACER] height: 50px
  [COLUMN: column, 100% wide]
    [H3] "OPERATIONAL BENEFITS" — color: rgb(0, 31, 62), size: 24px
    [ICON LIST] 4 items: Automated Check-In & Notifications – Streamline reception ta / Multi-Site Visitor Management – Oversee guest activity acros / Integrated Security & Access Control – Ensure only authorize
[COLUMN: column, 49% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [SPACER] height: 50px
  [COLUMN: column, 100% wide]
    [H3] "WORKPLACE SAFETY & COMPLIANCE" — color: rgb(0, 31, 62), size: 24px
    [ICON LIST] 3 items: Emergency Lockdown & Alerts – Instantly restrict access in c / Health & Safety Monitoring – Track occupancy limits and visi / Incident Documentation – Maintain detailed visitor logs for 
[COLUMN: column, 49% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [SPACER] height: 50px
  [COLUMN: column, 100% wide]
    [H3] "SIMPLIFIED PACKAGE MANAGEMENT" — color: rgb(0, 31, 62), size: 24px
    [TEXT BLOCK] "In addition to smart guest management, businesses can improve their mailroom efficiency with automated package tracking ..."
    [ICON LIST] 5 items: Instant Package Scanning –Match deliveries to recipients aut / Automated Notificationsn – Employees receive alerts when pac / Photo Validation & Label Printingg – Capture package images 
[COLUMN: column, 49% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [SPACER] height: 50px
  [COLUMN: column, 100% wide]
    [H3] "IMPROVING WORKPLACE EFFICIENCY" — color: rgb(0, 31, 62), size: 24px
    [ICON LIST] 3 items: Automated Logging & Notifications – Reduce manual workload f / Lost Package Investigation – Use video footage to track miss / Inventory & Supply Tracking – Monitor incoming shipments and
```

---

### Section 6: "YOUR TRUSTED WORKPLACE INTEGRATION EXPERTS"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `rgb(0, 31, 62)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 100% wide]
  [H3] "YOUR TRUSTED WORKPLACE INTEGRATION EXPERTS" — color: rgb(216, 225, 229), size: 46px
  [TEXT BLOCK] "At Fortified Technologies, we specialize in designing, installing, and optimizing Verkada’s workplace solutions, ensurin..."
  [BUTTON] "Build A Quote" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

## Page: our-partners
URL: `https://fortified-tech.com/our-partners/`

### Section 1: "BECAUSE THE RIGHT TECHNOLOGY SHOULD MAKE YOUR JOB EASIER, NOT HARDER"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 2 |
| Column Widths | 44% / 44% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 49% wide]
  [COLUMN: column, 100% wide]
    [SPAN] "Discover Now" — color: rgba(0, 0, 0, 0.75), size: 12px
    [H2] "BECAUSE THE RIGHT TECHNOLOGY SHOULD MAKE YOUR JOB EASIER, NOT HARDER" — color: rgb(0, 31, 62), size: 46px
  [COLUMN: row, 100% wide]
    [BUTTON] "Explore Our Products and Services" →  | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
    [BUTTON] "Contact Us" →  | bg: rgb(255, 255, 255) | color: rgb(0, 31, 62)
[COLUMN: row, 49% wide]
  [COLUMN: column, 48% wide | bg: rgb(244, 245, 241)]
    [H5] "Cutting-Edge Technology" — color: rgb(0, 31, 62), size: 20px
    [SPAN] "We connect you with trusted security and connectivity solutions that are tested, reliable, and ready" — color: rgba(0, 0, 0, 0.6), size: 18px
  [COLUMN: column, 48% wide | bg: rgb(244, 245, 241)]
    [H5] "Enhanced Support" — color: rgb(0, 31, 62), size: 20px
    [SPAN] "You are backed by Fortified’s experienced team and our technology partners, ensuring dependable supp" — color: rgba(0, 0, 0, 0.6), size: 18px
  [COLUMN: column, 48% wide | bg: rgb(244, 245, 241)]
    [H5] "Integrated Solutions" — color: rgb(0, 31, 62), size: 20px
    [SPAN] "We integrate systems seamlessly, giving you greater visibility, easier management, and fewer headach" — color: rgba(0, 0, 0, 0.6), size: 18px
  [COLUMN: column, 48% wide | bg: rgb(244, 245, 241)]
    [H5] "Future-Ready Systems" — color: rgb(0, 31, 62), size: 20px
    [SPAN] "Your technology is designed to scale, so as your organization evolves, your systems keep pace." — color: rgba(0, 0, 0, 0.6), size: 18px
```

---

### Section 2: "SOME OF OUR PARTNERS"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 100% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 100% wide | bg: rgb(1, 51, 52)]
    [H2] "SOME OF OUR PARTNERS" — color: rgb(255, 255, 255), size: 46px
    [WIDGET: shortcode.default]
  [COLUMN: column, 100% wide]
    [WIDGET: nested-tabs.default]
```

---

### Section 3: "ELEVATE SECURITY.
SIMPLIFY MANAGEMENT.
START TODAY."

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `rgb(0, 31, 62)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 100% wide]
  [H3] "ELEVATE SECURITY.
SIMPLIFY MANAGEMENT.
START TODAY." — color: rgb(216, 225, 229), size: 46px
  [H5] "Find out how Fortified Technologies can raise your business’ security and connectivity." — color: rgb(244, 245, 241), size: 20px
  [BUTTON] "Get In Touch" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

## Page: customers
URL: `https://fortified-tech.com/customers/`

### Section 1: "Section 1"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 3 |
| Column Widths | 31% / 28% / 31% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[DIVIDER]
[SPAN] "Partners Who Power Our Technology Ecosystem" — color: rgba(0, 0, 0, 0.75), size: 18px
[DIVIDER]
```

---

### Section 2: "Section 2"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[WIDGET: shortcode.default]
```

---

### Section 3: "Section 3"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 100% wide | bg: rgb(0, 31, 62)]
  [COLUMN: column, 100% wide | bg: rgb(0, 31, 62)]
    [COLUMN: row, 100% wide]
      [H5] "What Our Clients Say" — color: rgb(244, 245, 241), size: 20px
      [COLUMN: column, undefined | bg: undefined]
    [COLUMN: row, 100% wide]
      [H5] "What Our Clients Say" — color: rgb(244, 245, 241), size: 20px
      [COLUMN: column, undefined | bg: undefined]
    [COLUMN: column, 100% wide]
      [CAROUSEL] 5 slides
```

---

### Section 4: "Section 4"

| Property | Value |
|---|---|
| Type | `grid` |
| Columns | 6 |
| Column Widths | 29% / 29% / 29% / 29% / 29% / 29% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 32% wide]
  [COLUMN: column, 86% wide]
    [WIDGET: icon.default]
    [TEXT BLOCK] "Very professional and was able to get the done job quickly and correctly...."
  [COLUMN: row, 86% wide]
    [IMAGE] download-150x150.png | alt: ""
    [COLUMN: column, 76% wide]
      [DIV] "Dennis C." — color: rgba(0, 0, 0, 0.75), size: 16px
      [SPAN] "Customer, Aztec Engineering" — color: rgb(0, 31, 62), size: 12px
[COLUMN: column, 32% wide]
  [COLUMN: column, 86% wide]
    [WIDGET: icon.default]
    [TEXT BLOCK] "Tom, Cameron, and Josh have done a great job helping us revise and refine our communications set-up and strategy to impr..."
  [COLUMN: row, 86% wide]
    [IMAGE] download-150x150.png | alt: ""
    [COLUMN: column, 76% wide]
      [DIV] "Turner V." — color: rgba(0, 0, 0, 0.75), size: 16px
      [SPAN] "Executive Director, TCS" — color: rgb(0, 31, 62), size: 12px
[COLUMN: column, 32% wide]
  [COLUMN: column, 86% wide]
    [WIDGET: icon.default]
    [TEXT BLOCK] "Cameron and Josh were amazing to work with, the work they did was immaculate and very impressive, very clean and concise..."
  [COLUMN: row, 86% wide]
    [IMAGE] download-150x150.png | alt: ""
    [COLUMN: column, 76% wide]
      [DIV] "Aztec Engineering" — color: rgba(0, 0, 0, 0.75), size: 16px
      [SPAN] "Customer" — color: rgb(0, 31, 62), size: 12px
[COLUMN: column, 32% wide]
  [COLUMN: column, 86% wide]
    [WIDGET: icon.default]
    [TEXT BLOCK] "Friendly, knowledgeable and quick to respond. I would highly recommend them to anyone needing this type of service...."
  [COLUMN: row, 86% wide]
    [IMAGE] download-150x150.png | alt: ""
    [COLUMN: column, 76% wide]
      [DIV] "Andrew K." — color: rgba(0, 0, 0, 0.75), size: 16px
      [SPAN] "Customer" — color: rgb(0, 31, 62), size: 12px
[COLUMN: column, 32% wide]
  [COLUMN: column, 86% wide]
    [WIDGET: icon.default]
    [TEXT BLOCK] "We recently implemented a new phone system at our office and the whole transition was very smooth and professional. Thei..."
  [COLUMN: row, 86% wide]
    [IMAGE] download-150x150.png | alt: ""
    [COLUMN: column, 76% wide]
      [DIV] "J M" — color: rgba(0, 0, 0, 0.75), size: 16px
      [SPAN] "Customer" — color: rgb(0, 31, 62), size: 12px
[COLUMN: column, 32% wide]
  [COLUMN: column, 86% wide]
    [WIDGET: icon.default]
    [TEXT BLOCK] "This company was absolutely fantastic to deal with, from the office staff to the the crew that came out to do the instal..."
  [COLUMN: row, 86% wide]
    [IMAGE] download-150x150.png | alt: ""
    [COLUMN: column, 76% wide]
      [DIV] "Trevor H." — color: rgba(0, 0, 0, 0.75), size: 16px
      [SPAN] "Customer" — color: rgb(0, 31, 62), size: 12px
```

---

### Section 5: "ELEVATE SECURITY.
SIMPLIFY MANAGEMENT.
START TODAY."

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `rgb(0, 31, 62)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 100% wide]
  [H3] "ELEVATE SECURITY.
SIMPLIFY MANAGEMENT.
START TODAY." — color: rgb(216, 225, 229), size: 46px
  [H5] "Find out how Fortified Technologies can raise your business’ security and connectivity." — color: rgb(244, 245, 241), size: 20px
  [BUTTON] "Get In Touch" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

## Page: about-us
URL: `https://fortified-tech.com/about-us/`

### Section 1: "HELPING YOU NAVIGATE TECHNOLOGY SINCE 1995."

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 2 |
| Column Widths | 41% / 41% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: row, 45% wide]
  [COLUMN: column, 88% wide]
  [COLUMN: column, 47% wide | bg: rgb(224, 244, 121)]
    [COLUMN: column, 100% wide]
      [SPACER] height: 80px
      [H5] "Our Core Values" — color: rgb(0, 31, 62), size: 20px
      [ICON LIST] 3 items: Integrity / Innovation & Quality / Customer Focus
      [BUTTON] "Explore Our Services" → # | bg: rgb(0, 31, 62) | color: rgb(244, 245, 241)
[COLUMN: column, 45% wide]
  [SPAN] "Who We Are" — color: rgba(0, 0, 0, 0.75), size: 12px
  [H2] "HELPING YOU NAVIGATE TECHNOLOGY SINCE 1995." — color: rgb(0, 31, 62), size: 46px
  [TEXT BLOCK] "Fortified Technologies is a next-generation technology partner with a 30-year legacy of helping businesses evolve, innov..."
  [COLUMN: row, 100% wide]
    [BUTTON] "Products & Services" → # | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
    [BUTTON] "Connect With Us" → # | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

### Section 2: "OUR MISSION DRIVES EVERY SOLUTION WE CREATE"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Column Widths | 5% / 90% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[SPAN] "Our Mission" — color: rgba(0, 0, 0, 0.75), size: 12px
[COLUMN: row, 100% wide]
  [COLUMN: column, 58% wide]
    [H2] "OUR MISSION DRIVES EVERY SOLUTION WE CREATE" — color: rgb(0, 31, 62), size: 46px
  [SPAN] "We transform complex technological challenges into strategic advantages for businesses across Canada" — color: rgba(0, 0, 0, 0.75), size: 18px
```

---

### Section 3: "Section 3"

| Property | Value |
|---|---|
| Type | `flex-full` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 96% wide | bg: rgb(244, 245, 241)]
  [COLUMN: row, 100% wide]
    [COLUMN: column, 40% wide]
      [H5] "Our Mission:" — color: rgb(0, 31, 62), size: 20px
      [TEXT BLOCK] "..."
    [COLUMN: column, 40% wide]
      [H5] "Our Vision:" — color: rgb(0, 31, 62), size: 20px
      [TEXT BLOCK] "..."
    [COLUMN: column, 100% wide]
      [SPACER] height: 50px
      [BUTTON] "Explore Our Services" → # | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

### Section 4: "YOUR LOCAL SECURITY PARTNER"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 2 |
| Column Widths | 5% / 54% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[SPAN] "Our Values" — color: rgba(0, 0, 0, 0.75), size: 12px
[H2] "YOUR LOCAL SECURITY PARTNER" — color: rgb(0, 31, 62), size: 40px
```

---

### Section 5: "Integrity in Action"

| Property | Value |
|---|---|
| Type | `grid` |
| Columns | 4 |
| Column Widths | 22% / 22% / 22% / 22% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 24% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 99% wide | bg: rgb(255, 255, 255)]
    [SPACER] height: 50px
  [COLUMN: column, 99% wide]
    [H3] "Integrity in Action" — color: rgb(0, 31, 62), size: 20px
    [TEXT BLOCK] "Building trust through honest and transparent communication...."
[COLUMN: column, 24% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 99% wide | bg: rgb(255, 255, 255)]
    [SPACER] height: 50px
  [COLUMN: column, 99% wide]
    [H3] "Innovation Drives Us" — color: rgb(0, 31, 62), size: 20px
    [TEXT BLOCK] "..."
[COLUMN: column, 24% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 99% wide | bg: rgb(255, 255, 255)]
    [SPACER] height: 50px
  [COLUMN: column, 99% wide]
    [H3] "Customer Focus" — color: rgb(0, 31, 62), size: 20px
    [TEXT BLOCK] "..."
[COLUMN: column, 24% wide | bg: rgb(244, 245, 241)]
  [COLUMN: column, 99% wide | bg: rgb(255, 255, 255)]
    [SPACER] height: 50px
  [COLUMN: column, 99% wide]
    [H3] "Uncompromising Standards" — color: rgb(0, 31, 62), size: 20px
    [TEXT BLOCK] "..."
```

---

### Section 6: "ELEVATE SECURITY.
SIMPLIFY MANAGEMENT.
START TODAY."

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `rgb(0, 31, 62)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 100% wide]
  [H3] "ELEVATE SECURITY.
SIMPLIFY MANAGEMENT.
START TODAY." — color: rgb(216, 225, 229), size: 46px
  [H5] "Find out how Fortified Technologies can raise your business’ security and connectivity." — color: rgb(244, 245, 241), size: 20px
  [BUTTON] "Get In Touch" → # | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

## Page: resources
URL: `https://fortified-tech.com/resources/`

### Section 1: "YOUR KNOWLEDGE HUB"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Column Widths | 53% / 36% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 58% wide]
  [SPAN] "Discover Our Resources" — color: rgba(0, 0, 0, 0.75), size: 12px
  [H2] "YOUR KNOWLEDGE HUB" — color: rgb(0, 31, 62), size: 46px
[SPAN] "Navigate through our comprehensive technology resources" — color: rgba(0, 0, 0, 0.75), size: 18px
```

---

### Section 2: "Section 2"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: row, 100% wide]
  [COLUMN: row, 32% wide | bg: rgb(244, 245, 241)]
    [COLUMN: column, 80% wide]
      [COLUMN: column, undefined | bg: undefined]
      [BUTTON] "Learn More" → https://fortified-tech.com/about-us/ | bg: rgb(255, 255, 255) | color: rgb(0, 31, 62)
  [COLUMN: row, 32% wide | bg: rgb(244, 245, 241)]
    [COLUMN: column, 80% wide]
      [COLUMN: column, undefined | bg: undefined]
      [BUTTON] "Read Now" → https://fortified-tech.com/blog/ | bg: rgb(255, 255, 255) | color: rgb(0, 31, 62)
  [COLUMN: row, 32% wide | bg: rgb(244, 245, 241)]
    [COLUMN: column, 80% wide]
      [COLUMN: column, undefined | bg: undefined]
      [BUTTON] "Explore Now" → https://fortified-tech.com/faq-glossary/ | bg: rgb(255, 255, 255) | color: rgb(0, 31, 62)
```

---

### Section 3: "LATEST INSIGHTS FROM OUR EXPERTS"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Column Widths | 4% / 90% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[SPAN] "Featured" — color: rgba(0, 0, 0, 0.75), size: 12px
[COLUMN: row, 100% wide]
  [COLUMN: column, 58% wide]
    [H2] "LATEST INSIGHTS FROM OUR EXPERTS" — color: rgb(0, 31, 62), size: 46px
  [SPAN] "Dive deep into our most recent thought leadership article exploring cutting-edge security technologi" — color: rgba(0, 0, 0, 0.75), size: 18px
```

---

### Section 4: "THE FUTURE OF CLOUD-BASED SECURITY SYSTEMS"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[LOOP GRID] 1 items, 1 columns
```

---

### Section 5: "GET IN TOUCH WITH US"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `rgb(0, 31, 62)` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 100% wide]
  [H3] "GET IN TOUCH WITH US" — color: rgb(216, 225, 229), size: 46px
  [H5] "Transforming technology, empowering businesses, securing futures. We are Fortified. Built for what's" — color: rgb(244, 245, 241), size: 20px
  [COLUMN: row, 100% wide]
    [BUTTON] "Our Services" → # | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
    [BUTTON] "Build Quote" → # | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

## Page: contact
URL: `https://fortified-tech.com/contact-us/`

### Section 1: "CONTACT US TODAY"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 2 |
| Column Widths | 45% / 44% |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 49% wide]
  [SPAN] "Get In Touch" — color: rgba(0, 0, 0, 0.75), size: 12px
  [H2] "CONTACT US TODAY" — color: rgb(0, 31, 62), size: 46px
  [COLUMN: column, 84% wide]
    [COLUMN: row, 100% wide | bg: rgb(244, 245, 241)]
      [ICON-BOX] icon-position: left | title: "Direct communication channel:" | desc: "info@fortified-tech.com..."
      [WIDGET: icon.default]
    [COLUMN: row, 100% wide | bg: rgb(244, 245, 241)]
      [ICON-BOX] icon-position: left | title: "Our Office" | desc: "4511 Glenmore Trl S E #59
Calgary, AB T2C 2R9..."
      [WIDGET: icon.default]
[COLUMN: column, 49% wide]
  [COLUMN: row, 100% wide | bg: rgb(0, 31, 62)]
    [H5] "REQUEST A QUOTE" — color: rgb(255, 255, 255), size: 24px
  [COLUMN: column, 100% wide | bg: rgb(255, 255, 255)]
    [SPAN] "Share your technology challenges and let us craft a custom solution" — color: rgba(0, 0, 0, 0.75), size: 18px
    [FORM] 17 fields: post_id, form_id, referer_title, queried_id, form_fields[name_contact_form], form_fields[last_name_contact_form]
    [DIVIDER]
    [TEXT BLOCK] "By submitting this form you agree to our Privacy Policy. Optimum may contact you via email or phone for scheduling or ma..."
```

---

### Section 2: "Section 2"

| Property | Value |
|---|---|
| Type | `flex-full` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[WIDGET: google_maps.default]
```

---

## Page: gallery
URL: `https://fortified-tech.com/gallery/`

### Section 1: "Section 1"

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `transparent` |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[GALLERY] ? images
```

---

### Section 2: "ELEVATE SECURITY.
SIMPLIFY MANAGEMENT.
START TODAY."

| Property | Value |
|---|---|
| Type | `flex-boxed` |
| Columns | 1 |
| Background | `rgb(0, 31, 62)` |
| Background Image | CSS `background-image` — https://fortified-tech.com/wp-content/uploads/2025/11/230831_Sylvie_Retail_Main.png |
| Padding Top | `0px` |
| Padding Bottom | `0px` |

**Layout tree:**
```
[COLUMN: column, 100% wide]
  [H3] "ELEVATE SECURITY.
SIMPLIFY MANAGEMENT.
START TODAY." — color: rgb(216, 225, 229), size: 46px
  [H5] "Find out how Fortified Technologies can raise your business’ security and connectivity." — color: rgb(244, 245, 241), size: 20px
  [BUTTON] "Get In Touch" → https://fortified-tech.com/contact-us/ | bg: rgb(224, 244, 121) | color: rgb(0, 31, 62)
```

---

