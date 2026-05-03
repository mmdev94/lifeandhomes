import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";

import type { PropertyDetailSection } from "@/components/features/properties/properties.types.ts";

// TODO)): Too many types here. We should refactor this to a type file.
export interface Section {
  id: PropertyDetailSection;
  title: string;
  component: React.ReactNode;
}

export interface StickySectionNavigationOptions {
  sections: Section[];
  activeSection: string;
  onSectionChange: (sectionId: PropertyDetailSection) => void;
  observerOptions?: IntersectionObserverInit;
  scrollOffset?: number;
  mobileBreakpoint?: number;
}

export interface SectionWithObserver extends Section {
  ref: (node?: Element | null) => void;
  inView: boolean;
}

export const useStickySectionNavigation = ({
  sections,
  activeSection,
  onSectionChange,
  observerOptions = {
    rootMargin: "-30% 0px -60% 0px",
    threshold: [0, 0.1, 0.5, 1],
  },
  scrollOffset = 140,
  mobileBreakpoint = 640,
}: StickySectionNavigationOptions) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftShadow, setShowLeftShadow] = useState(false);
  const [showRightShadow, setShowRightShadow] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const isManualNavigation = useRef(false);

  // Create intersection observers for each section
  // We need to call hooks unconditionally, so we create a fixed number of observers
  const observer1 = useInView(observerOptions);
  const observer2 = useInView(observerOptions);
  const observer3 = useInView(observerOptions);
  const observer4 = useInView(observerOptions);
  const observer5 = useInView(observerOptions);
  const observer6 = useInView(observerOptions);
  const observer7 = useInView(observerOptions);
  const observer8 = useInView(observerOptions);
  const observer9 = useInView(observerOptions);
  const observer10 = useInView(observerOptions);

  // Array of all observers
  const allObservers = [
    observer1,
    observer2,
    observer3,
    observer4,
    observer5,
    observer6,
    observer7,
    observer8,
    observer9,
    observer10,
  ];

  // Map sections with their observers
  const sectionsWithObservers: SectionWithObserver[] = sections.map(
    (section, index) => ({
      ...section,
      ref: allObservers[index] ? allObservers[index][0] : () => {},
      inView: allObservers[index] ? allObservers[index][1] : false,
    }),
  );

  // Check scroll indicators for mobile navigation
  const checkScrollIndicators = useCallback(() => {
    if (scrollRef.current && window.innerWidth < mobileBreakpoint) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftShadow(scrollLeft > 0);
      setShowRightShadow(scrollLeft < scrollWidth - clientWidth - 1);
    }
  }, [mobileBreakpoint]);

  // Handle section click
  const handleSectionClick = useCallback(
    (sectionId: PropertyDetailSection) => {
      isManualNavigation.current = true;
      onSectionChange(sectionId);

      requestAnimationFrame(() => {
        const allElements = document.querySelectorAll(`#${sectionId}`);
        let visibleElement: Element | null = null;

        allElements.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.height > 0) {
            visibleElement = el;
          }
        });

        if (visibleElement) {
          if (window.innerWidth < mobileBreakpoint) {
            (visibleElement as HTMLElement).scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          } else {
            const targetElement = visibleElement as HTMLElement;
            const yOffset = -scrollOffset;
            const y =
              targetElement.getBoundingClientRect().top +
              window.scrollY +
              yOffset;

            window.scrollTo({
              top: y,
              behavior: "smooth",
            });
          }
        }
      });

      setTimeout(() => {
        isManualNavigation.current = false;
      }, 1200);
    },
    [onSectionChange, mobileBreakpoint, scrollOffset],
  );

  // Extract individual inView values for dependency array
  const inView1 = observer1[1];
  const inView2 = observer2[1];
  const inView3 = observer3[1];
  const inView4 = observer4[1];
  const inView5 = observer5[1];
  const inView6 = observer6[1];
  const inView7 = observer7[1];
  const inView8 = observer8[1];
  const inView9 = observer9[1];
  const inView10 = observer10[1];

  // Extract inView values for dependency array
  const inViewValues = useMemo(
    () => allObservers.map((o) => o[1]),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      inView1,
      inView2,
      inView3,
      inView4,
      inView5,
      inView6,
      inView7,
      inView8,
      inView9,
      inView10,
    ],
  );

  // Update active section based on intersection observer
  useEffect(() => {
    if (isManualNavigation.current) return;

    const inViewSection = sectionsWithObservers.find(
      (section) => section.inView,
    );

    if (inViewSection && activeSection !== inViewSection.id) {
      onSectionChange(inViewSection.id);
    }
  }, [inViewValues, activeSection, onSectionChange, sectionsWithObservers]);

  // Handle window events
  useEffect(() => {
    checkScrollIndicators();

    const handleResize = () => checkScrollIndicators();
    const handleScroll = () => setScrollY(window.scrollY);

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [checkScrollIndicators]);

  // Scroll to section on initial load or when activeSection changes from external source
  useEffect(() => {
    if (
      activeSection &&
      window.innerWidth >= mobileBreakpoint &&
      isManualNavigation.current
    ) {
      const allElements = document.querySelectorAll(`#${activeSection}`);
      let visibleElement: Element | null = null;

      allElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.height > 0) {
          visibleElement = el;
        }
      });

      if (visibleElement) {
        const rect = (visibleElement as Element).getBoundingClientRect();
        const absoluteTop = rect.top + window.scrollY;
        const scrollToPosition = absoluteTop - scrollOffset;

        window.scrollTo({
          top: scrollToPosition,
          behavior: "smooth",
        });
      }
    }
  }, [activeSection, mobileBreakpoint, scrollOffset]);

  return {
    scrollRef,
    showLeftShadow,
    showRightShadow,
    scrollY,
    sectionsWithObservers,
    handleSectionClick,
    checkScrollIndicators,
  };
};
