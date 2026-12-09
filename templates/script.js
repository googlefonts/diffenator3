/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./ts/shared.ts"
/*!**********************!*\
  !*** ./ts/shared.ts ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TabView: () => (/* binding */ TabView),
/* harmony export */   addAGlyph: () => (/* binding */ addAGlyph),
/* harmony export */   addAWord: () => (/* binding */ addAWord),
/* harmony export */   cmapDiff: () => (/* binding */ cmapDiff),
/* harmony export */   diffFeatures: () => (/* binding */ diffFeatures),
/* harmony export */   diffKerns: () => (/* binding */ diffKerns),
/* harmony export */   diffLanguages: () => (/* binding */ diffLanguages),
/* harmony export */   diffSignatureSummary: () => (/* binding */ diffSignatureSummary),
/* harmony export */   diffSignificantTables: () => (/* binding */ diffSignificantTables),
/* harmony export */   diffTables: () => (/* binding */ diffTables),
/* harmony export */   fontTabs: () => (/* binding */ fontTabs),
/* harmony export */   hasKernChanges: () => (/* binding */ hasKernChanges),
/* harmony export */   hasLanguageChanges: () => (/* binding */ hasLanguageChanges),
/* harmony export */   locationLabel: () => (/* binding */ locationLabel),
/* harmony export */   renderGlyphs: () => (/* binding */ renderGlyphs),
/* harmony export */   renderKernsTab: () => (/* binding */ renderKernsTab),
/* harmony export */   renderLanguagesTab: () => (/* binding */ renderLanguagesTab),
/* harmony export */   renderLocationDiff: () => (/* binding */ renderLocationDiff),
/* harmony export */   renderSummaryTab: () => (/* binding */ renderSummaryTab),
/* harmony export */   renderTableDiff: () => (/* binding */ renderTableDiff),
/* harmony export */   renderTablesTab: () => (/* binding */ renderTablesTab),
/* harmony export */   renderWords: () => (/* binding */ renderWords),
/* harmony export */   setVariationStyle: () => (/* binding */ setVariationStyle),
/* harmony export */   setupAnimation: () => (/* binding */ setupAnimation),
/* harmony export */   userDefinedSection: () => (/* binding */ userDefinedSection)
/* harmony export */ });
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./types */ "./ts/types.ts");

