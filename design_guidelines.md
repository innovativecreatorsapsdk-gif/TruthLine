# TruthLine Design Guidelines - Universe Dark Mode

## Design Approach
**Reference-Based**: Drawing from premium dark interfaces like Stripe's dashboard, Linear's sophistication, and Apple's dark mode implementation. Universe aesthetic inspired by NASA visualizations and space tech interfaces. Professional credibility meets luxury futurism.

## Color System
**Dark Foundation**:
- Background: `hsl(240 15% 7%)` - Deep space navy
- Surface: `hsl(240 12% 12%)` - Elevated card backgrounds
- Surface elevated: `hsl(240 10% 16%)` - Modal/dialog backgrounds

**Accent Colors**:
- Primary: `hsl(210 90% 55%)` - Electric cyan (CTAs, links, active states)
- Secondary: `hsl(200 85% 60%)` - Bright sky blue (hover states, highlights)
- Success/True: `hsl(160 80% 50%)` - Neon teal
- Error/False: `hsl(0 85% 60%)` - Vibrant coral red
- Warning/Misleading: `hsl(35 95% 60%)` - Bright amber
- Neutral/Unverified: `hsl(240 5% 50%)` - Muted gray

**Text Hierarchy**:
- Primary text: `hsl(0 0% 95%)` - Near white
- Secondary text: `hsl(240 5% 70%)` - Muted light gray
- Tertiary/metadata: `hsl(240 5% 50%)` - Subtle gray

**Gradients**:
- Hero: Radial from `hsl(210 90% 15%)` to `hsl(240 15% 7%)`
- Card glow: `hsl(210 90% 55% / 0.1)` to transparent
- Button glow: `hsl(210 90% 55% / 0.2)` behind primary buttons

## Typography System
**Fonts (Google Fonts)**:
- Headings: Inter (600-700 weight)
- Body: Inter (400-500 weight)

**Scale**:
- H1: 56px (mobile: 36px), weight 700, letter-spacing -0.02em
- H2: 40px (mobile: 28px), weight 600
- H3: 28px (mobile: 22px), weight 600
- Body: 18px (mobile: 16px), line-height 1.7
- Small: 14px, opacity 0.7

## Layout System
**Spacing**: Tailwind units 4, 6, 8, 12, 16, 20, 24, 32
- Section padding: py-24 (desktop), py-16 (mobile)
- Card padding: p-8
- Container: max-w-7xl with px-6

**Grid Structures**:
- Hero: Full-width centered max-w-5xl
- Features: grid-cols-1 md:grid-cols-3 gap-8
- Claim results: grid-cols-1 lg:grid-cols-2 gap-12
- Trusted sources: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6

## Component Library

### Navigation
- Glassmorphism bar: `backdrop-blur-xl bg-surface/60 border-b border-white/5`
- Height: 80px, sticky top with subtle shadow
- Logo + nav links (center) + CTA button (right)
- Mobile: Slide-in panel with glassmorphism

### Hero Section
- Full viewport (min-h-screen) with cosmic background image
- Gradient overlay: radial from center
- Centered content: Headline + subtext + CTA row
- Floating particle effect layer (subtle stars/dots)
- AI chat trigger button: bottom-right, `w-16 h-16 rounded-full` with pulse glow

### Cards
- Background: `bg-surface` with `border border-white/10`
- Border radius: 20px
- Glassmorphism: `backdrop-blur-md bg-surface/80`
- Glow effect on hover: `shadow-[0_0_30px_hsl(210_90%_55%/0.15)]`
- Verdict badges: Rounded-full pills with glow matching verdict color

### AI Chat Interface
- Slide-in panel: `w-[440px]` desktop, full-width mobile
- Glassmorphism: `backdrop-blur-2xl bg-surface/95 border-l border-white/10`
- User bubbles: `bg-primary text-white` with neon glow
- AI bubbles: `bg-surface border border-white/10`
- Input: Sticky bottom with glowing focus ring

### Claim Verification
- Centered `max-w-4xl` section
- Large textarea: `bg-surface border-2 border-white/20 rounded-2xl` with focus glow
- Primary CTA: `bg-primary` with gradient overlay and outer glow
- Results: Animated card reveal with verdict icon, confidence meter (gradient fill), evidence list with interactive hover states

### Screenshot Checker
- Upload zone: Dashed border with `border-primary/30`, gradient background on drag-over
- Image preview: Border with neon glow effect
- Analysis overlay: Glassmorphism panel with OCR results

### Buttons
- Primary: `bg-primary px-8 py-4 rounded-xl` with `shadow-[0_0_20px_hsl(210_90%_55%/0.3)]` and gradient shine overlay
- Secondary: `bg-surface border-2 border-primary/50 px-6 py-3 rounded-xl`
- Glassmorphism buttons on hero: `backdrop-blur-md bg-white/10 border border-white/20` - no hover background changes, rely on border/glow shifts
- Icon buttons: `rounded-full p-4 hover:bg-white/5`

### Forms
- Inputs: `bg-surface border-2 border-white/20 rounded-xl px-4 py-3.5` with cyan glow on focus
- Labels: `text-sm font-medium opacity-80 mb-3`
- Error: `border-error` with matching text color

## Images
**Hero Background**: Cosmic/space imagery - deep field stars, nebula clouds, or abstract universe visualization. Dark with blue/cyan tones. Apply gradient overlay for text readability.

**Feature Icons**: Use Heroicons with cyan stroke, placed above feature titles

**About Section**: Team photo with cosmic overlay or abstract tech visualization representing AI verification

**Placement**: Hero (full-width background), section dividers (subtle constellation patterns), card backgrounds (very subtle space texture)

## Animations (Framer Motion)
- Page load: Fade + slide up stagger (0.5s)
- Card hover: Lift `translateY(-6px)` + glow intensity increase (0.3s ease-out)
- Hero CTA: Gentle pulse glow animation (2s infinite)
- Verdict reveal: Scale + rotate entrance with glow expansion
- Chat messages: Slide from side with opacity (0.25s)
- Button hover: Glow spread (0.2s)
- Floating particles: Slow vertical drift with opacity fade

## Dashboard Sections

### Trending Rumors
- Large cards with glassmorphism backgrounds
- Claim headline, verdict badge (top-right), timestamp, engagement metrics
- Grid layout with stagger-fade entrance animation

### Trusted Sources
- Logo cards with subtle hover glow
- 3-column grid, each with organization name, credibility badge, description
- Educational articles: Dark cards with cyan accent borders

### Statistics Banner
- Full-width section with cosmic background
- Large numbers with glowing cyan accents
- Grid of 3-4 key metrics (claims verified, accuracy rate, etc.)

## Accessibility
- Contrast: Minimum 7:1 for body text on dark backgrounds
- Focus rings: 3px cyan glow outline
- Reduced motion: Disable particle effects and complex animations
- Screen reader: ARIA labels on all interactive glassmorphism elements

## Responsive Breakpoints
- Mobile (<640px): Single column, reduced glows, simplified gradients
- Tablet (640-1024px): 2-column grids, maintained glassmorphism
- Desktop (>1024px): Full multi-column, enhanced visual effects