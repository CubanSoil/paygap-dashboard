# Technical Specification: `/wedding` Page

## 1. Overview

Build a `/wedding` page using **Next.js** and **Tailwind CSS**. The page will display a gallery of wedding photos with carousel sliders (including chevrons for navigation) and embedded video playback for wedding videos.

---

## 2. Requirements

### 2.1 Functional Requirements

- Display multiple image galleries (grouped if needed, e.g., Ceremony, Reception).
- Each gallery supports horizontal carousel sliding.
- Navigation via left/right chevrons.
- Responsive design (mobile, tablet, desktop).
- Video player section for wedding videos.
- Lazy loading for images and videos.

### 2.2 Non-Functional Requirements

- Fast load time (optimize images).
- Accessible (keyboard navigation, alt text).
- SEO-friendly metadata.

---

## 3. Tech Stack

| Layer              | Technology                      |
| ------------------ | ------------------------------- |
| Framework          | Next.js (App Router)            |
| Styling            | Tailwind CSS                    |
| Image Optimization | `next/image`                    |
| Animations         | **Framer Motion**               |
| Video              | HTML5 `<video>`                 |

---

## 4. Project Structure

```text
/app
  /wedding
    page.tsx
    components/
      Gallery.tsx
      Carousel.tsx
      VideoPlayer.tsx
      Lightbox.tsx
    hooks/
      useCarousel.ts
      useSwipe.ts
/public
  /images/wedding
  /videos/wedding
```

---

## 5. Data Model

### 5.1 Image Data

```typescript
type ImageItem = {
  src: string;
  alt: string;
};
```

### 5.2 Gallery Data

```typescript
type Gallery = {
  title: string;
  images: ImageItem[];
};
```

### 5.3 Video Data

```typescript
type VideoItem = {
  src: string;
  poster?: string;
};
```

---

## 6. Components

### 6.1 Carousel Component

**Responsibilities:**

- Render images horizontally
- Handle sliding logic
- Display chevrons

**Features:**

- Scroll snapping
- Smooth transitions via **Framer Motion** (`AnimatePresence`, `motion.div`)
- Button controls

**Props:**

```typescript
images: ImageItem[]
```

---

### 6.2 Gallery Component

**Responsibilities:**

- Render gallery title
- Render Carousel

**Props:**

```typescript
gallery: Gallery
```

---

### 6.3 VideoPlayer Component

**Responsibilities:**

- Display video with controls
- Support multiple videos

**Features:**

- Play/pause
- Fullscreen
- Responsive layout

**Props:**

```typescript
videos: VideoItem[]
```

---

### 6.4 Lightbox Component

**Responsibilities:**

- Fullscreen overlay on image click
- Navigation between images

**Features:**

- Background blur + dark overlay (`backdrop-blur`)
- Image zoom + responsive scaling
- Navigation (chevrons + swipe)
- Close on: `ESC` key, backdrop click, close button
- Entry/exit animations via **Framer Motion** (`AnimatePresence`)

**Props:**

```typescript
images: ImageItem[]
initialIndex: number
onClose: () => void
```

---

## 7. Page Layout

### Structure

1. Hero section (optional title/banner)
2. Gallery sections
3. Video section

### Example Layout

```tsx
<Hero />
<Gallery />
<Gallery />
<VideoPlayer />
```

---

## 8. Styling (Tailwind CSS)

### Key Patterns

- Flexbox for carousel
- `overflow-x-scroll`
- `snap-x snap-mandatory`
- Responsive spacing

### Example Classes

```text
flex gap-4 overflow-x-auto snap-x
snap-center
hidden md:block          /* chevrons on desktop only */
```

---

## 9. Carousel Behavior

### Option A: Scroll-based

- Use `scrollLeft`
- Chevrons adjust scroll position

### Option B: Index-based (Recommended)

- Track active index in state
- Animate container with **Framer Motion** transforms

> **Decision:** Use **index-based** with Framer Motion for smoother animations and better autoplay control.

---

## 10. Accessibility

- Alt text for all images
- Keyboard navigation for carousel (arrow keys)
- ARIA labels for all controls
- Focus trapping inside lightbox
- `ESC` to close lightbox

---

## 11. Performance

- Use `next/image` with `sizes` attribute and responsive layouts
- Lazy load all offscreen images
- Compress images
- Blur placeholder (`placeholder="blur"`)
- Chunk galleries (10-15 images per section)

---

## 12. Confirmed Decisions (Locked Requirements)

| Decision        | Value                                                        |
| --------------- | ------------------------------------------------------------ |
| Carousel        | Autoplay enabled (with user controls to pause/resume)        |
| Video Source    | Local files served from `/public/videos/wedding`             |
| Lightbox        | Full-screen modal on image click                             |
| Design Style    | Premium (animations, overlays, subtle motion, blur effects)  |
| Scale           | ~50 images, 3 videos                                        |
| Mobile Priority | Mobile-first (swipe gestures, touch-friendly UI)             |
| Animation Lib   | **Framer Motion**                                            |

---

## 13. Architecture Decisions

### 13.1 Carousel Strategy (Enhanced)

- Autoplay with interval (3-5 seconds)
- Pause on hover (desktop) and on touch interaction (mobile)
- Resume after inactivity
- Infinite looping (modulo index)
- Swipe support via `useSwipe()` hook
- Animations powered by **Framer Motion** (`animate`, `transition`, `variants`)

**State:**

```typescript
currentIndex: number
isPaused: boolean
```

---

### 13.2 Video Handling (Local Files)

- Use `<video>` with native controls
- Preload metadata only
- Poster images for thumbnails
- Lazy render (only when in viewport)

**Example:**

```tsx
<video
  controls
  preload="metadata"
  className="w-full rounded-2xl shadow-lg"
>
  <source src="/videos/wedding/video1.mp4" type="video/mp4" />
</video>
```

---

### 13.3 Premium UI Enhancements (Framer Motion)

- **Fade/slide animations:** `motion.div` with `initial`, `animate`, `exit` props
- **Hover effects:** `whileHover={{ scale: 1.05 }}` on image cards
- **Staggered children:** `staggerChildren` variant for gallery grid entrance
- **Lightbox transitions:** `AnimatePresence` for mount/unmount animations
- **Scroll-triggered reveals:** `whileInView` for sections entering the viewport
- Soft shadows + rounded corners (`rounded-2xl`)
- Backdrop blur for modals (`backdrop-blur-lg`)

---

### 13.4 Hooks

| Hook             | Purpose                           |
| ---------------- | --------------------------------- |
| `useCarousel()`  | Handles autoplay, index, pausing  |
| `useSwipe()`     | Handles touch/pointer gestures    |

---

## 14. Acceptance Criteria

- [ ] Page renders without errors
- [ ] Autoplay carousel works smoothly
- [ ] Carousel works on all devices (desktop, tablet, mobile)
- [ ] Swipe gestures work on mobile
- [ ] Lightbox opens/closes reliably
- [ ] Videos load and play correctly
- [ ] No layout shift or major performance issues
- [ ] Framer Motion animations are smooth (60 fps)
- [ ] Performance is optimized (Lighthouse score > 90)

---

## 15. Future Enhancements

- Thumbnail navigation strip below carousel
- Filters (Ceremony, Reception, etc.)
- Download/share buttons
- Photo zoom with pinch gesture

---

*End of Specification*