function toTitleCase(str) {
    return str.replace(/\w\S*/g, (text) => text.charAt(0).toUpperCase() + text.substring(1).toLowerCase());
}
function renderTableDiff(node, toplevel) {
    var wrapper = $("<div> </div>");
    if (!node) {
        return wrapper;
    }
    if ((0,_types__WEBPACK_IMPORTED_MODULE_0__.isSimpleDiff)(node)) {
        var before = $("<span/>");
        before.addClass("attr-before");
        before.html(" " + node[0] + " ");
        var after = $("<span/>");
        after.addClass("attr-after");
        after.append(renderTableDiff(node[1], true).children());
        wrapper.append(before);
        wrapper.append(after);
        return wrapper;
    }
    if ((0,_types__WEBPACK_IMPORTED_MODULE_0__.isValue)(node)) {
        var thing = $("<span/>");
        thing.html(node);
        wrapper.append(thing);
        return wrapper;
    }
    for (const [key, value] of Object.entries(node)) {
        var display = $("<div/>");
        display.addClass("node");
        if (!toplevel) {
            display.hide();
        }
        display.append(key);
        display.append(renderTableDiff(value, false).children());
        if (display.children(".node").length > 0) {
            display.addClass("closed");
        }
        wrapper.append(display);
    }
    return wrapper;
}
function addAGlyph(glyph, where) {
    let title = "";
    if (glyph.name) {
        title = "name: " + glyph.name;
    }
    let cp = "<br>U+" +
        (glyph.string.codePointAt(0) ?? 0)
            .toString(16)
            .padStart(4, "0")
            .toUpperCase();
    let pixeldiff_title = "";
    if ("differing_pixels" in glyph) {
        pixeldiff_title = `${glyph.differing_pixels} pixels`;
    }
    if ("has_overlap_difference" in glyph && glyph.has_overlap_difference) {
        if ("differing_pixels" in glyph) {
            pixeldiff_title += "; ";
        }
        pixeldiff_title += "Overlaps differ";
    }
    where.append(`
        <div class="cell-glyph ${activeFontClass()}">
        <div data-bs-toggle="tooltip" data-bs-html="true" title="${pixeldiff_title}"> ${glyph.string}
        <div class="codepoint" data-bs-toggle="tooltip" data-bs-html="true" title="${title}">
        ${cp}
        </div>
        </div>
    `);
}
function addAWord(diff, where) {
    if (!diff.buffer_b) {
        diff.buffer_b = diff.buffer_a;
    }
    where.append(`
		<div class="cell-word ${activeFontClass()}">
		<span class="word-stack" data-toggle="tooltip" data-html="true" data-title="Before: <pre>${diff.buffer_a}</pre>After: <pre>${diff.buffer_b}</pre><br>difference: ${diff.differing_pixels} pixels">
		<span class="word-shown">${diff.word}</span>
		<span class="word-sizer word-sizer-before" aria-hidden="true">${diff.word}</span>
		<span class="word-sizer word-sizer-after" aria-hidden="true">${diff.word}</span>
		</span>
		</div>
	`);
}
function diffTables(report) {
    $("#difftable").empty();
    $("#difftable").append(`<h4 class="mt-2 box-title">Table-level details</h4>`);
    $("#difftable").append(renderTableDiff({ tables: report.tables }, true).children());
    $("#difftable .node").on("click", function (e) {
        $(this).toggleClass("closed open");
        $(this).children(".node").toggle();
        e.stopPropagation();
    });
}
function diffFeatures(report) {
    $("#difffeatures").empty();
    let tables = report.tables;
    if (!tables) {
        $("#difffeatures").append(`<p>No changes to features</p>`);
        return;
    }
    const isAllNull = (arr) => arr.every((v) => v === null || v === undefined);
    let changes = {};
    for (var table of ["GPOS", "GSUB"]) {
        let layout_table = tables[table];
        if (table in tables && "feature_list" in layout_table) {
            let features = layout_table.feature_list;
            for (var [feature_name, lookups] of Object.entries(features)) {
                if ((0,_types__WEBPACK_IMPORTED_MODULE_0__.isSimpleDiff)(lookups)) {
                    lookups = { 0: lookups };
                }
                let lookupsNew = lookups;
                let left_lookups = Object.values(lookupsNew).map((l) => l && l[0]);
                let right_lookups = Object.values(lookupsNew).map((l) => l && l[1]);
                console.log(table, feature_name, left_lookups, right_lookups);
                let status = isAllNull(left_lookups)
                    ? "added"
                    : isAllNull(right_lookups)
                        ? "removed"
                        : left_lookups.length != right_lookups.length
                            ? `modified (${left_lookups.length} → ${right_lookups.length})`
                            : "modified";
                changes[`${table} ${feature_name}`] = status;
            }
        }
    }
    $("#difffeatures").append(`<h3 class="border-top pt-2 border-dark-subtle">Modified Features</h3>`);
    if (Object.keys(changes).length == 0) {
        $("#difffeatures").append(`<p>No changes to features</p>`);
        return;
    }
    $("#difffeatures").append(`<table class="table table-striped" id="difffeatures"><tr><th>Feature</th><th>Status</th></table>`);
    for (let [feature, status] of Object.entries(changes)) {
        let row = $("<tr>");
        row.append(`<td>${feature}</td>`);
        row.append(`<td>${status}</td>`);
        $("#difffeatures table").append(row);
    }
}
function diffLanguages(report) {
    $("#difflanguages").empty();
    $("#difflanguages").append(`<h3 class="border-top pt-2 border-dark-subtle">Modified Languages</h3>`);
    let notSame = Object.entries(report).filter(([name, diff]) => diff.score_a !== diff.score_b || diff.level_a !== diff.level_b);
    if (notSame.length === 0) {
        $("#difflanguages").append(`<p>No changes to languages</p>`);
        return;
    }
    $("#difflanguages").append(`<table class="table table-striped" id="difflanguages"><tr><th>Language</th><th>Before</th><th>After</th></tr></table>`);
    for (let [name, diff] of notSame) {
        let row = $("<tr>");
        row.append(`<td>${name}</td>`);
        row.append(`<td>${diff.level_a} (${diff.score_a}%)</td>`);
        row.append(`<td>${diff.level_b} (${diff.score_b}%)</td>`);
        $("#difflanguages table").append(row);
    }
}
function diffSignificantTables(report) {
    // Pull things we care about out of the table diff
    let tables = report.tables;
    if (!tables) {
        return;
    }
    let result = $("<tbody/>");
    let table = $("<table/>").addClass("table table-striped");
    table.append(result);
    if ("name" in tables) {
        let name_table = tables["name"];
        result.append(`<tr><th colspan="3">Name Table Changes</th></tr>`);
        for (let [name_id, thing] of Object.entries(name_table)) {
            name_id = toTitleCase(name_id.replaceAll("_", " "));
            if (name_id.startsWith("Nameid ")) {
                continue;
            }
            for (let [language, entry] of Object.entries(thing)) {
                if (!(0,_types__WEBPACK_IMPORTED_MODULE_0__.isSimpleDiff)(entry)) {
                    let element = renderTableDiff(entry, true);
                    let row = $("<tr/>");
                    row.append(`<td>${name_id} (${language})</td>`);
                    let after_td = $("<td/>");
                    after_td.append(element.children());
                    row.append(after_td);
                    table.children().first().append(row);
                    continue;
                }
                let [before, after] = entry;
                let row = $("<tr/>");
                row.append(`<td>${name_id} (${language})</td>`);
                let before_td = $("<td/>").addClass("attr-before").text(before);
                let after_td = $("<td/>").addClass("attr-after").text(after);
                row.append(before_td);
                row.append(after_td);
                table.children().first().append(row);
            }
        }
    }
    // Vertical metrics
    let vmetricsRows = [];
    const vMetricsFields = [
        ["hhea", "ascent"],
        ["hhea", "descent"],
        ["hhea", "line_gap"],
        ["OS/2", "s_typo_ascender"],
        ["OS/2", "s_typo_descender"],
        ["OS/2", "s_typo_line_gap"],
        ["OS/2", "us_win_ascent"],
        ["OS/2", "us_win_descent"],
    ];
    for (let [table_name, field_name] of vMetricsFields) {
        if (table_name in tables) {
            let table = tables[table_name];
            if (field_name in table) {
                let entry = table[field_name];
                if ((0,_types__WEBPACK_IMPORTED_MODULE_0__.isSimpleDiff)(entry)) {
                    let [before, after] = entry;
                    let row = $("<tr/>");
                    row.append(`<td>${table_name}.${toTitleCase(field_name.replaceAll("_", " ")).replaceAll(" ", "")}</td>`);
                    let before_td = $("<td/>").addClass("attr-before").text(before);
                    let after_td = $("<td/>").addClass("attr-after").text(after);
                    row.append(before_td);
                    row.append(after_td);
                    vmetricsRows.push(row);
                }
            }
        }
    }
    if (vmetricsRows.length > 0) {
        result.append(`<tr><th colspan="3">Vertical Metrics Changes</th></tr>`);
        result.append(vmetricsRows);
    }
    // fvar, avar
    if ("fvar" in tables) {
        result.append(`<tr><th colspan="3">fvar Table Changes</th></tr>`);
        result.append(`<tr><td colspan="3">The fvar table has changed. See the full table diff below.</td></tr>`);
    }
    if ("avar" in tables) {
        result.append(`<tr><th colspan="3">avar Table Changes</th></tr>`);
        result.append(`<tr><td colspan="3">The avar table has changed. See the full table diff below.</td></tr>`);
    }
    // Other stuff.
    let lookIn = [
        ["head", "units_per_em"],
        ["head", "font_revision"],
        ["head", "flags"],
        ["head", "mac_style"],
        ["os/2", "fs_type"],
        ["os/2", "fs_selection"],
    ];
    let otherChanges = [];
    for (let [table_name, field_name] of lookIn) {
        if (table_name in tables) {
            let table = tables[table_name];
            if (field_name in table) {
                let entry = table[field_name];
                if ((0,_types__WEBPACK_IMPORTED_MODULE_0__.isSimpleDiff)(entry)) {
                    let [before, after] = entry;
                    let row = $("<tr/>");
                    row.append(`<td>${table_name}.${toTitleCase(field_name.replaceAll("_", " ")).replaceAll(" ", "")}</td>`);
                    if (field_name == "font_revision") {
                        before = parseFloat(before).toFixed(3);
                        after = parseFloat(after).toFixed(3);
                    }
                    else if (field_name == "flags" ||
                        field_name == "mac_style" ||
                        field_name == "fs_type" ||
                        field_name == "fs_selection") {
                        before = "0b" + before.toString(2).toUpperCase();
                        after = "0b" + after.toString(2).toUpperCase();
                    }
                    let before_td = $("<td/>").addClass("attr-before").text(before);
                    let after_td = $("<td/>").addClass("attr-after").text(after);
                    row.append(before_td);
                    row.append(after_td);
                    otherChanges.push(row);
                }
            }
        }
    }
    if (otherChanges.length > 0) {
        result.append(`<tr><th colspan="3">Other Significant Changes</th></tr>`);
        result.append(otherChanges);
    }
    $("#diffsignificanttables").empty();
    $("#diffsignificanttables").append(`<h3 class="border-top pt-2 border-dark-subtle">Significant Table Changes</h3>`);
    if (result.children().length == 0) {
        $("#diffsignificanttables").append(`<tr><th>No significant table changes</th></tr>`);
    }
    else {
        $("#diffsignificanttables").append(table);
    }
}
function diffKerns(report) {
    $("#diffkerns").empty();
    if (!report["kerns"] || Object.keys(report["kerns"]).length == 0) {
        $("#diffkerns").append(`<p>No changes to kerning</p>`);
        return;
    }
    $("#diffkerns").append(`<h3 class="border-top pt-2 border-dark-subtle">Modified Kerns</h3>`);
    $("#diffkerns").append(`<table class="table table-striped" id="diffkerns"><tr><th>Pair</th><th>Before</th><th>After</th></tr></table>`);
    for (let [pair, value] of Object.entries(report["kerns"])) {
        if (pair == "error") {
            $("#diffkerns").append(`<p class="text-danger">Error: ${value}</p>`);
            continue;
        }
        else {
            let row = $("<tr>");
            row.append(`<td>${pair}</td>`);
            row.append(`<td>${serializeKernBefore(value)}</td>`);
            row.append(`<td>${serializeKernAfter(value)}</td>`);
            $("#diffkerns table").append(row);
        }
    }
}
function serializeKernBefore(kern) {
    if ((0,_types__WEBPACK_IMPORTED_MODULE_0__.isSimpleDiff)(kern)) {
        return serializeKern(kern[0], -1);
    }
    return serializeKern(kern, 0);
}
function serializeKernAfter(kern) {
    if ((0,_types__WEBPACK_IMPORTED_MODULE_0__.isSimpleDiff)(kern)) {
        return serializeKern(kern[1], -1);
    }
    return serializeKern(kern, 1);
}
function serializeKern(kern, index) {
    let string = "";
    if (kern === null || kern === undefined) {
        return "(null)";
    }
    if (kern.x) {
        string += serializeKernValue(kern.x, index);
    }
    else if (kern.y) {
        string = "0";
    }
    if (kern.y) {
        string += "," + serializeKernValue(kern.y, index);
    }
    if (!kern.x_placement && !kern.y_placement) {
        return string;
    }
    string += "@";
    if (kern.x_placement) {
        string += serializeKernValue(kern.x_placement, index);
    }
    else if (kern.y_placement) {
        string += "0";
    }
    if (kern.y_placement) {
        string += "," + serializeKernValue(kern.y_placement, index);
    }
    return string;
}
function serializeKernValue(kern, index) {
    if (typeof kern == "number") {
        return kern;
    }
    let string = "(";
    let verybig = Object.entries(kern).length > 5;
    for (let [key, value] of Object.entries(kern)) {
        if (key == "default") {
            string += value[index] + " ";
        }
        else {
            string += value[index] + "@" + key + " ";
        }
        if (verybig) {
            string += "<br>";
        }
    }
    return string.trim() + ")";
}
let glyphSortMode = "change";
function compareByUnicode(a, b) {
    const aCodePoints = Array.from(a.string, (ch) => ch.codePointAt(0) ?? 0);
    const bCodePoints = Array.from(b.string, (ch) => ch.codePointAt(0) ?? 0);
    const len = Math.min(aCodePoints.length, bCodePoints.length);
    for (let i = 0; i < len; i++) {
        if (aCodePoints[i] !== bCodePoints[i]) {
            return aCodePoints[i] - bCodePoints[i];
        }
    }
    return aCodePoints.length - bCodePoints.length;
}
function compareByChange(a, b) {
    const diff = (b.differing_pixels ?? 0) - (a.differing_pixels ?? 0);
    if (diff !== 0) {
        return diff;
    }
    return compareByUnicode(a, b);
}
function cmapDiff(cmap_diff) {
    $("#cmapdiff").empty();
    $("#cmapdiff").append(`<h3 class="border-top pt-2 border-dark-subtle">Added and Removed Encoded Glyphs</h3>`);
    if (cmap_diff && (cmap_diff.new || cmap_diff.missing)) {
        if (cmap_diff.new) {
            $("#cmapdiff").append(`<h4>Added Glyphs</h4><p>Be sure to look at the 'after' because the 'before' will likely show tofu</p>`);
            let added = $("<div>");
            for (let glyph of [...cmap_diff.new].sort(compareByUnicode)) {
                addAGlyph(glyph, added);
            }
            $("#cmapdiff").append(added);
        }
        if (cmap_diff.missing) {
            $("#cmapdiff").append(`<h4>Removed Glyphs</h4>`);
            let missing = $("<div>");
            for (let glyph of [...cmap_diff.missing].sort(compareByUnicode)) {
                addAGlyph(glyph, missing);
            }
            $("#cmapdiff").append(missing);
        }
    }
    else {
        $("#cmapdiff").append(`<p>No changes to encoded glyphs</p>`);
    }
}
let currentFontState = "before";
function activeFontClass() {
    return currentFontState === "after" ? "font-after" : "font-before";
}
function setupAnimation() {
    function setFontState(state) {
        currentFontState = state;
        if (state === "after") {
            $(".font-before")
                .not("#fontbefore h2, #fontafter h2")
                .removeClass("font-before")
                .addClass("font-after");
        }
        else {
            $(".font-after")
                .not("#fontbefore h2, #fontafter h2")
                .removeClass("font-after")
                .addClass("font-before");
        }
        $("#fonttoggle .font-toggle-option").each(function () {
            const isActive = $(this).data("font-state") === state;
            $(this)
                .toggleClass("is-active", isActive)
                .attr("aria-pressed", String(isActive));
        });
    }
    function toggleFontState() {
        setFontState(currentFontState === "before" ? "after" : "before");
    }
    $("#fonttoggle .font-toggle-option")
        .off("click")
        .on("click", function () {
        const targetState = $(this).data("font-state");
        if (targetState === "before" || targetState === "after") {
            setFontState(targetState);
        }
    });
    let animationHandle = null;
    function animate() {
        toggleFontState();
        animationHandle = setTimeout(animate, 1000);
    }
    $("#fontanimate")
        .off("click")
        .on("click", function () {
        if (animationHandle === null) {
            $(this).text("Stop");
            animate();
        }
        else {
            $(this).text("Animate");
            clearTimeout(animationHandle);
            animationHandle = null;
        }
    });
}
/**
 * Human-readable label for a designspace location, e.g. "wght=400 wdth=100".
 * Returns "Default" when there are no coordinates.
 */
