import React, { type FC } from "react";

import type {
  PropertiesTableItem,
  PropertiesTableProps,
} from "@/components/features/properties/properties.types.ts";
import { getPropertyTypeLabel } from "@/components/features/properties/properties.utils.ts";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Link } from "@/components/ui/link";
import { cx } from "@/components/utils/cx.ts";

const PropertiesTable: FC<PropertiesTableProps> = ({ properties }) => {
  return (
    <>
      <TableMobile properties={properties} />
      <TableDesktop properties={properties} />
    </>
  );
};

const TableMobile: FC<PropertiesTableProps> = ({ properties }) => {
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);
  const fixedColumnRef = React.useRef<HTMLDivElement>(null);
  const [scrollLeft, setScrollLeft] = React.useState(0);

  /**
   * If you need to change the styles, there are two ways:
   * 1. Modify the class (e.g., `mobileThClasses`) variable directly.
   * 2. Add more classes to each element by doing `className={cx(mobileThClasses, 'your-additional-classes')}`.
   */
  const thClasses =
    "text-left text-sm/[1.5rem] font-medium text-zinc-900 dark:text-zinc-100 py-3 bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-950/10 dark:border-white/10";
  const rowClasses = "bg-white dark:bg-zinc-900 h-[100px]";
  const cellClasses =
    "py-4 align-middle border-b border-zinc-950/5 dark:border-white/5 h-[100px]";

  // These classes control the measurements of the table headers in mobile view.
  const mobileHeaders = [
    { label: "Status", minWidth: "min-w-[140px]", padding: "pl-4 pr-4" },
    { label: "Size/Units", minWidth: "min-w-[220px]", padding: "px-4" },
    { label: "Financials", minWidth: "min-w-[180px]", padding: "px-4" },
    { label: "Occupant/Owner", minWidth: "min-w-[180px]", padding: "px-4" },
    { label: "Listed", minWidth: "min-w-[120px]", padding: "px-4" },
    { label: "Updated", minWidth: "min-w-[120px]", padding: "px-4" },
    { label: "Agent", minWidth: "min-w-[200px]", padding: "px-4" },
    { label: "ID", minWidth: "min-w-[100px]", padding: "px-4" },
  ];

  /**
   * Scrollable classes for the mobile main content area.
   */
  const scrollableClasses = cx(["flex-1 relative bg-white dark:bg-zinc-900"], {
    "z-20 shadow-[-20px_0_25px_-10px_rgba(0,0,0,0.2)] dark:shadow-[-20px_0_25px_-10px_rgba(0,0,0,0.6)]":
      scrollLeft > 0,
    "z-0": scrollLeft <= 0,
  });

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrollLeft(e.currentTarget.scrollLeft);
    // Sync vertical scroll with fixed column
    if (fixedColumnRef.current) {
      fixedColumnRef.current.scrollTop = e.currentTarget.scrollTop;
    }
  };

  return (
    <>
      <div className="lg:hidden relative overflow-hidden">
        <div className="relative flex max-h-[600px]">
          {/* Fixed first column - positioned absolutely with higher z-index */}
          <div
            ref={fixedColumnRef}
            className="absolute left-0 top-0 bottom-0 flex-shrink-0 bg-white dark:bg-zinc-900 overflow-hidden z-10 pointer-events-none w-[300px]"
          >
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="text-left text-sm/[1.5rem] font-medium text-zinc-900 dark:text-zinc-100 px-4 py-3 bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-950/10 dark:border-white/10">
                    Property
                  </th>
                </tr>
              </thead>
              <tbody>
                {properties.map((item: PropertiesTableItem) => {
                  const propertyTypeLabel = getPropertyTypeLabel(item.type);

                  return (
                    <tr
                      key={item.lhid}
                      className="bg-white dark:bg-zinc-900 h-[100px]"
                    >
                      <td className="px-4 py-4 border-b border-zinc-950/5 dark:border-white/5 align-middle h-[100px]">
                        <div className="flex items-center gap-3">
                          <div className="min-w-0 flex-1">
                            <Link
                              to="/app/p/$puuid/s/details"
                              params={{
                                puuid: item.property.uuid,
                              }}
                              className="font-semibold text-base leading-tight text-zinc-950 dark:text-white hover:text-zinc-700 dark:hover:text-zinc-300 block truncate pointer-events-auto"
                              title={item.label}
                            >
                              {item.label}
                            </Link>
                            <div
                              className="text-sm text-zinc-600 dark:text-zinc-400 truncate"
                              title={item.property.unparsed_address}
                            >
                              {item.property.unparsed_address}
                            </div>
                            <div className="mt-1 flex items-center gap-2">
                              <Badge color="zinc" className="text-xs">
                                {propertyTypeLabel}
                              </Badge>
                              {item.subType && (
                                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                                  {propertyTypeLabel}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Scrollable section - covers full width including fixed column */}
          <div
            className="overflow-x-auto overflow-y-auto w-full bg-white dark:bg-zinc-900 relative"
            ref={scrollContainerRef}
            onScroll={handleScroll}
          >
            {/* Spacer to push content past fixed column */}
            <div className="flex">
              <div className="flex-shrink-0 w-[300px]" />

              {/* Scrollable content with shadow on left edge */}
              <div className={scrollableClasses}>
                <table className="w-full border-collapse">
                  <thead>
                    <tr>
                      {mobileHeaders.map((header) => (
                        <th
                          key={header.label}
                          className={cx(
                            thClasses,
                            header.padding,
                            header.minWidth,
                          )}
                        >
                          {header.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {properties.map((item) => (
                      <tr key={item.lhid} className={rowClasses}>
                        <td className={cx(cellClasses, "pl-4 pr-4")}>
                          <Badge color={item.badgeColor}>
                            {item.badgeLabel}
                          </Badge>
                        </td>
                        <td className={cx(cellClasses, "px-4")}>
                          <div className="font-medium text-zinc-900 dark:text-zinc-100">
                            {item.size}
                          </div>
                          {item.units && (
                            <div className="text-sm text-zinc-500 dark:text-zinc-400">
                              {item.units}
                            </div>
                          )}
                        </td>
                        <td className={cx(cellClasses, "px-4")}>
                          <div className="font-medium text-zinc-900 dark:text-zinc-100">
                            {item.financial}
                          </div>
                          {item.financialSub && (
                            <div className="text-sm text-zinc-500 dark:text-zinc-400">
                              {item.financialSub}
                            </div>
                          )}
                        </td>
                        <td className={cx(cellClasses, "px-4")}>
                          <div className="font-medium text-zinc-900 dark:text-zinc-100">
                            {item.occupant}
                          </div>
                          {item.occupantSub && (
                            <div className="text-sm text-zinc-500 dark:text-zinc-400">
                              {item.occupantSub}
                            </div>
                          )}
                        </td>
                        <td className={cx(cellClasses, "px-4")}>
                          <span className="text-zinc-600 dark:text-zinc-300">
                            {item.listed}
                          </span>
                        </td>
                        <td className={cx(cellClasses, "px-4")}>
                          <span className="text-zinc-600 dark:text-zinc-300">
                            {item.updated}
                          </span>
                        </td>
                        <td className={cx(cellClasses, "px-4")}>
                          <span
                            className="text-zinc-600 dark:text-zinc-300 truncate block"
                            title={item.source.email}
                          >
                            {item.source.email}
                          </span>
                        </td>
                        <td className={cx(cellClasses, "px-4")}>
                          <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                            {item.lhid}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const TableDesktop: FC<PropertiesTableProps> = ({ properties }) => {
  const thClasses =
    "text-left text-sm font-medium text-zinc-900 dark:text-zinc-100 px-6 py-3 bg-zinc-50 dark:bg-zinc-900";
  const rowClasses = "border-t border-zinc-200 dark:border-zinc-800";
  const cellClasses = "px-6 py-4 align-middle";

  // These classes control the measurements of the table headers in desktop view.
  const headers = [
    { label: "Property", minWidth: "min-w-[350px]" },
    { label: "Status", minWidth: "min-w-[140px]" },
    { label: "Size/Units", minWidth: "min-w-[220px]" },
    { label: "Financials", minWidth: "min-w-[180px]" },
    { label: "Occupant/Owner", minWidth: "min-w-[180px]" },
    { label: "Listed", minWidth: "min-w-[120px]" },
    { label: "Updated", minWidth: "min-w-[120px]" },
    { label: "Agent", minWidth: "min-w-[200px]" },
    { label: "ID", minWidth: "min-w-[100px]" },
  ];

  return (
    <>
      {/* Desktop Layout - normal table */}
      <div className="hidden lg:block overflow-x-auto -mx-6 px-6 lg:mx-0 lg:px-0">
        <div className="inline-block min-w-full align-middle">
          <div className="overflow-hidden ring-1 ring-zinc-950/10 dark:ring-white/10 lg:rounded-lg">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800">
                  {headers.map((header) => (
                    <th
                      key={header.label}
                      className={cx(thClasses, header.minWidth)}
                    >
                      {header.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {properties.map((item: PropertiesTableItem) => (
                  <tr key={item.lhid} className={rowClasses}>
                    <td className={cellClasses}>
                      <div className="flex items-center gap-3">
                        <Avatar
                          className="size-10 sm:size-12 rounded-md bg-zinc-200 dark:bg-zinc-800 flex-shrink-0"
                          src="https://placehold.co/48x48/e4e4e7/71717a?text=Property"
                          alt={item.label}
                        />
                        <div className="min-w-0 flex-1">
                          <Link
                            to="/app/p/$puuid/s/details"
                            params={{ puuid: item.property.uuid }}
                            className="font-semibold text-base leading-tight text-zinc-950 dark:text-white hover:text-zinc-700 dark:hover:text-zinc-300 block truncate"
                            title={item.label}
                          >
                            {item.label}
                          </Link>
                          <div
                            className="text-sm text-zinc-600 dark:text-zinc-400 truncate"
                            title={item.property.unparsed_address}
                          >
                            {item.property.unparsed_address}
                          </div>
                          <div className="mt-1 flex items-center gap-2">
                            <Badge color="zinc" className="text-xs">
                              {getPropertyTypeLabel(item.type)}
                            </Badge>
                            {item.subType && (
                              <span className="text-xs text-zinc-500 dark:text-zinc-400">
                                {getPropertyTypeLabel(item.subType)}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className={cellClasses}>
                      <Badge color={item.badgeColor}>{item.badgeLabel}</Badge>
                    </td>
                    <td className={cellClasses}>
                      <div className="font-medium text-zinc-900 dark:text-zinc-100">
                        {item.size}
                      </div>
                      {item.units && (
                        <div className="text-sm text-zinc-500 dark:text-zinc-400">
                          {item.units}
                        </div>
                      )}
                    </td>
                    <td className={cellClasses}>
                      <div className="font-medium text-zinc-900 dark:text-zinc-100">
                        {item.financial}
                      </div>
                      {item.financialSub && (
                        <div className="text-sm text-zinc-500 dark:text-zinc-400">
                          {item.financialSub}
                        </div>
                      )}
                    </td>
                    <td className={cellClasses}>
                      <div className="font-medium text-zinc-900 dark:text-zinc-100">
                        {item.occupant}
                      </div>
                      {item.occupantSub && (
                        <div className="text-sm text-zinc-500 dark:text-zinc-400">
                          {item.occupantSub}
                        </div>
                      )}
                    </td>
                    <td className={cellClasses}>
                      <span className="text-zinc-600 dark:text-zinc-300">
                        {item.listed}
                      </span>
                    </td>
                    <td className={cellClasses}>
                      <span className="text-zinc-600 dark:text-zinc-300">
                        {item.updated}
                      </span>
                    </td>
                    <td className={cellClasses}>
                      <span
                        className="text-zinc-600 dark:text-zinc-300 truncate block"
                        title={item.source.email}
                      >
                        {item.source.email}
                      </span>
                    </td>
                    <td className={cellClasses}>
                      <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        {item.lhid}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export { PropertiesTable };
