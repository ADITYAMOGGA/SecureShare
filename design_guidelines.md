# File Sharing Application Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern file-sharing platforms like WeTransfer and Dropbox Transfer, emphasizing clean utility-focused design with premium visual polish.

## Core Design Elements

### A. Color Palette
**Dark Theme Foundation:**
- Primary Background: `210 10% 7%` (dark charcoal #121212)
- Secondary Background: `210 8% 12%` (slightly lighter panels)
- Electric Blue Primary: `210 100% 50%` (#007BFF for CTAs and highlights)
- Success Green: `142 76% 36%` (for upload confirmations)
- Warning Orange: `38 92% 50%` (for expiry warnings)
- Text Primary: `0 0% 100%` (white)
- Text Secondary: `210 10% 71%` (muted gray for descriptions)

### B. Typography
**Google Fonts Implementation:**
- Primary: Inter (clean, modern sans-serif)
- Headings: Inter 600 (semibold) 
- Body: Inter 400 (regular)
- Code/Numbers: JetBrains Mono (for 5-digit codes)

**Scale:**
- Hero Headings: text-3xl md:text-4xl
- Section Titles: text-xl md:text-2xl
- Body Text: text-base
- Captions: text-sm

### C. Layout System
**Tailwind Spacing Primitives:** 2, 4, 6, 8, 12, 16
- Micro spacing: p-2, gap-2
- Standard spacing: p-4, m-4, gap-4
- Section spacing: p-8, my-8
- Large spacing: p-12, my-16

**Grid Structure:**
- Single-page layout with two main sections side-by-side on desktop
- Mobile: Stacked sections with full-width cards
- Container: max-w-6xl mx-auto px-4

### D. Component Library

**Primary Components:**
1. **Upload Zone**: Large drag-and-drop area with dashed border, hover states, and file preview cards
2. **Code Display**: Prominent 5-digit code with copy functionality and animated feedback
3. **Download Card**: Clean file information display with type icons and download button
4. **Timer Component**: Live countdown with progress ring visualization
5. **Modal Overlays**: Password entry and settings with backdrop blur
6. **File Type Icons**: PDF, DOCX, image, video, ZIP with consistent sizing

**Button Hierarchy:**
- Primary: Electric blue solid buttons for main actions
- Secondary: Outline buttons with blue borders
- Danger: Red outline for delete/cancel actions

**Form Elements:**
- Input fields with dark backgrounds and blue focus rings
- Toggle switches for password protection
- Dropdown selectors for expiry times

### E. Animations
**Minimal, Purposeful Motion:**
- Drag-and-drop: Subtle scale and border color changes
- Copy feedback: Brief checkmark animation
- File uploads: Smooth progress indicators
- Page transitions: Fade in/out effects (300ms duration)
- Hover states: Scale transforms (hover:scale-105)

## Key Design Principles

1. **Utility-First**: Every element serves a clear functional purpose
2. **Visual Hierarchy**: Size, color, and spacing guide user attention naturally
3. **Responsive Excellence**: Seamless experience across all device sizes
4. **Accessibility**: High contrast ratios, keyboard navigation, screen reader support
5. **Trust & Security**: Visual cues that reinforce security (lock icons, encryption messaging)

## Special Considerations

**No Hero Image**: This is a utility application focused on functionality over marketing appeal.

**Professional Polish**: While utility-focused, the design maintains premium visual quality through:
- Consistent spacing and typography
- Smooth micro-interactions
- High-quality iconography
- Thoughtful color application

**Error States**: Clear messaging for expired codes, upload failures, and network issues with appropriate color coding and helpful instructions.