function locationLabel(coords) {
    if (coords && Object.keys(coords).length > 0) {
        return Object.entries(coords)
            .map(([axis, value]) => `${axis}=${value}`)
            .join(" ");
    }
    return "Default";
}
/**
 * Set the `font-variation-settings` on the first @font-face rule pair, so the
 * rendered glyph/word cells reflect the requested axis location.
 */
function setVariationStyle(coords) {
    let rule = document.styleSheets[0].cssRules[2].style;
    let cssSetting = coords
        ? Object.entries(coords)
            .map(([axis, value]) => `"${axis}" ${value}`)
            .join(", ")
        : "";
    rule.setProperty("font-variation-settings", cssSetting);
}
/**
 * Render a list of glyph diffs into `where`. Clears `where` first, so it can
 * replace a loading placeholder. Shows "No changes" when the list is empty.
 */
function renderGlyphs(glyphs, where) {
    where.empty();
    if (!glyphs || glyphs.length == 0) {
        where.append(`<p>No changes to glyphs</p>`);
        return;
    }
    let header = $(`
    <div class="glyph-header border-top pt-2 border-dark-subtle">
      <h3>Modified Glyphs</h3>
      <div class="glyph-sort-controls">
        <span class="glyph-sort-label">Sort by:</span>
        <div class="glyph-sort-toggle" role="group" aria-label="Sort modified glyphs">
          <button type="button" class="glyph-sort-option" data-sort-mode="change" aria-pressed="false">Amount of change</button>
          <button type="button" class="glyph-sort-option" data-sort-mode="unicode" aria-pressed="false">Unicode</button>
        </div>
      </div>
    </div>
  `);
    let place = $('<div class="glyphgrid"/>');
    where.append(header);
    where.append(place);
    function renderSortedGrid() {
        let comparator = glyphSortMode === "unicode" ? compareByUnicode : compareByChange;
        let sorted = [...glyphs].sort(comparator);
        place.empty();
        for (let glyph of sorted) {
            addAGlyph(glyph, place);
        }
        header.find(".glyph-sort-option").each(function () {
            const isActive = $(this).data("sort-mode") === glyphSortMode;
            $(this)
                .toggleClass("is-active", isActive)
                .attr("aria-pressed", String(isActive));
        });
        const tooltips = place.find('[data-bs-toggle="tooltip"]');
        if (typeof tooltips.tooltip === "function") {
            tooltips.tooltip();
        }
    }
    header
        .find(".glyph-sort-option")
        .off("click")
        .on("click", function () {
        const mode = $(this).data("sort-mode");
        if ((mode === "change" || mode === "unicode") && mode !== glyphSortMode) {
            glyphSortMode = mode;
            renderSortedGrid();
        }
    });
    renderSortedGrid();
}
/**
 * Render word diffs (grouped by script) into `where`. Clears `where` first.
 * Shows "No changes" when there is nothing to show.
 */
