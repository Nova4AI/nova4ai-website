# Nova4AI Web Assets — Pixel Design

Ready-to-use SVGs for the Nova4AI landing page.
**Copy this entire folder to `/root/nova4ai-website/public/assets/`**

## Service Icons (64×64px, scalable)
| File | Service | Usage |
|------|---------|-------|
| `icon-ai-agents.svg` | AI Agents | Services section card icon |
| `icon-workflow-automation.svg` | Workflow Automation | Services section card icon |
| `icon-chatbots.svg` | Chatbots | Services section card icon |
| `icon-ai-strategy.svg` | AI Strategy | Services section card icon |
| `icon-ai-software-dev.svg` | AI-Powered Software Dev | Services section card icon |

**Usage in HTML/JSX:**
```jsx
<img src="/assets/icon-ai-agents.svg" width="64" height="64" alt="AI Agents" />
// or inline for color theming:
<Image src="/assets/icon-ai-agents.svg" ... />
```

## Background Pattern
| File | Usage |
|------|-------|
| `bg-pattern-tile.svg` | Tiling section background (80×80px tile) |

**CSS usage:**
```css
.section-pattern {
  background-image: url('/assets/bg-pattern-tile.svg');
  background-repeat: repeat;
  background-size: 80px 80px;
  /* Adjust opacity on a pseudo-element for subtlety */
}
```

## Logo / Favicon
| File | Usage |
|------|-------|
| `logo-favicon.svg` | Browser favicon, 32×32 base, scales cleanly to 16/48/64px |

**Next.js / HTML:**
```html
<link rel="icon" type="image/svg+xml" href="/assets/logo-favicon.svg" />
```

## Section Dividers
| File | Shape | Usage |
|------|-------|-------|
| `divider-wave.svg` | Smooth wave | Between soft sections |
| `divider-angle.svg` | Sharp diagonal | Between hero/feature sections |

**CSS usage (preserveAspectRatio="none" means it stretches full-width):**
```css
.divider { width: 100%; height: 60px; display: block; }
```
```jsx
<img src="/assets/divider-wave.svg" className="divider" alt="" aria-hidden="true" />
```
Flip vertically with `transform: scaleY(-1)` to reverse direction.

## Decorative Elements
| File | Usage |
|------|-------|
| `accent-line.svg` | Gradient HR replacement, card top-border accent |
| `deco-orbit-cluster.svg` | Hero section BG decoration (position: absolute, opacity 0.15) |

**Accent line:**
```jsx
<img src="/assets/accent-line.svg" style={{width:'100%', height:'4px'}} alt="" aria-hidden="true" />
```

**Orbit cluster (hero decoration):**
```jsx
<img src="/assets/deco-orbit-cluster.svg"
  style={{position:'absolute', right:'-80px', top:'-80px', width:'500px', opacity:0.15, pointerEvents:'none'}}
  alt="" aria-hidden="true" />
```

## Brand Colors (use in CSS/Tailwind)
```css
:root {
  --indigo:   #4F46E5;
  --indigo-d: #3730A3;
  --midnight: #0D0D1A;
  --cyan:     #06B6D4;
  --cyan-l:   #22D3EE;
  --violet:   #7C3AED;
  --slate-w:  #F8FAFC;
  --slate-g:  #64748B;
  --success:  #10B981;
  --warning:  #F59E0B;
  --error:    #EF4444;
}
```

## Fonts (add to HTML head or Next.js layout)
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400&display=swap" rel="stylesheet">
```
