/**
 * ---
 * name: import-paper-components
 * description: Create Paper pages and compact light/dark baselines for all packages/ui components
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

  function pascal(kebab) {
    return kebab
      .split("-")
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join("");
  }

  function specimenHtml(name, file, theme) {
    const fg = theme === "dark" ? "var(--color-dark-foreground)" : "var(--color-foreground)";
    const muted =
      theme === "dark" ? "var(--color-dark-muted-foreground)" : "var(--color-muted-foreground)";
    const bg = theme === "dark" ? "var(--color-dark-background)" : "var(--color-background)";
    const card = theme === "dark" ? "var(--color-dark-card)" : "var(--color-card)";
    const border = theme === "dark" ? "var(--color-dark-border)" : "var(--color-border)";
    const primary = theme === "dark" ? "var(--color-dark-primary)" : "var(--color-primary)";
    const primaryFg =
      theme === "dark"
        ? "var(--color-dark-primary-foreground)"
        : "var(--color-primary-foreground)";
    const mutedBg = theme === "dark" ? "var(--color-dark-muted)" : "var(--color-muted)";
    const secondary = theme === "dark" ? "var(--color-dark-secondary)" : "var(--color-secondary)";
    const secondaryFg =
      theme === "dark"
        ? "var(--color-dark-secondary-foreground)"
        : "var(--color-secondary-foreground)";

    const n = name.toLowerCase();
    let body = "";

    if (
      ["input", "textarea", "nativeselect", "label", "field"].some(
        (x) => n.includes(x) && n !== "inputotp" && n !== "inputgroup"
      )
    ) {
      body = `<div layer-name="Specimen" style="display:flex;flex-direction:column;gap:var(--spacing-2);width:100%;"><div style="font-family:var(--font-sans);font-size:var(--text-xs);font-weight:var(--font-weight-medium);color:${fg};">Email</div><div style="height:36px;border-radius:var(--radius-lg);border:1px solid ${border};background:${theme === "dark" ? "color-mix(var(--color-dark-input) 30%, transparent)" : bg};padding:0 12px;display:flex;align-items:center;font-family:var(--font-sans);font-size:var(--text-sm);color:${muted};">you@example.com</div></div>`;
    } else if (
      n.includes("checkbox") ||
      n.includes("radio") ||
      n.includes("switch") ||
      n === "toggle"
    ) {
      body = `<div layer-name="Specimen" style="display:flex;flex-direction:row;gap:var(--spacing-3);align-items:center;"><div style="width:16px;height:16px;border-radius:${n.includes("switch") || n === "toggle" ? "999px" : "4px"};border:1px solid ${border};background:${primary};"></div><div style="font-family:var(--font-sans);font-size:var(--text-sm);color:${fg};">Enabled</div></div>`;
    } else if (n.includes("card") || n === "item" || n === "empty") {
      body = `<div layer-name="Specimen" style="display:flex;flex-direction:column;gap:var(--spacing-2);width:100%;padding:var(--spacing-4);border:1px solid ${border};border-radius:var(--radius-lg);background:${card};"><div style="font-family:var(--font-sans);font-size:var(--text-base);font-weight:var(--font-weight-semibold);color:${fg};">${name}</div><div style="font-family:var(--font-sans);font-size:var(--text-sm);color:${muted};">Compact baseline specimen from code import.</div></div>`;
    } else if (n.includes("avatar")) {
      body = `<div layer-name="Specimen" style="display:flex;flex-direction:row;gap:var(--spacing-2);align-items:center;"><div style="width:40px;height:40px;border-radius:999px;background:${mutedBg};display:flex;align-items:center;justify-content:center;font-family:var(--font-sans);font-size:var(--text-sm);font-weight:var(--font-weight-medium);color:${fg};">JD</div><div style="width:32px;height:32px;border-radius:999px;background:${primary};"></div></div>`;
    } else if (n.includes("skeleton") || n.includes("spinner") || n.includes("progress")) {
      body = `<div layer-name="Specimen" style="display:flex;flex-direction:column;gap:var(--spacing-3);width:100%;"><div style="height:12px;width:70%;border-radius:var(--radius-sm);background:${mutedBg};"></div><div style="height:8px;width:100%;border-radius:999px;background:${mutedBg};overflow:hidden;"><div style="height:100%;width:55%;background:${primary};"></div></div></div>`;
    } else if (n.includes("badge") || n.includes("kbd") || n.includes("marker")) {
      body = `<div layer-name="Specimen" style="display:flex;flex-direction:row;gap:var(--spacing-2);"><div style="height:20px;padding:2px 8px;border-radius:var(--radius-2xl);background:${primary};color:${primaryFg};font-family:var(--font-sans);font-size:var(--text-xs);font-weight:var(--font-weight-medium);display:flex;align-items:center;">${name}</div><div style="height:20px;padding:2px 8px;border-radius:var(--radius-2xl);background:${secondary};color:${secondaryFg};font-family:var(--font-sans);font-size:var(--text-xs);display:flex;align-items:center;">secondary</div></div>`;
    } else if (n.includes("separator")) {
      body = `<div layer-name="Specimen" style="display:flex;flex-direction:column;gap:var(--spacing-3);width:100%;"><div style="font-family:var(--font-sans);font-size:var(--text-sm);color:${fg};">Above</div><div style="height:1px;width:100%;background:${border};"></div><div style="font-family:var(--font-sans);font-size:var(--text-sm);color:${fg};">Below</div></div>`;
    } else if (n.includes("table")) {
      body = `<div layer-name="Specimen" style="display:flex;flex-direction:column;width:100%;border:1px solid ${border};border-radius:var(--radius-lg);overflow:hidden;"><div style="display:flex;background:${mutedBg};padding:8px 12px;gap:24px;"><div style="flex:1;font-family:var(--font-sans);font-size:var(--text-xs);font-weight:var(--font-weight-medium);color:${muted};">Name</div><div style="flex:1;font-family:var(--font-sans);font-size:var(--text-xs);font-weight:var(--font-weight-medium);color:${muted};">Status</div></div><div style="display:flex;padding:10px 12px;gap:24px;border-top:1px solid ${border};"><div style="flex:1;font-family:var(--font-sans);font-size:var(--text-sm);color:${fg};">Acme</div><div style="flex:1;font-family:var(--font-sans);font-size:var(--text-sm);color:${muted};">Active</div></div></div>`;
    } else if (
      n.includes("tabs") ||
      n.includes("breadcrumb") ||
      n.includes("pagination") ||
      n.includes("navigation") ||
      n.includes("menubar") ||
      n.includes("buttongroup") ||
      n.includes("togglegroup")
    ) {
      body = `<div layer-name="Specimen" style="display:flex;flex-direction:row;gap:var(--spacing-1);padding:4px;border-radius:var(--radius-lg);background:${mutedBg};"><div style="padding:6px 12px;border-radius:var(--radius-md);background:${bg};font-family:var(--font-sans);font-size:var(--text-sm);font-weight:var(--font-weight-medium);color:${fg};">One</div><div style="padding:6px 12px;border-radius:var(--radius-md);font-family:var(--font-sans);font-size:var(--text-sm);color:${muted};">Two</div><div style="padding:6px 12px;border-radius:var(--radius-md);font-family:var(--font-sans);font-size:var(--text-sm);color:${muted};">Three</div></div>`;
    } else if (
      n.includes("dialog") ||
      n.includes("sheet") ||
      n.includes("drawer") ||
      n.includes("popover") ||
      n.includes("hover") ||
      n.includes("tooltip") ||
      n.includes("dropdown") ||
      n.includes("context") ||
      n.includes("command") ||
      n.includes("combobox") ||
      n.includes("select") ||
      n.includes("calendar") ||
      n.includes("sidebar")
    ) {
      body = `<div layer-name="Specimen" style="display:flex;flex-direction:column;gap:var(--spacing-3);width:100%;padding:var(--spacing-4);border:1px solid ${border};border-radius:var(--radius-lg);background:${card};"><div style="font-family:var(--font-sans);font-size:var(--text-base);font-weight:var(--font-weight-semibold);color:${fg};">${name}</div><div style="font-family:var(--font-sans);font-size:var(--text-sm);color:${muted};">Overlay / menu surface baseline. Interactive open state lives in code.</div><div style="display:flex;gap:var(--spacing-2);justify-content:flex-end;"><div style="height:32px;padding:0 12px;border-radius:var(--radius-lg);border:1px solid ${border};display:flex;align-items:center;font-family:var(--font-sans);font-size:var(--text-sm);color:${fg};">Cancel</div><div style="height:32px;padding:0 12px;border-radius:var(--radius-lg);background:${primary};display:flex;align-items:center;font-family:var(--font-sans);font-size:var(--text-sm);font-weight:var(--font-weight-medium);color:${primaryFg};">Confirm</div></div></div>`;
    } else if (n.includes("accordion") || n.includes("collapsible")) {
      body = `<div layer-name="Specimen" style="display:flex;flex-direction:column;width:100%;border:1px solid ${border};border-radius:var(--radius-lg);overflow:hidden;"><div style="display:flex;justify-content:space-between;padding:12px;font-family:var(--font-sans);font-size:var(--text-sm);font-weight:var(--font-weight-medium);color:${fg};border-bottom:1px solid ${border};"><span>Section</span><span style="color:${muted};">v</span></div><div style="padding:12px;font-family:var(--font-sans);font-size:var(--text-sm);color:${muted};">Expanded content for the baseline specimen.</div></div>`;
    } else if (n.includes("slider")) {
      body = `<div layer-name="Specimen" style="display:flex;align-items:center;width:100%;height:24px;"><div style="flex:1;height:6px;border-radius:999px;background:${mutedBg};"><div style="width:40%;height:100%;border-radius:999px;background:${primary};"></div></div></div>`;
    } else if (n.includes("chart")) {
      body = `<div layer-name="Specimen" style="display:flex;align-items:flex-end;gap:8px;height:120px;width:100%;padding-top:12px;"><div style="flex:1;height:40%;background:var(--color-chart-1);border-radius:4px 4px 0 0;"></div><div style="flex:1;height:70%;background:var(--color-chart-2);border-radius:4px 4px 0 0;"></div><div style="flex:1;height:55%;background:var(--color-chart-3);border-radius:4px 4px 0 0;"></div><div style="flex:1;height:85%;background:var(--color-chart-4);border-radius:4px 4px 0 0;"></div><div style="flex:1;height:60%;background:var(--color-chart-5);border-radius:4px 4px 0 0;"></div></div>`;
    } else {
      body = `<div layer-name="Specimen" style="display:flex;flex-direction:row;gap:var(--spacing-2);align-items:center;flex-wrap:wrap;"><div style="height:32px;padding:0 12px;border-radius:var(--radius-lg);background:${primary};display:flex;align-items:center;font-family:var(--font-sans);font-size:var(--text-sm);font-weight:var(--font-weight-medium);color:${primaryFg};">Default</div><div style="height:32px;padding:0 12px;border-radius:var(--radius-lg);border:1px solid ${border};display:flex;align-items:center;font-family:var(--font-sans);font-size:var(--text-sm);color:${fg};">Outline</div><div style="height:32px;padding:0 12px;border-radius:var(--radius-lg);background:${secondary};display:flex;align-items:center;font-family:var(--font-sans);font-size:var(--text-sm);color:${secondaryFg};">Secondary</div></div>`;
    }

    return `<div layer-name="Header" style="display:flex;flex-direction:column;gap:var(--spacing-1);width:100%;"><div style="font-family:var(--font-sans);font-size:var(--text-xl);line-height:var(--leading-xl);font-weight:var(--font-weight-semibold);color:${fg};">${name}</div><div style="font-family:var(--font-sans);font-size:var(--text-sm);line-height:var(--leading-sm);color:${muted};">packages/ui/src/components/${file}.tsx · ${theme} baseline</div></div>${body}<div layer-name="Instruction notes for agents" style="display:flex;flex-direction:column;gap:var(--spacing-1);width:100%;padding-top:var(--spacing-2);border-top:1px solid ${border};"><div style="font-family:var(--font-sans);font-size:var(--text-xs);font-weight:var(--font-weight-medium);color:${fg};">Instruction notes for agents</div><div style="font-family:var(--font-sans);font-size:var(--text-xs);line-height:var(--leading-xs);color:${muted};">Compact import specimen. Prefer code + docs for full API, slots, and interactive states.</div><div style="font-family:var(--font-sans);font-size:var(--text-xs);line-height:var(--leading-xs);color:${muted};">Do not invent variants beyond the source file.</div></div>`;
  }

  const FILE = "01M928JBPQQ80D10PRN3PRFE4C";
  const doneBaselines = new Set(["Button", "Alert", "Badge"]);

  const ls = await host.run("ls /home/johnny/projects/paper-ds/packages/ui/src/components/*.tsx").wait();
  const files = [
    ...new Set(
      ls.text
        .trim()
        .split(/\s+/)
        .map((p) => p.split("/").pop().replace(/\.tsx$/, ""))
        .filter((f) => f && /^[a-z0-9-]+$/.test(f))
    ),
  ].sort();

  let info = await mcp("get_basic_info", { fileId: FILE });
  let byName = Object.fromEntries(
    (info.pages || []).filter((p) => p.type === "page").map((p) => [p.name, p.id])
  );

  const created = [];
  for (const f of files) {
    const name = pascal(f);
    if (byName[name]) continue;
    const res = await mcp("create_page", { fileId: FILE, name, icon: "table" });
    if (!res.pageId) throw new Error(`No pageId for ${name}`);
    byName[name] = res.pageId;
    created.push(name);
  }

  info = await mcp("get_basic_info", { fileId: FILE });
  const allPages = info.pages || [];
  byName = Object.fromEntries(allPages.filter((p) => p.type === "page").map((p) => [p.name, p.id]));
  const dividers = allPages.filter((p) => p.type === "divider").map((p) => p.id);
  const componentNames = files.map(pascal).sort((a, b) => a.localeCompare(b));

  const cleanOrder = [
    byName.TEMPLATE,
    dividers[0] || { type: "divider" },
    byName.Foundations,
    byName.Components,
    ...componentNames.map((n) => byName[n]).filter(Boolean),
    byName.Blocks,
    dividers[1] || { type: "divider" },
    byName.Archive,
  ];

  const seen = new Set();
  const finalOrder = [];
  for (const item of cleanOrder) {
    const key = typeof item === "string" ? item : JSON.stringify(item);
    if (seen.has(key)) continue;
    seen.add(key);
    finalOrder.push(item);
  }
  for (const p of allPages.filter((p) => p.type === "page")) {
    if (!seen.has(p.id)) {
      const i = finalOrder.indexOf(byName.Blocks);
      finalOrder.splice(i >= 0 ? i : finalOrder.length - 1, 0, p.id);
      seen.add(p.id);
    }
  }

  await mcp("arrange_pages", { fileId: FILE, order: finalOrder });

  const results = {};
  let imported = 0;
  for (const f of files) {
    const name = pascal(f);
    const pageId = byName[name];
    if (!pageId) continue;
    if (doneBaselines.has(name)) {
      results[name] = { pageId, skipped: true, reason: "existing-baseline" };
      continue;
    }

    const pageInfo = await mcp("get_basic_info", { fileId: FILE, pageId });
    let lightId = (pageInfo.artboards || []).find((a) => a.name === `${name} · light`)?.id;
    let darkId = (pageInfo.artboards || []).find((a) => a.name === `${name} · dark`)?.id;

    if (!lightId) {
      const light = await mcp("create_artboard", {
        fileId: FILE,
        pageId,
        name: `${name} · light`,
        styles: {
          width: "520px",
          height: "fit-content",
          left: "0px",
          top: "0px",
          display: "flex",
          flexDirection: "column",
          gap: "var(--spacing-6)",
          padding: "var(--spacing-8)",
          backgroundColor: "var(--color-background)",
        },
      });
      lightId = light.id;
      await mcp("write_html", {
        fileId: FILE,
        targetNodeId: lightId,
        mode: "insert-children",
        html: specimenHtml(name, f, "light"),
      });
    }

    if (!darkId) {
      const dark = await mcp("create_artboard", {
        fileId: FILE,
        pageId,
        name: `${name} · dark`,
        styles: {
          width: "520px",
          height: "fit-content",
          left: "600px",
          top: "0px",
          display: "flex",
          flexDirection: "column",
          gap: "var(--spacing-6)",
          padding: "var(--spacing-8)",
          backgroundColor: "var(--color-dark-background)",
        },
      });
      darkId = dark.id;
      await mcp("update_styles", {
        fileId: FILE,
        updates: [{ nodeIds: [darkId], styles: { left: "600px", top: "0px" } }],
      });
      await mcp("write_html", {
        fileId: FILE,
        targetNodeId: darkId,
        mode: "insert-children",
        html: specimenHtml(name, f, "dark"),
      });
    }

    results[name] = { pageId, lightId, darkId, file: f };
    imported++;
    console.log(`imported ${imported}: ${name}`);
    if (imported % 5 === 0) {
      await mcp("finish_working_on_nodes", { fileId: FILE });
    }
  }

  await mcp("finish_working_on_nodes", { fileId: FILE });

  try {
    await mcp("set_text_content", {
      fileId: FILE,
      updates: [
        {
          nodeId: "69-0",
          html: `${files.length} components in packages/ui. Each has a page with light/dark baseline panels.`,
        },
        {
          nodeId: "6A-0",
          html: `Imported baselines · compact specimens · implementedRevision null · needs review`,
        },
      ],
    });
  } catch (e) {
    console.log("index update skipped", String(e).slice(0, 200));
  }

  const summary = {
    at: new Date().toISOString(),
    files: files.length,
    imported,
    createdPages: created,
    results,
  };
  await host.write("paper-ds/import-results.json", JSON.stringify(summary, null, 2) + "\n");
  return summary;
}