function renderWords(words, where, saturated = false) {
    where.empty();
    if (!words || Object.keys(words).length == 0) {
        where.append(`<p>No changes to words</p>`);
        return;
    }
    where.append(`<h3 class="border-top pt-2 border-dark-subtle">Modified Words</h3>`);
    if (saturated) {
        where.append(`<div class="alert alert-warning">Word differences were capped to save processing time; there may be more differences than are shown here.</div>`);
    }
    for (let [script, diffs] of Object.entries(words)) {
        where.append($(`<h6>${script}</h6>`));
        let place = $('<div class="wordgrid"/>');
        for (let diff of diffs) {
            addAWord(diff, place);
        }
        where.append(place);
    }
}
/**
 * Render the per-location diff (glyphs + words) of a `LocationResult` into
 * `where`, which is cleared first. Used by both the static report and the
 * auto-mode view of the dynamic site.
 */
function renderLocationDiff(loc, where) {
    where.empty();
    // renderGlyphs / renderWords both clear their target, so give each its own
    // sub-container instead of writing into the same element.
    let glyphsDiv = $('<div class="glyph-section"/>');
    let wordsDiv = $('<div class="word-section"/>');
    where.append(glyphsDiv);
    where.append(wordsDiv);
    renderGlyphs(loc.glyphs, glyphsDiv);
    renderWords(loc.words, wordsDiv);
}
/**
 * Render the human-readable difference signature summary into `where`.
 * Clears `where` first; renders nothing if no summary was provided.
 */
