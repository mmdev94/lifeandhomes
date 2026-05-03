import type { SectionWithObserver } from "@/hooks/use-sticky-section-navigation.tsx";

import type { PropertyDetailSection } from "@/components/features/properties/properties.types.ts";
import { Divider } from "@/components/ui/divider.tsx";
import { Heading } from "@/components/ui/heading.tsx";
import { Text } from "@/components/ui/text.tsx";

interface StickySectionNavigationProps {
  sections: SectionWithObserver[];
  activeSection: string;
  onSectionClick: (sectionId: PropertyDetailSection) => void;
  scrollRef: React.RefObject<HTMLDivElement | null>;
  showLeftShadow: boolean;
  showRightShadow: boolean;
  scrollY: number;
  onScroll: () => void;
  desktopTitle?: string;
  mobileTopOffset?: { scrolled: string; default: string };
  desktopTopOffset?: string;
  scrollMarginTop?: { mobile: string; desktop: string };
}

export const StickySectionNavigation = ({
  sections,
  activeSection,
  onSectionClick,
  scrollRef,
  showLeftShadow,
  showRightShadow,
  scrollY,
  onScroll,
  desktopTitle = "Sections",
  mobileTopOffset = { scrolled: "3.4rem", default: "7.2rem" },
  desktopTopOffset = "13.5rem",
  scrollMarginTop = { mobile: "scroll-mt-32", desktop: "sm:scroll-mt-40" },
}: StickySectionNavigationProps) => {
  return (
    <div className="relative">
      {/* Mobile Navigation - Fixed below main nav */}
      <div
        className="sm:hidden fixed left-0 right-0 z-25 bg-white dark:bg-zinc-900 transition-all duration-200"
        style={{
          top:
            scrollY > 50 ? mobileTopOffset.scrolled : mobileTopOffset.default,
        }}
      >
        <div className="relative">
          {/* Left shadow indicator */}
          <div
            className={`absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-white dark:from-zinc-900 to-transparent pointer-events-none z-10 transition-opacity duration-200 ${
              showLeftShadow ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Right shadow indicator */}
          <div
            className={`absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white dark:from-zinc-900 to-transparent pointer-events-none z-10 transition-opacity duration-200 ${
              showRightShadow ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Scrollable navigation container */}
          <div
            ref={scrollRef}
            onScroll={onScroll}
            className="overflow-x-auto scrollbar-hide"
          >
            <div className="flex items-center gap-x-2 px-4 py-3">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => onSectionClick(section.id)}
                  className={`px-3 py-1.5 text-sm font-medium rounded-full whitespace-nowrap transition-all duration-150 ${
                    activeSection === section.id
                      ? "bg-zinc-950 dark:bg-white text-white dark:text-zinc-950"
                      : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
                  }`}
                >
                  {section.title}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="px-4">
          <Divider />
        </div>
      </div>

      {/* Spacer for fixed mobile nav */}
      <div className="sm:hidden h-[4rem]"></div>

      <div className="flex flex-col sm:flex-row gap-8 relative">
        {/* Forms Content */}
        <main className="flex-1 sm:min-h-[800px]">
          <div className="space-y-12 pb-8">
            {sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                ref={section.ref}
                className={`${scrollMarginTop.mobile} ${scrollMarginTop.desktop}`}
                aria-labelledby={`${section.id}-heading`}
              >
                <Heading
                  level={2}
                  id={`${section.id}-heading`}
                  className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-6"
                >
                  {section.title}
                </Heading>
                {section.component}
              </section>
            ))}
          </div>
        </main>

        {/* Navigation Sidebar - Desktop */}
        <aside
          className="hidden sm:block sticky w-64 shrink-0 self-start"
          style={{ top: desktopTopOffset }}
        >
          <div className="bg-zinc-100 dark:bg-zinc-950 pt-4 pb-6 rounded-lg ring-1 ring-zinc-950/8 dark:ring-white/10">
            <div className="text-sm/6 font-medium text-zinc-950 dark:text-white px-4">
              <Text>
                <p>{desktopTitle}</p>
              </Text>
            </div>
            <ul
              role="list"
              className="mt-4 space-y-3.5 border-l border-zinc-200 dark:border-zinc-800 ml-4"
            >
              {sections.map((section) => (
                <li key={section.id}>
                  <button
                    type="button"
                    onClick={() => onSectionClick(section.id)}
                    className={`relative flex gap-2 pl-4 text-sm/6 font-medium hover:text-zinc-950 dark:hover:text-white w-full text-left cursor-pointer transition-all duration-150 ${
                      activeSection === section.id
                        ? "before:absolute before:inset-y-0 before:left-[-1.5px] before:w-[2px] before:rounded-full before:bg-zinc-950 dark:before:bg-white text-zinc-950 dark:text-white before:transition-all before:duration-150"
                        : "text-zinc-700 dark:text-zinc-400"
                    }`}
                  >
                    {section.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};
