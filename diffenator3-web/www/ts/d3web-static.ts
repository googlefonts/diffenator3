import type { Diff, LocationResult, Report } from "./types";
import {
  TabView,
  fontTabs,
  locationLabel,
  renderLocationDiff,
  setupAnimation,
  setVariationStyle,
  userDefinedSection,
  type TabSpec,
} from "./shared";

declare var report: Report;

function locationTab(loc: LocationResult, index: number): TabSpec {
  return {
    id: `loc:${index}`,
    label: loc.location,
    separatorBefore: index === 0,
    render: (where) => {
      setVariationStyle(loc.coords);
      where.append(`<h2 class="mt-2">${locationLabel(loc.coords)}</h2>`);
      let main = $('<div id="main"></div>');
      where.append(main);
      renderLocationDiff(loc, main);
      where.append(userDefinedSection());
      $('[data-toggle="tooltip"]').tooltip();
    },
  };
}

$(function () {
  if (!report["locations"] && !report["cmap_diff"] && !report["tables"]) {
    $("#tabcontent").html("<h3>No differences found</h3>");
    return;
  }
  let tabs = fontTabs({
    summary: report.signature_summary,
    tables: report.tables as Record<string, Diff> | undefined,
    cmap_diff: report.cmap_diff,
    languages: report.languages,
  });
  for (let [index, loc] of (report.locations ?? []).entries()) {
    tabs.push(locationTab(loc, index));
  }
  new TabView($("#locationnav"), $("#tabcontent")).setTabs(tabs);

  (document.styleSheets[0]!.cssRules[0]! as CSSStyleRule).style.setProperty(
    "src",
    "url({{ old_filename }})",
  );
  (document.styleSheets[0]!.cssRules[1]! as CSSStyleRule).style.setProperty(
    "src",
    "url({{ new_filename }})",
  );
  setupAnimation();
});