function diffSignatureSummary(summary, where) {
    where.empty();
    if (!summary)
        return;
    where.append(`<h3 class="border-top pt-2 border-dark-subtle">Difference Summary</h3>`);
    if (summary.overview) {
        where.append(`<p class="signature-overview">${summary.overview}</p>`);
    }
    if (summary.points && summary.points.length > 0) {
        let ul = $('<ul class="signature-points"/>');
        for (let point of summary.points) {
            ul.append(`<li>${point}</li>`);
        }
        where.append(ul);
    }
}
/**
 * Vertical tab list whose panel is rendered only while selected: switching
 * tabs empties the panel, so only one tab's DOM exists at a time.
 */
class TabView {
    nav;
    content;
    tabs = [];
    activeId = null;
    constructor(nav, content) {
        this.nav = nav;
        this.content = content;
    }
    get active() {
        return this.tabs.find((t) => t.id === this.activeId);
    }
    /** Replace the tab list. The active tab stays active (without being re-rendered) if it still exists. */
    setTabs(tabs) {
        this.tabs = tabs;
        this.nav.empty();
        for (let tab of tabs) {
            if (tab.separatorBefore) {
                this.nav.append('<li class="nav-item"><hr class="my-1"></li>');
            }
            let link = $('<a class="nav-link text-secondary" href="#"></a>');
            link.text(tab.label.replaceAll(",", ",\u200b"));
            link.on("click", (e) => {
                e.preventDefault();
                this.select(tab.id);
            });
            link.toggleClass("active", tab.id === this.activeId);
            link.attr("data-tab", tab.id);
            this.nav.append($('<li class="nav-item"></li>').append(link));
        }
        if (!this.active) {
            this.activeId = null;
            this.content.empty();
            if (tabs.length > 0)
                this.select(tabs[0].id);
        }
    }
    select(id) {
        let tab = this.tabs.find((t) => t.id === id);
        if (!tab)
            return;
        this.activeId = id;
        this.nav
            .find("a.nav-link")
            .each((_, el) => {
            $(el).toggleClass("active", $(el).attr("data-tab") === id);
        });
        this.content.empty();
        tab.render(this.content);
    }
    /** Re-render the active tab from scratch (e.g. because its data changed). */
    refresh() {
        if (this.activeId !== null)
            this.select(this.activeId);
    }
}
/** The editable sample-text box shown beneath each location's diff. */
function userDefinedSection() {
    return $(`<div id="userdefined">
    <h4>User defined sample text</h4>
    <div contenteditable="true" class="${activeFontClass()} cell-word">
      You can type your own text here to see it previewed in the fonts.
    </div>
    <div style="clear: both"></div>
  </div>`);
}
function hasLanguageChanges(languages) {
    return Object.values(languages ?? {}).some((d) => d.score_a !== d.score_b || d.level_a !== d.level_b);
}
function hasKernChanges(kerns) {
    return !!kerns && Object.keys(kerns).length > 0;
}
/** Font-level summary: difference summary, significant table changes, added/removed glyphs. */
function renderSummaryTab(where, data) {
    where.append('<div id="signaturesummary"></div>');
    where.append('<div id="diffsignificanttables"></div>');
    where.append('<div id="cmapdiff"></div>');
    diffSignatureSummary(data.summary, $("#signaturesummary"));
    if (data.tables)
        diffSignificantTables({ tables: data.tables });
    cmapDiff(data.cmap_diff);
}
function renderLanguagesTab(where, languages) {
    where.append('<div id="difflanguages"></div>');
    diffLanguages(languages);
}
function renderKernsTab(where, kerns) {
    where.append('<div id="diffkerns"></div>');
    diffKerns({ kerns });
}
/** Low-level table diff, preceded by the feature summary. */
function renderTablesTab(where, tables) {
    where.append('<div id="difffeatures"></div>');
    where.append('<div id="difftable"></div>');
    diffFeatures({ tables });
    diffTables({ tables });
}
/** Tabs for font-level information, in display order; absent data gets no tab. */
function fontTabs(data) {
    let tabs = [
        {
            id: "summary",
            label: "Summary",
            render: (w) => {
                renderSummaryTab(w, data);
                $('[data-toggle="tooltip"]').tooltip();
                $('[data-bs-toggle="tooltip"]').tooltip();
            },
        },
    ];
    if (hasLanguageChanges(data.languages)) {
        tabs.push({
            id: "languages",
            label: "Languages",
            render: (w) => renderLanguagesTab(w, data.languages),
        });
    }
    if (hasKernChanges(data.kerns)) {
        tabs.push({
            id: "kerns",
            label: "Kerns",
            render: (w) => renderKernsTab(w, data.kerns),
        });
    }
    if (data.tables && Object.keys(data.tables).length > 0) {
        tabs.push({
            id: "tables",
            label: "Tables",
            render: (w) => renderTablesTab(w, data.tables),
        });
    }
    return tabs;
}



