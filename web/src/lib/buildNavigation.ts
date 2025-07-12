// lib/buildNavigation.ts
import type { WebsiteTopBarItem } from "@/types/WebsiteTopBarItem";

export function buildNavigation(raw: WebsiteTopBarItem[]) {
  const grouped = raw.reduce<Record<string, { parent: WebsiteTopBarItem; children: WebsiteTopBarItem[] }>>(
    (acc, item) => {
      if (!item.parent_label && item.label) {
        acc[item.label] = { parent: item, children: [] };
      } else if (item.parent_label) {
        acc[item.parent_label] ??= { parent: { label: item.parent_label } as any, children: [] };
        acc[item.parent_label].children.push(item);
      }
      return acc;
    },
    {}
  );

  return Object.values(grouped).map(({ parent, children }) => ({
    name: parent.label,
    href: parent.url || "#",
    items: children.length
      ? children.map((c) => ({
          name: c.label,
          href: c.url || "#",
        }))
      : undefined,
  }));
}
