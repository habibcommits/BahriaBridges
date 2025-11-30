# Design Guidelines: Cross-Braced Truss 3D Viewer & CAD Analyzer

## Design Approach
**Technical Engineering Aesthetic** - Drawing inspiration from professional CAD software (AutoCAD, Fusion 360) and engineering visualization tools (Onshape, SolidWorks web viewer). This combines technical precision with modern web application polish.

## Core Design Principles
1. **Technical Clarity**: Clean, uncluttered interface prioritizing the 3D viewport
2. **Professional Engineering**: Blueprint-inspired aesthetic with technical precision
3. **Functional Hierarchy**: Controls and data secondary to visualization
4. **Spatial Efficiency**: Maximum space for 3D model viewing

## Typography
- **Primary Font**: Inter or IBM Plex Sans (technical, engineering-appropriate)
- **Monospace Font**: JetBrains Mono or Roboto Mono for technical data, coordinates, measurements
- **Hierarchy**:
  - Page Title: 2xl, semibold
  - Section Headers: lg, medium
  - Technical Labels: sm, medium, uppercase tracking
  - Body Text: base, regular
  - Technical Data: sm, monospace

## Layout System
**Spacing Units**: Use Tailwind units of 2, 4, 6, and 8 for consistent rhythm (p-4, gap-6, m-8)
**Grid Structure**: 
- Desktop: 70/30 split (3D viewer dominant, info panel secondary)
- Tablet: 60/40 split
- Mobile: Stacked full-width sections

## Component Library

### Navigation Header (Top Bar)
- Fixed header spanning full width
- Left: Project title "Cross-Braced Truss Analysis" with small icon
- Right: Control buttons cluster (Export, View Mode toggles, Info)
- Height: 16 units, subtle bottom border

### 3D Viewport (Main Canvas)
- Occupies majority of screen real estate
- Full-height canvas with WebGL rendering
- Floating control overlay (bottom-left):
  - Orbit/Pan/Zoom instructions (collapsible)
  - Reset Camera button
  - Grid toggle
  - Axis indicator (persistent, bottom-left corner)
- Floating toolbar (top-right within viewport):
  - Wireframe toggle
  - Material view toggle
  - Screenshot export
  - Fullscreen mode

### Information Panel (Side Panel)
- Fixed width on desktop (30% max-width), collapsible on mobile
- Sticky scroll behavior for long content
- Sections with subtle dividers:
  - **Truss Specifications**: Technical metrics in grid layout
  - **Structural Analysis**: Key findings from report
  - **Member Details**: Interactive list (click to highlight in 3D)
  - **Documentation**: Expandable accordion sections
- Each section has small icon + uppercase label header

### Technical Data Cards
- Monospace font for numerical values
- Label/value pairs in compact rows
- Grid layout for specifications (2 columns on desktop)
- Subtle border, minimal padding (p-4)

### Control Buttons
- Primary actions: Medium size with icons + text labels
- Secondary actions: Icon-only with tooltips
- Toggle states: Clear visual indication (filled vs outline)
- Group related controls with subtle spacing (gap-2)

### Status Indicators
- Small badges for member states (tension/compression)
- Coordinate display (bottom-right of viewport, monospace)
- Loading states for 3D model with technical progress indicator

## Responsive Breakpoints
- **Desktop (lg+)**: Side-by-side layout, all controls visible
- **Tablet (md)**: Narrower info panel, some controls in dropdown
- **Mobile (base)**: Stacked layout, info panel collapsible drawer from bottom

## Interactions & Animations
**Minimal Motion**: Engineering tools prioritize stability over flashy animations
- Panel collapse/expand: 200ms ease
- Button states: 100ms transitions
- 3D camera movements: Smooth damping (handled by Three.js OrbitControls)
- Toggle switches: Instant feedback, no delay
- **No decorative animations** - all motion serves functional purpose

## Images
**No hero images required** - This is a functional application where the 3D viewport IS the visual centerpiece. Optional small technical diagram/schematic as watermark in info panel background (very subtle, low opacity blueprint pattern).

## Accessibility
- Keyboard navigation for all controls (Tab, Enter, Arrow keys for 3D navigation alternative)
- ARIA labels on all interactive elements
- Focus indicators on all controls
- Alt text for any technical diagrams
- High contrast mode toggle option

## Technical Considerations
- 3D canvas uses full available space with `aspect-[16/9]` on mobile
- Lazy load technical report sections for performance
- WebGL fallback message for unsupported browsers
- Export functionality uses canvas.toBlob() for screenshots
- Responsive 3D camera adjustments based on viewport size