/***/ },

/***/ "./ts/types.ts"
/*!*********************!*\
  !*** ./ts/types.ts ***!
  \*********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   isArrayDiff: () => (/* binding */ isArrayDiff),
/* harmony export */   isSimpleDiff: () => (/* binding */ isSimpleDiff),
/* harmony export */   isValue: () => (/* binding */ isValue)
/* harmony export */ });
function isValue(node) {
    return node?.constructor != Object;
}
function isSimpleDiff(node) {
    return Array.isArray(node) && node.length == 2;
}
function isArrayDiff(node) {
    return (node?.constructor == Object &&
        Object.keys(node).every((k) => !isNaN(parseInt(k, 10))));
}


/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter/value functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			if(Array.isArray(definition)) {
/******/ 				var i = 0;
/******/ 				while(i < definition.length) {
/******/ 					var key = definition[i++];
/******/ 					var binding = definition[i++];
/******/ 					if(!__webpack_require__.o(exports, key)) {
/******/ 						if(binding === 0) {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, value: definition[i++] });
/******/ 						} else {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, get: binding });
/******/ 						}
/******/ 					} else if(binding === 0) { i++; }
/******/ 				}
/******/ 			} else {
/******/ 				for(var key in definition) {
/******/ 					if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 						Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
let __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!****************************!*\
  !*** ./ts/d3web-static.ts ***!
  \****************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _shared__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./shared */ "./ts/shared.ts");

function locationTab(loc, index) {
    return {
        id: `loc:${index}`,
        label: loc.location,
        separatorBefore: index === 0,
        render: (where) => {
            (0,_shared__WEBPACK_IMPORTED_MODULE_0__.setVariationStyle)(loc.coords);
            where.append(`<h2 class="mt-2">${(0,_shared__WEBPACK_IMPORTED_MODULE_0__.locationLabel)(loc.coords)}</h2>`);
            let main = $('<div id="main"></div>');
            where.append(main);
            (0,_shared__WEBPACK_IMPORTED_MODULE_0__.renderLocationDiff)(loc, main);
            where.append((0,_shared__WEBPACK_IMPORTED_MODULE_0__.userDefinedSection)());
            $('[data-toggle="tooltip"]').tooltip();
        },
    };
}
$(function () {
    if (!report["locations"] && !report["cmap_diff"] && !report["tables"]) {
        $("#tabcontent").html("<h3>No differences found</h3>");
        return;
    }
    let tabs = (0,_shared__WEBPACK_IMPORTED_MODULE_0__.fontTabs)({
        summary: report.signature_summary,
        tables: report.tables,
        cmap_diff: report.cmap_diff,
        languages: report.languages,
    });
    for (let [index, loc] of (report.locations ?? []).entries()) {
        tabs.push(locationTab(loc, index));
    }
    new _shared__WEBPACK_IMPORTED_MODULE_0__.TabView($("#locationnav"), $("#tabcontent")).setTabs(tabs);
    document.styleSheets[0].cssRules[0].style.setProperty("src", "url({{ old_filename }})");
    document.styleSheets[0].cssRules[1].style.setProperty("src", "url({{ new_filename }})");
    (0,_shared__WEBPACK_IMPORTED_MODULE_0__.setupAnimation)();
});

})();

/******/ })()
;
//# sourceMappingURL=script.js.map