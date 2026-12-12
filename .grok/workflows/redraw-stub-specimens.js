/**
 * ---
 * name: redraw-stub-specimens
 * description: Replace Cancel/Confirm overlay stubs with component-accurate Paper specimens
 * ---
 */
export default async function run() {
  async function mcp(tool, args) {
    const out = await host.mcp.call("paper", tool, args);
    const text = out.text || "";
    if (out.status === "failed" || /Weekly MCP limit|upgrade to Paper Pro/i.test(text)) {
      throw new Error(`${tool} failed: ${text.slice(0, 800)}`);
    }
    const parts = [];
    let depth = 0;
    let start = -1;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (c === "{") {
        if (depth === 0) start = i;
        depth++;
      } else if (c === "}") {
        depth--;
        if (depth === 0 && start >= 0) {
          try {
            parts.push(JSON.parse(text.slice(start, i + 1)));
          } catch {}
          start = -1;
        }
      }
    }
    const merged = Object.assign({}, ...(parts.length ? parts : [{}]));
    if (out.structured && typeof out.structured === "object") {
      Object.assign(merged, out.structured);
    }
    return merged;
  }

  function themeVars(theme) {
    const d = theme === "dark";
    return {
      fg: d ? "var(--color-dark-foreground)" : "var(--color-foreground)",
      muted: d ? "var(--color-dark-muted-foreground)" : "var(--color-muted-foreground)",
      bg: d ? "var(--color-dark-background)" : "var(--color-background)",
      card: d ? "var(--color-dark-card)" : "var(--color-card)",
      border: d ? "var(--color-dark-border)" : "var(--color-border)",
      primary: d ? "var(--color-dark-primary)" : "var(--color-primary)",
      primaryFg: d
        ? "var(--color-dark-primary-foreground)"
        : "var(--color-primary-foreground)",
      mutedBg: d ? "var(--color-dark-muted)" : "var(--color-muted)",
      accent: d ? "var(--color-dark-accent)" : "var(--color-accent)",
      accentFg: d ? "var(--color-dark-accent-foreground)" : "var(--color-accent-foreground)",
      popover: d ? "var(--color-dark-popover)" : "var(--color-popover)",
      popoverFg: d
        ? "var(--color-dark-popover-foreground)"
        : "var(--color-popover-foreground)",
      destructive: d ? "var(--color-dark-destructive)" : "var(--color-destructive)",
      input: d
        ? "color-mix(var(--color-dark-input) 30%, transparent)"
        : "var(--color-background)",
      inputBorder: d ? "var(--color-dark-input)" : "var(--color-input)",
      sidebar: d ? "var(--color-dark-sidebar)" : "var(--color-sidebar)",
      sidebarFg: d
        ? "var(--color-dark-sidebar-foreground)"
        : "var(--color-sidebar-foreground)",
      sidebarBorder: d
        ? "var(--color-dark-sidebar-border)"
        : "var(--color-sidebar-border)",
      sidebarAccent: d
        ? "var(--color-dark-sidebar-accent)"
        : "var(--color-sidebar-accent)",
    };
  }

  const font = "var(--font-sans)";
  const chevron = (color) =>
    `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`;
  const chevronRight = (color) =>
    `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`;
  const check = (color) =>
    `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;
  const search = (color) =>
    `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`;
  const xIcon = (color) =>
    `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;

  function menuItem(t, label, opts = {}) {
    const {
      shortcut,
      destructive,
      accent,
      trailing,
      leading,
    } = opts;
    const color = destructive ? t.destructive : accent ? t.accentFg : t.popoverFg;
    const bg = accent ? t.accent : "transparent";
    return `<div layer-name="MenuItem ${label}" style="display:flex;flex-direction:row;align-items:center;gap:6px;width:100%;padding:4px 6px;border-radius:var(--radius-md);background:${bg};"><div style="display:flex;flex-direction:row;align-items:center;gap:6px;flex:1;min-width:0;">${leading || ""}<div style="font-family:${font};font-size:var(--text-sm);line-height:var(--leading-sm);color:${color};">${label}</div></div>${shortcut ? `<div style="font-family:${font};font-size:var(--text-xs);color:${t.muted};letter-spacing:0.08em;">${shortcut}</div>` : ""}${trailing || ""}</div>`;
  }

  // Match code: shadow-md (always black) + ring-1 ring-foreground/10 — never glow with theme fg.
  const shadowMd = "0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)";
  const ring = (t) => `1px solid color-mix(${t.fg} 10%, transparent)`;

  function menuSurface(t, itemsHtml, width = "220px") {
    return `<div layer-name="Menu content" style="display:flex;flex-direction:column;gap:2px;width:${width};padding:4px;border-radius:var(--radius-lg);background:${t.popover};box-shadow:${shadowMd};outline:${ring(t)};">${itemsHtml}</div>`;
  }

  function triggerBtn(t, label) {
    return `<div layer-name="Trigger" style="height:32px;padding:0 12px;border-radius:var(--radius-lg);border:1px solid ${t.border};background:${t.bg};display:flex;align-items:center;gap:6px;font-family:${font};font-size:var(--text-sm);color:${t.fg};width:fit-content;">${label}${chevron(t.muted)}</div>`;
  }

  function specimen(name, theme) {
    const t = themeVars(theme);
    switch (name) {
      case "DropdownMenu":
      case "ContextMenu":
        return `<div layer-name="Specimen" style="display:flex;flex-direction:column;gap:var(--spacing-3);width:100%;align-items:flex-start;">${name === "DropdownMenu" ? triggerBtn(t, "Open menu") : `<div style="font-family:${font};font-size:var(--text-sm);color:${t.muted};">Right-click target · open state</div>`}${menuSurface(
          t,
          `${menuItem(t, "Profile", { shortcut: "⇧⌘P" })}${menuItem(t, "Billing", { shortcut: "⌘B" })}${menuItem(t, "Settings", { accent: true })}${`<div style="height:1px;width:100%;background:${t.border};margin:2px 0;"></div>`}${menuItem(t, "Team", { trailing: chevronRight(t.muted) })}${menuItem(t, "Invite users", { trailing: chevronRight(t.muted) })}${`<div style="height:1px;width:100%;background:${t.border};margin:2px 0;"></div>`}${menuItem(t, "Log out", { shortcut: "⇧⌘Q", destructive: true })}`
        )}</div>`;

      case "Menubar":
        return `<div layer-name="Specimen" style="display:flex;flex-direction:column;gap:var(--spacing-3);width:100%;align-items:flex-start;"><div layer-name="Menubar" style="display:flex;flex-direction:row;gap:2px;padding:4px;border-radius:var(--radius-lg);border:1px solid ${t.border};background:${t.bg};width:fit-content;"><div style="padding:4px 10px;border-radius:var(--radius-md);background:${t.accent};font-family:${font};font-size:var(--text-sm);color:${t.fg};">File</div><div style="padding:4px 10px;border-radius:var(--radius-md);font-family:${font};font-size:var(--text-sm);color:${t.fg};">Edit</div><div style="padding:4px 10px;border-radius:var(--radius-md);font-family:${font};font-size:var(--text-sm);color:${t.fg};">View</div><div style="padding:4px 10px;border-radius:var(--radius-md);font-family:${font};font-size:var(--text-sm);color:${t.fg};">Help</div></div>${menuSurface(
          t,
          `${menuItem(t, "New Tab", { shortcut: "⌘T" })}${menuItem(t, "New Window", { shortcut: "⌘N" })}${`<div style="height:1px;width:100%;background:${t.border};margin:2px 0;"></div>`}${menuItem(t, "Share", { trailing: chevronRight(t.muted) })}${`<div style="height:1px;width:100%;background:${t.border};margin:2px 0;"></div>`}${menuItem(t, "Print…", { shortcut: "⌘P" })}`
        )}</div>`;

      case "Select":
        return `<div layer-name="Specimen" style="display:flex;flex-direction:column;gap:var(--spacing-2);width:100%;align-items:flex-start;"><div layer-name="SelectTrigger" style="height:32px;min-width:180px;padding:0 8px 0 10px;border-radius:var(--radius-lg);border:1px solid ${t.inputBorder};background:${t.input};display:flex;align-items:center;justify-content:space-between;gap:8px;"><div style="font-family:${font};font-size:var(--text-sm);color:${t.fg};">Banana</div>${chevron(t.muted)}</div>${menuSurface(
          t,
          `${`<div style="padding:4px 6px;font-family:${font};font-size:var(--text-xs);color:${t.muted};">Fruits</div>`}${menuItem(t, "Apple")}${menuItem(t, "Banana", { accent: true, trailing: check(t.fg) })}${menuItem(t, "Blueberry")}${menuItem(t, "Grapes")}${menuItem(t, "Pineapple")}`,
          "180px"
        )}</div>`;

      case "Combobox":
        return `<div layer-name="Specimen" style="display:flex;flex-direction:column;gap:var(--spacing-2);width:100%;align-items:flex-start;"><div layer-name="ComboboxTrigger" style="height:32px;min-width:220px;padding:0 8px 0 10px;border-radius:var(--radius-lg);border:1px solid ${t.inputBorder};background:${t.input};display:flex;align-items:center;justify-content:space-between;gap:8px;"><div style="font-family:${font};font-size:var(--text-sm);color:${t.fg};">Next.js</div>${chevron(t.muted)}</div>${menuSurface(
          t,
          `<div style="display:flex;align-items:center;gap:8px;height:32px;padding:0 8px;border-radius:var(--radius-md);background:${t.mutedBg};margin-bottom:2px;">${search(t.muted)}<div style="font-family:${font};font-size:var(--text-sm);color:${t.muted};">Search framework…</div></div>${menuItem(t, "Next.js", { accent: true, trailing: check(t.fg) })}${menuItem(t, "SvelteKit")}${menuItem(t, "Nuxt.js")}${menuItem(t, "Remix")}${menuItem(t, "Astro")}`,
          "220px"
        )}</div>`;

      case "Command":
        return `<div layer-name="Specimen" style="display:flex;flex-direction:column;width:100%;max-width:360px;border-radius:var(--radius-lg);background:${t.popover};outline:${ring(t)};box-shadow:${shadowMd};overflow:hidden;"><div style="display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid ${t.border};">${search(t.muted)}<div style="font-family:${font};font-size:var(--text-sm);color:${t.muted};">Type a command or search…</div></div><div style="display:flex;flex-direction:column;gap:2px;padding:4px;"><div style="padding:6px 8px;font-family:${font};font-size:var(--text-xs);color:${t.muted};">Suggestions</div>${menuItem(t, "Calendar")}${menuItem(t, "Search Emoji")}${menuItem(t, "Calculator", { accent: true })}<div style="padding:6px 8px;font-family:${font};font-size:var(--text-xs);color:${t.muted};">Settings</div>${menuItem(t, "Profile", { shortcut: "⌘P" })}${menuItem(t, "Billing", { shortcut: "⌘B" })}${menuItem(t, "Settings", { shortcut: "⌘S" })}</div></div>`;

      case "Dialog":
        return `<div layer-name="Specimen" style="display:flex;flex-direction:column;width:100%;max-width:360px;gap:16px;padding:16px;border-radius:var(--radius-xl);background:${t.popover};outline:${ring(t)};box-shadow:none;position:relative;"><div style="position:absolute;top:8px;right:8px;width:28px;height:28px;border-radius:var(--radius-md);display:flex;align-items:center;justify-content:center;">${xIcon(t.muted)}</div><div style="display:flex;flex-direction:column;gap:8px;padding-right:24px;"><div style="font-family:${font};font-size:var(--text-base);font-weight:var(--font-weight-semibold);color:${t.popoverFg};">Edit profile</div><div style="font-family:${font};font-size:var(--text-sm);line-height:var(--leading-sm);color:${t.muted};">Make changes to your profile here. Click save when you are done.</div></div><div style="display:flex;flex-direction:column;gap:8px;"><div style="font-family:${font};font-size:var(--text-sm);font-weight:var(--font-weight-medium);color:${t.fg};">Name</div><div style="height:32px;border-radius:var(--radius-lg);border:1px solid ${t.inputBorder};background:${t.input};padding:0 12px;display:flex;align-items:center;font-family:${font};font-size:var(--text-sm);color:${t.fg};">Pedro Duarte</div></div><div style="display:flex;flex-direction:row;gap:8px;justify-content:flex-end;"><div style="height:32px;padding:0 12px;border-radius:var(--radius-lg);border:1px solid ${t.border};display:flex;align-items:center;font-family:${font};font-size:var(--text-sm);color:${t.fg};">Cancel</div><div style="height:32px;padding:0 12px;border-radius:var(--radius-lg);background:${t.primary};display:flex;align-items:center;font-family:${font};font-size:var(--text-sm);font-weight:var(--font-weight-medium);color:${t.primaryFg};">Save changes</div></div></div>`;

      case "AlertDialog":
        return `<div layer-name="Specimen" style="display:flex;flex-direction:column;width:100%;max-width:360px;gap:16px;padding:16px;border-radius:var(--radius-xl);background:${t.popover};outline:${ring(t)};box-shadow:none;"><div style="display:flex;flex-direction:column;gap:8px;"><div style="font-family:${font};font-size:var(--text-base);font-weight:var(--font-weight-semibold);color:${t.popoverFg};">Are you absolutely sure?</div><div style="font-family:${font};font-size:var(--text-sm);line-height:var(--leading-sm);color:${t.muted};">This action cannot be undone. This will permanently delete your account and remove your data from our servers.</div></div><div style="display:flex;flex-direction:row;gap:8px;justify-content:flex-end;"><div style="height:32px;padding:0 12px;border-radius:var(--radius-lg);border:1px solid ${t.border};display:flex;align-items:center;font-family:${font};font-size:var(--text-sm);color:${t.fg};">Cancel</div><div style="height:32px;padding:0 12px;border-radius:var(--radius-lg);background:${t.destructive};display:flex;align-items:center;font-family:${font};font-size:var(--text-sm);font-weight:var(--font-weight-medium);color:${t.primaryFg};">Continue</div></div></div>`;

      case "Sheet":
        return `<div layer-name="Specimen" style="display:flex;flex-direction:row;width:100%;height:280px;border-radius:var(--radius-lg);border:1px solid ${t.border};overflow:hidden;background:${t.mutedBg};"><div style="flex:1;padding:16px;"><div style="font-family:${font};font-size:var(--text-sm);color:${t.muted};">Page content</div></div><div layer-name="Sheet panel" style="width:240px;height:100%;display:flex;flex-direction:column;gap:16px;padding:16px;background:${t.popover};border-left:1px solid ${t.border};box-shadow:-8px 0 24px rgba(0,0,0,0.25);"><div style="display:flex;justify-content:space-between;align-items:flex-start;"><div style="display:flex;flex-direction:column;gap:4px;"><div style="font-family:${font};font-size:var(--text-base);font-weight:var(--font-weight-semibold);color:${t.popoverFg};">Edit profile</div><div style="font-family:${font};font-size:var(--text-sm);color:${t.muted};">Sheet slides from the edge.</div></div>${xIcon(t.muted)}</div><div style="display:flex;flex-direction:column;gap:8px;flex:1;"><div style="height:32px;border-radius:var(--radius-lg);border:1px solid ${t.inputBorder};background:${t.input};"></div><div style="height:32px;border-radius:var(--radius-lg);border:1px solid ${t.inputBorder};background:${t.input};"></div></div><div style="height:32px;border-radius:var(--radius-lg);background:${t.primary};display:flex;align-items:center;justify-content:center;font-family:${font};font-size:var(--text-sm);font-weight:var(--font-weight-medium);color:${t.primaryFg};">Save</div></div></div>`;

      case "Drawer":
        return `<div layer-name="Specimen" style="display:flex;flex-direction:column;justify-content:flex-end;width:100%;height:280px;border-radius:var(--radius-lg);border:1px solid ${t.border};overflow:hidden;background:${t.mutedBg};"><div layer-name="Drawer panel" style="display:flex;flex-direction:column;gap:12px;padding:12px 16px 16px;background:${t.popover};border-top-left-radius:var(--radius-xl);border-top-right-radius:var(--radius-xl);outline:1px solid color-mix(${t.fg} 10%, transparent);"><div style="width:40px;height:4px;border-radius:999px;background:${t.mutedBg};align-self:center;"></div><div style="font-family:${font};font-size:var(--text-base);font-weight:var(--font-weight-semibold);color:${t.popoverFg};">Move goal</div><div style="font-family:${font};font-size:var(--text-sm);line-height:var(--leading-sm);color:${t.muted};">Set your daily activity goal. Drag the handle or use the sheet pattern on mobile.</div><div style="display:flex;flex-direction:row;gap:8px;justify-content:flex-end;"><div style="height:32px;padding:0 12px;border-radius:var(--radius-lg);border:1px solid ${t.border};display:flex;align-items:center;font-family:${font};font-size:var(--text-sm);color:${t.fg};">Cancel</div><div style="height:32px;padding:0 12px;border-radius:var(--radius-lg);background:${t.primary};display:flex;align-items:center;font-family:${font};font-size:var(--text-sm);font-weight:var(--font-weight-medium);color:${t.primaryFg};">Save</div></div></div></div>`;

      case "Popover":
        return `<div layer-name="Specimen" style="display:flex;flex-direction:column;gap:var(--spacing-2);width:100%;align-items:flex-start;">${triggerBtn(t, "Open popover")}<div layer-name="Popover content" style="display:flex;flex-direction:column;gap:12px;width:260px;padding:16px;border-radius:var(--radius-lg);background:${t.popover};outline:${ring(t)};box-shadow:${shadowMd};"><div style="display:flex;flex-direction:column;gap:4px;"><div style="font-family:${font};font-size:var(--text-sm);font-weight:var(--font-weight-medium);color:${t.popoverFg};">Dimensions</div><div style="font-family:${font};font-size:var(--text-sm);color:${t.muted};">Set the dimensions for the layer.</div></div><div style="display:flex;flex-direction:column;gap:8px;"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px;"><div style="font-family:${font};font-size:var(--text-sm);color:${t.fg};width:56px;">Width</div><div style="height:32px;flex:1;border-radius:var(--radius-lg);border:1px solid ${t.inputBorder};background:${t.input};padding:0 10px;display:flex;align-items:center;font-family:${font};font-size:var(--text-sm);color:${t.fg};">100%</div></div><div style="display:flex;align-items:center;justify-content:space-between;gap:12px;"><div style="font-family:${font};font-size:var(--text-sm);color:${t.fg};width:56px;">Height</div><div style="height:32px;flex:1;border-radius:var(--radius-lg);border:1px solid ${t.inputBorder};background:${t.input};padding:0 10px;display:flex;align-items:center;font-family:${font};font-size:var(--text-sm);color:${t.fg};">25px</div></div></div></div></div>`;

      case "HoverCard":
        return `<div layer-name="Specimen" style="display:flex;flex-direction:column;gap:var(--spacing-2);width:100%;align-items:flex-start;"><div style="font-family:${font};font-size:var(--text-sm);color:${t.fg};text-decoration:underline;text-underline-offset:4px;">@paper</div><div layer-name="HoverCard content" style="display:flex;flex-direction:column;gap:12px;width:280px;padding:16px;border-radius:var(--radius-lg);background:${t.popover};outline:${ring(t)};box-shadow:${shadowMd};"><div style="display:flex;flex-direction:row;gap:12px;align-items:center;"><div style="width:40px;height:40px;border-radius:999px;background:${t.mutedBg};flex-shrink:0;"></div><div style="display:flex;flex-direction:column;gap:2px;"><div style="font-family:${font};font-size:var(--text-sm);font-weight:var(--font-weight-semibold);color:${t.popoverFg};">Paper</div><div style="font-family:${font};font-size:var(--text-sm);color:${t.muted};">@paper</div></div></div><div style="font-family:${font};font-size:var(--text-sm);line-height:var(--leading-sm);color:${t.popoverFg};">The design tool for product teams. Preview surfaces on hover without committing a click.</div></div></div>`;

      case "Tooltip":
        return `<div layer-name="Specimen" style="display:flex;flex-direction:column;gap:var(--spacing-2);width:100%;align-items:flex-start;"><div style="height:32px;padding:0 12px;border-radius:var(--radius-lg);border:1px solid ${t.border};display:flex;align-items:center;font-family:${font};font-size:var(--text-sm);color:${t.fg};width:fit-content;">Hover</div><div layer-name="Tooltip content" style="display:flex;flex-direction:column;align-items:center;gap:0;"><div style="padding:6px 12px;border-radius:var(--radius-md);background:${t.fg};font-family:${font};font-size:var(--text-xs);color:${t.bg};width:fit-content;">Add to library</div><div style="width:10px;height:10px;background:${t.fg};transform:rotate(45deg);margin-top:-5px;"></div></div></div>`;

      case "Calendar":
        return `<div layer-name="Specimen" style="display:flex;flex-direction:column;gap:12px;width:280px;padding:12px;border-radius:var(--radius-lg);background:${t.popover};outline:1px solid color-mix(${t.fg} 10%, transparent);"><div style="display:flex;justify-content:space-between;align-items:center;"><div style="font-family:${font};font-size:var(--text-sm);font-weight:var(--font-weight-medium);color:${t.popoverFg};">December 2026</div><div style="display:flex;gap:4px;"><div style="width:28px;height:28px;border-radius:var(--radius-md);display:flex;align-items:center;justify-content:center;">${chevron(t.muted)}</div><div style="width:28px;height:28px;border-radius:var(--radius-md);display:flex;align-items:center;justify-content:center;transform:rotate(180deg);">${chevron(t.muted)}</div></div></div><div style="display:flex;flex-direction:row;justify-content:space-between;">${["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => `<div style="width:32px;text-align:center;font-family:${font};font-size:var(--text-xs);color:${t.muted};">${d}</div>`).join("")}</div>${[0, 1, 2, 3, 4].map((week) => `<div style="display:flex;flex-direction:row;justify-content:space-between;">${[0, 1, 2, 3, 4, 5, 6].map((day) => { const n = week * 7 + day - 0; const date = n - 1; const show = date >= 1 && date <= 31; const selected = date === 5; return `<div style="width:32px;height:32px;border-radius:999px;display:flex;align-items:center;justify-content:center;font-family:${font};font-size:var(--text-sm);background:${selected ? t.primary : "transparent"};color:${selected ? t.primaryFg : show ? t.fg : "transparent"};">${show ? date : ""}</div>`; }).join("")}</div>`).join("")}</div>`;

      case "Sidebar":
        return `<div layer-name="Specimen" style="display:flex;flex-direction:row;width:100%;height:280px;border-radius:var(--radius-lg);border:1px solid ${t.border};overflow:hidden;"><div layer-name="Sidebar" style="width:220px;height:100%;display:flex;flex-direction:column;gap:8px;padding:12px;background:${t.sidebar};border-right:1px solid ${t.sidebarBorder};"><div style="font-family:${font};font-size:var(--text-sm);font-weight:var(--font-weight-semibold);color:${t.sidebarFg};padding:4px 8px;">Paper DS</div><div style="padding:6px 8px;border-radius:var(--radius-md);background:${t.sidebarAccent};font-family:${font};font-size:var(--text-sm);color:${t.sidebarFg};">Dashboard</div><div style="padding:6px 8px;border-radius:var(--radius-md);font-family:${font};font-size:var(--text-sm);color:${t.muted};">Projects</div><div style="padding:6px 8px;border-radius:var(--radius-md);font-family:${font};font-size:var(--text-sm);color:${t.muted};">Settings</div></div><div style="flex:1;padding:16px;background:${t.bg};"><div style="font-family:${font};font-size:var(--text-sm);color:${t.muted};">Main content</div></div></div>`;

      default:
        return null;
    }
  }

  const FILE = "01M928JBPQQ80D10PRN3PRFE4C";
  const results = JSON.parse(await host.read("paper-ds/import-results.json"));
  const targets = [
    "AlertDialog",
    "Calendar",
    "Combobox",
    "Command",
    "ContextMenu",
    "Dialog",
    "Drawer",
    "DropdownMenu",
    "HoverCard",
    "Menubar",
    "Popover",
    "Select",
    "Sheet",
    "Sidebar",
    "Tooltip",
  ];

  const redrawn = [];
  const errors = [];

  for (const name of targets) {
    const entry = results.results[name];
    if (!entry?.lightId || !entry?.darkId) {
      errors.push({ name, error: "missing artboard ids" });
      continue;
    }

    for (const [theme, artboardId] of [
      ["light", entry.lightId],
      ["dark", entry.darkId],
    ]) {
      try {
        const kids = await mcp("get_children", {
          fileId: FILE,
          nodeIds: [artboardId],
        });
        const parent = (kids.parents || [])[0] || kids;
        const children = parent.children || [];
        const specimenNode = children.find((c) => c.name === "Specimen");
        const html = specimen(name, theme);
        if (!html) throw new Error(`no specimen template for ${name}`);
        if (specimenNode?.id) {
          await mcp("write_html", {
            fileId: FILE,
            targetNodeId: specimenNode.id,
            mode: "replace",
            html,
          });
        } else {
          await mcp("write_html", {
            fileId: FILE,
            targetNodeId: artboardId,
            mode: "insert-children",
            html,
          });
        }
        await mcp("update_styles", {
          fileId: FILE,
          updates: [{ nodeIds: [artboardId], styles: { height: "fit-content" } }],
        });
      } catch (e) {
        errors.push({ name, theme, error: String(e?.message || e) });
      }
    }

    // Refresh agent notes
    try {
      for (const artboardId of [entry.lightId, entry.darkId]) {
        const kids = await mcp("get_children", {
          fileId: FILE,
          nodeIds: [artboardId],
        });
        const parent = (kids.parents || [])[0] || kids;
        const children = parent.children || [];
        const notes = children.find((c) => /Instruction notes/i.test(c.name || ""));
        if (!notes?.id) continue;
        const theme = artboardId === entry.darkId ? "dark" : "light";
        const t = themeVars(theme);
        await mcp("write_html", {
          fileId: FILE,
          targetNodeId: notes.id,
          mode: "replace",
          html: `<div layer-name="Instruction notes for agents" style="display:flex;flex-direction:column;gap:var(--spacing-1);width:100%;padding-top:var(--spacing-2);border-top:1px solid ${t.border};"><div style="font-family:${font};font-size:var(--text-xs);font-weight:var(--font-weight-medium);color:${t.fg};">Instruction notes for agents</div><div style="font-family:${font};font-size:var(--text-xs);line-height:var(--leading-xs);color:${t.muted};">Open-state specimen matched to ${name} structure from packages/ui. Prefer code for focus, keyboard, and animation.</div><div style="font-family:${font};font-size:var(--text-xs);line-height:var(--leading-xs);color:${t.muted};">Do not invent variants beyond the source file.</div></div>`,
        });
      }
    } catch (e) {
      errors.push({ name, error: `notes: ${String(e?.message || e)}` });
    }

    redrawn.push(name);
  }

  await mcp("finish_working_on_nodes", { fileId: FILE });

  const out = {
    at: new Date().toISOString(),
    redrawn,
    errors,
    count: redrawn.length,
  };
  await host.write("paper-ds/redraw-stub-results.json", JSON.stringify(out, null, 2) + "\n");
  return out;
}
