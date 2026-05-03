# Sticky Section Navigation

A reusable hook and component for creating sticky navigation that follows the user's scroll position and highlights the active section.

## Features

- **Automatic section detection**: Uses Intersection Observer to detect which section is currently in view
- **Smooth scrolling**: Clicking a section smoothly scrolls to that section
- **Mobile-responsive**: Different layouts for mobile (horizontal scrollable) and desktop (vertical sidebar)
- **Scroll indicators**: Shows shadows on mobile when content is scrollable
- **Customizable**: Configurable offsets, breakpoints, and observer options

## Usage

### Basic Example

```tsx
import { useStickySectionNavigation } from "@/hooks/use-sticky-section-navigation.tsx";
import { StickySectionNavigation } from "@/components/blocks/sticky-section-navigation.tsx";

const MyPage = () => {
  const [activeSection, setActiveSection] = useState("section1");

  // Define your sections
  const sections = [
    {
      id: "section1",
      title: "Section 1",
      component: <Section1Content />,
    },
    {
      id: "section2",
      title: "Section 2",
      component: <Section2Content />,
    },
  ];

  // Use the hook
  const navigationProps = useStickySectionNavigation({
    sections,
    activeSection,
    onSectionChange: setActiveSection,
  });

  return (
    <StickySectionNavigation
      {...navigationProps}
      sections={navigationProps.sectionsWithObservers}
      activeSection={activeSection}
      onSectionClick={navigationProps.handleSectionClick}
      onScroll={navigationProps.checkScrollIndicators}
      desktopTitle="Page Sections"
    />
  );
};
```

### With TanStack Router

```tsx
import { getRouteApi } from "@tanstack/react-router";

const routeApi = getRouteApi("/app/my-page");

const MyPage = () => {
  const navigate = routeApi.useNavigate();
  const search = routeApi.useSearch();
  const activeSection = search?.section || "section1";

  const handleSectionChange = (sectionId: string) => {
    navigate({
      search: (prev) => ({
        ...prev,
        section: sectionId,
      }),
      replace: true,
    });
  };

  // ... rest of the component
};
```

## Hook Options

### `useStickySectionNavigation` Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `sections` | `Section[]` | Required | Array of section objects with id, title, and component |
| `activeSection` | `string` | Required | Currently active section ID |
| `onSectionChange` | `(sectionId: string) => void` | Required | Callback when section changes |
| `observerOptions` | `IntersectionObserverInit` | `{ rootMargin: "-30% 0px -60% 0px", threshold: [0, 0.1, 0.5, 1] }` | Intersection Observer options |
| `scrollOffset` | `number` | `140` | Offset in pixels when scrolling to a section |
| `mobileBreakpoint` | `number` | `640` | Breakpoint for mobile/desktop behavior |

## Component Props

### `StickySectionNavigation` Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `sections` | `SectionWithObserver[]` | Required | Sections with observer refs from hook |
| `activeSection` | `string` | Required | Currently active section ID |
| `onSectionClick` | `(sectionId: string) => void` | Required | Handle section click |
| `scrollRef` | `RefObject<HTMLDivElement>` | Required | Ref for mobile scroll container |
| `showLeftShadow` | `boolean` | Required | Show left scroll indicator |
| `showRightShadow` | `boolean` | Required | Show right scroll indicator |
| `scrollY` | `number` | Required | Current window scroll position |
| `onScroll` | `() => void` | Required | Handle scroll events |
| `desktopTitle` | `string` | `"Sections"` | Title for desktop sidebar |
| `mobileTopOffset` | `{ scrolled: string; default: string }` | `{ scrolled: '3.4rem', default: '7.2rem' }` | Mobile nav top position |
| `desktopTopOffset` | `string` | `'13.5rem'` | Desktop sidebar top position |
| `scrollMarginTop` | `{ mobile: string; desktop: string }` | `{ mobile: 'scroll-mt-32', desktop: 'sm:scroll-mt-40' }` | Scroll margin classes |

## Limitations

- Maximum of 10 sections (due to React hooks rules)
- Requires sections to have unique IDs
- Desktop sidebar requires minimum width of 640px

## Examples

See `sticky-section-navigation.example.tsx` for complete examples including:
- Settings page with multiple sections
- Documentation page with custom offsets
- Product details page