## 1. Product Overview
A romantic love confession website with smooth animations and modern UI, designed to create an intimate digital experience. The website guides users through an emotional journey from introduction to a heartfelt proposal message.

## 2. Core Features

### 2.1 User Roles
| Role | Registration Method | Core Permissions |
|------|---------------------|------------------|
| Visitor | Direct access | Browse all pages with correct password |

### 2.2 Feature Module
Our love website consists of the following main pages:
1. **Intro page**: Typing animation welcome message with auto-redirect
2. **Password page**: Password protection with hint and validation
3. **Main page**: Multi-section experience with Home, Gallery, and Message sections

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Intro page | Typing animation | Display "Hello babyy… welcome ❤️" with typing effect. Auto-redirect to password page after 2 seconds when animation completes |
| Intro page | Background | Fullscreen soft pink gradient background with smooth fade transitions |
| Password page | Password input | Input field with "ikaw" as correct password. Show success animation (green glow + bounce) or error animation (shake + red glow) |
| Password page | Hint display | Show "Hint: Ano lagi kong gusto?" text below title |
| Main page | Navigation bar | Top navbar with Home, Gallery, Message sections with smooth transitions |
| Main page | Home section | Display "Hi love, this website is only for you ❤️✨" with floating heart animations and fade-in effects |
| Main page | Gallery section | Responsive grid layout of placeholder images with hover scale animations and soft shadows |
| Main page | Message section | Interactive envelope animation that opens to reveal love letter with proposal message |
| Message section | Letter content | Display "My love, Gusto na sana kitang ligawan formally… Can I court you? ❤️" |
| Message section | Response buttons | Yes/No buttons with confetti animation for Yes or playful sad message for No |

## 3. Core Process
**Visitor Flow:**
1. User lands on Intro page with typing animation
2. After animation completes, auto-redirect to Password page
3. Enter password "ikaw" to proceed to Main page
4. Navigate between Home, Gallery, and Message sections
5. Open envelope to read proposal message
6. Respond with Yes (confetti) or No (sad message)

```mermaid
graph TD
    A[Intro Page] -->|Auto-redirect after 2s| B[Password Page]
    B -->|Correct password| C[Main Page - Home]
    B -->|Wrong password| B
    C --> D[Gallery Section]
    C --> E[Message Section]
    E -->|Open envelope| F[Proposal Letter]
    F -->|Yes| G[Confetti Celebration]
    F -->|No| H[Sad Message]
```

## 4. User Interface Design

### 4.1 Design Style
- **Primary colors**: Soft pink gradients (#FFB6C1, #FFC0CB)
- **Secondary colors**: Pastel red (#FF6B6B), cream (#FFF8F0), white
- **Button style**: Rounded corners with soft shadows and hover effects
- **Font**: Romantic, elegant typography with smooth animations
- **Layout**: Centered content with card-based design
- **Animations**: Smooth transitions using Framer Motion (fade, slide, bounce, scale)

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Intro page | Typing animation | Centered text with cursor blink effect, soft pink gradient background |
| Password page | Card layout | Centered card with subtle shadow, romantic typography, input field with rounded corners |
| Main page | Navigation | Clean top navbar with smooth hover transitions, active state indicators |
| Home section | Welcome message | Centered text with floating heart CSS animations, gentle fade-in effects |
| Gallery section | Image grid | Responsive grid (3 columns desktop, 1 mobile), hover scale 1.05, soft shadows |
| Message section | Envelope animation | Centered envelope graphic with pop-open animation, letter slide-up effect |

### 4.3 Responsiveness
- **Desktop-first approach** with mobile optimization
- **Breakpoints**: Mobile (< 640px), Tablet (640px-1024px), Desktop (> 1024px)
- **Touch interactions**: Optimized for mobile gestures and touch events
- **Responsive images**: Adaptive grid layouts for gallery section