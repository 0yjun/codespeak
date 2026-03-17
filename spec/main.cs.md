# Specification: ./output/chzzk-platform

## Project Configuration

---

### Technology

- use node.js + Next.js 16(App Router), typescript

---

### Framework & Styling

- Framework: Next.js 16 (App Router)
- Setup: MUST use create-next-app CLI for initial scaffolding.
- Path: All files should be generated within the ./output/chzzk-platform directory.
- **Engine**: Next.js 16 (App Router), typescript
- **Styling**: Tailwind CSS (Utility-first classes)
- **Theme**: Dark Mode (Background: `#0f0f0f`, Primary: `#00ffa3` - Chzzk Green)
- **Icons**: Lucide-react (Search, Bell, Video, Menu, Users)

---

## Project Setup Instruction

- **Initialization**: Run `npx create-next-app@latest` in a NEW directory.
- **Strict Mode**: Do not write individual files until the Next.js boilerplate is fully generated.

---

## Data Models (Mock Data)

### `LiveStream` Entity

```json
{
  "id": "string",
  "thumbnail": "url",
  "title": "string",
  "streamer": {
    "name": "string",
    "profileImage": "url",
    "isPartner": "boolean"
  },
  "viewerCount": "number",
  "category": "string",
  "tags": ["string"]
}
```

### `SidebarChannel` Entity

- **Status**: `LIVE` | `OFFLINE`
- **Fields**: `name`, `profileImage`, `category`, `viewerCount` (if LIVE)

---

## Layout Structure (`app/layout.tsx`)

### Global Shell

1. **Container**: `flex h-screen w-full bg-[#0f0f0f] text-white overflow-hidden`
2. **Header**: Fixed top, height `64px`, border-b `border-[#1e1e1e]`
3. **Main Body**: `flex flex-1 pt-[64px]`
   - **Left**: `Sidebar` (Width: `240px`, scrollable)
   - **Center**: `ContentArea` (Flex-1, scrollable)

---

## Component Specifications

### 1. Global Header (`Header`)

- **Left**: Logo (`Chzzk` styled with green gradient)
- **Center**: Search Bar
  - Container: `relative w-[400px]`
  - Input: `w-full bg-[#1e1e1e] rounded-full py-2 px-4 focus:outline-none border border-transparent focus:border-[#00ffa3]`
- **Right**: Action Icons
  - `VideoPlus`, `Bell`, `UserAvatar` (40x40 circle)

### 2. Navigation Sidebar (`Sidebar`)

- **Section: Following**
  - List of `SidebarChannel` where status is `LIVE`.
  - Display: Small Avatar, Channel Name, Green Dot (indicator), Viewer count (Right-aligned).
- **Section: Recommended**
  - List of `SidebarChannel`.
- **Style**: `bg-[#18181b] border-r border-[#1e1e1e] flex flex-col gap-2 p-2`

### 3. Category Bar (`CategoryNav`)

- **Behavior**: Horizontal scrollable list of tags.
- **Items**: "전체", "라이브", "라운지", "e스포츠", "합방", "버튜버".
- **Active State**: `bg-[#00ffa3] text-black font-bold`.
- **Inactive State**: `bg-[#2a2a2a] text-white hover:bg-[#3e3e3e]`.

### 4. Live Stream Grid (`LiveGrid`)

- **Grid Layout**: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4`
- **Card Component (`LiveCard`)**:
  - **Thumbnail Area**: `relative aspect-video rounded-xl overflow-hidden`
    - Overlay: "LIVE" badge (Top-left, red), "Viewer Count" (Bottom-left, black translucent).
  - **Info Area**: `flex mt-3 gap-3`
    - Left: Streamer Avatar (`w-10 h-10 rounded-full`)
    - Right:
      - Title: `font-bold line-clamp-1`
      - Streamer Name: `text-sm text-gray-400 flex items-center gap-1` (Show checkmark icon if `isPartner`)
      - Category: `text-xs text-gray-500`

---

## Implementation Logic

### Rendering Mock Data

1. Define `MOCK_STREAMS` array with 12 entries.
2. Define `MOCK_FOLLOWING` array with 5 entries.
3. Map `MOCK_STREAMS` to `LiveCard` components within the `LiveGrid`.

### Interactive States (CSS Only)

- **Hover on Card**: Thumbnail scale up `scale-105` and transition.
- **Sidebar Collapse**: (Optional) Width transition from `240px` to `72px`.

---

## External Reference Classes (Tailwind)

- **Primary Green**: `text-[#00ffa3]`, `bg-[#00ffa3]`
- **Dark Background**: `bg-[#0f0f0f]`
- **Surface Level 1**: `bg-[#18181b]`
- **Surface Level 2**: `bg-[#1e1e1e]`
- **Border Color**: `border-[#1e1e1e]`

---
