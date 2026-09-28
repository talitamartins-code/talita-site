/* @ds-bundle: {"format":4,"namespace":"PanoramaFortalezaDesignSystem_32d2c1","components":[{"name":"ChapterNumber","sourcePath":"components/editorial/ChapterNumber.jsx"},{"name":"CreditsBox","sourcePath":"components/editorial/CreditsBox.jsx"},{"name":"DataTable","sourcePath":"components/editorial/DataTable.jsx"},{"name":"HairlineDivider","sourcePath":"components/editorial/HairlineDivider.jsx"},{"name":"Kicker","sourcePath":"components/editorial/Kicker.jsx"},{"name":"PageFooter","sourcePath":"components/editorial/PageFooter.jsx"},{"name":"PhotoPlaceholder","sourcePath":"components/editorial/PhotoPlaceholder.jsx"},{"name":"PullQuote","sourcePath":"components/editorial/PullQuote.jsx"},{"name":"SectionLabel","sourcePath":"components/editorial/SectionLabel.jsx"},{"name":"Stamp","sourcePath":"components/editorial/Stamp.jsx"},{"name":"StatBlock","sourcePath":"components/editorial/StatBlock.jsx"}],"sourceHashes":{"components/editorial/ChapterNumber.jsx":"ccab5c56f9e9","components/editorial/CreditsBox.jsx":"aea873537f61","components/editorial/DataTable.jsx":"2ad509f1256c","components/editorial/HairlineDivider.jsx":"0596baa191ad","components/editorial/Kicker.jsx":"af316ea272f5","components/editorial/PageFooter.jsx":"d11fad3f3e46","components/editorial/PhotoPlaceholder.jsx":"1676d4e7c0ef","components/editorial/PullQuote.jsx":"732fd701e8e2","components/editorial/SectionLabel.jsx":"f10369bde24a","components/editorial/Stamp.jsx":"447b4762a69e","components/editorial/StatBlock.jsx":"8c07afb733db"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.PanoramaFortalezaDesignSystem_32d2c1 = window.PanoramaFortalezaDesignSystem_32d2c1 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/editorial/ChapterNumber.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * ChapterNumber — large monospace numeral in bronze, paired with a hairline
 * rule and a headline. Marks the start of each report section.
 */
function ChapterNumber({
  number,
  title,
  kicker = 'Seção',
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '26px',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: '96px',
      fontWeight: 600,
      color: 'var(--text-accent)',
      lineHeight: 1
    }
  }, number), /*#__PURE__*/React.createElement("div", {
    style: {
      borderLeft: '1px solid var(--border-hairline)',
      paddingLeft: '26px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-mono-sm)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: 'var(--text-secondary)'
    }
  }, kicker), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-display-sm)',
      color: 'var(--text-primary)',
      marginTop: '4px'
    }
  }, title)));
}
Object.assign(__ds_scope, { ChapterNumber });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/ChapterNumber.jsx", error: String((e && e.message) || e) }); }

// components/editorial/CreditsBox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * CreditsBox — small-caps label/value list used for author credits, contact
 * info, and coverage notes in narrow side columns.
 */
function CreditsBox({
  items,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      fontFamily: 'var(--font-mono)',
      ...style
    }
  }, rest), items.map((item, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      marginBottom: '16px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-mono-xs)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: 'var(--text-secondary)'
    }
  }, item.label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--text-mono-sm)',
      color: 'var(--text-primary)',
      marginTop: '3px'
    }
  }, item.value))));
}
Object.assign(__ds_scope, { CreditsBox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/CreditsBox.jsx", error: String((e && e.message) || e) }); }

// components/editorial/DataTable.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * DataTable — hairline-ruled comparison table for numeric/analytical data.
 * No zebra striping, no shadows — rows are separated by hairlines only.
 */
function DataTable({
  columns,
  rows,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("table", _extends({
    style: {
      width: '100%',
      borderCollapse: 'collapse',
      fontFamily: 'var(--font-mono)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, columns.map((col, i) => /*#__PURE__*/React.createElement("th", {
    key: i,
    style: {
      textAlign: i === 0 ? 'left' : 'right',
      fontSize: 'var(--text-mono-xs)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: 'var(--text-secondary)',
      borderBottom: '1.5px solid var(--border-frame)',
      padding: '8px 6px'
    }
  }, col)))), /*#__PURE__*/React.createElement("tbody", null, rows.map((row, r) => /*#__PURE__*/React.createElement("tr", {
    key: r
  }, row.map((cell, c) => /*#__PURE__*/React.createElement("td", {
    key: c,
    style: {
      textAlign: c === 0 ? 'left' : 'right',
      fontSize: 'var(--text-mono-md)',
      color: c === 0 ? 'var(--text-primary)' : 'var(--text-secondary)',
      borderBottom: '1px solid var(--border-hairline)',
      padding: '10px 6px'
    }
  }, cell))))));
}
Object.assign(__ds_scope, { DataTable });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/DataTable.jsx", error: String((e && e.message) || e) }); }

// components/editorial/HairlineDivider.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * HairlineDivider — thin rule for separating sections/columns. Never use
 * box-shadow or rounded corners in this system; this is the only border
 * treatment.
 */
function HairlineDivider({
  weight = 'hair',
  vertical = false,
  style,
  ...rest
}) {
  const width = weight === 'strong' ? 'var(--rule-medium)' : 'var(--rule-hair)';
  const color = weight === 'strong' ? 'var(--border-frame)' : 'var(--border-hairline)';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: vertical ? {
      width,
      background: color,
      alignSelf: 'stretch',
      ...style
    } : {
      height: width,
      background: color,
      width: '100%',
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { HairlineDivider });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/HairlineDivider.jsx", error: String((e && e.message) || e) }); }

// components/editorial/Kicker.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Kicker — small tracked-caps label in the bronze accent, used above headlines
 * and section titles. This is one of the only places the accent color appears.
 */
function Kicker({
  children,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-mono-sm)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: 'var(--text-accent)',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Kicker });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/Kicker.jsx", error: String((e && e.message) || e) }); }

// components/editorial/PageFooter.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * PageFooter — mono running footer pinned to the bottom of a page: report
 * name on the left, "PÁG. NN / TT" on the right, hairline rule above. Use
 * inside a flex-column page wrapper with margin-top: auto so it sticks to
 * the bottom regardless of content length above it.
 */
function PageFooter({
  report,
  page,
  totalPages,
  style,
  ...rest
}) {
  const pad = n => String(n).padStart(2, '0');
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      marginTop: 'auto',
      paddingTop: '20px',
      borderTop: '1px solid var(--border-hairline)',
      display: 'flex',
      justifyContent: 'space-between',
      fontFamily: 'var(--font-mono)',
      fontSize: '9.5px',
      letterSpacing: 'var(--tracking-wide)',
      textTransform: 'uppercase',
      color: 'var(--text-secondary)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", null, report), /*#__PURE__*/React.createElement("span", null, "P\xE1g. ", pad(page), " / ", pad(totalPages)));
}
Object.assign(__ds_scope, { PageFooter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/PageFooter.jsx", error: String((e && e.message) || e) }); }

// components/editorial/PhotoPlaceholder.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * PhotoPlaceholder — solid gray stand-in block for imagery not yet supplied.
 * Renders a centered, small monospace caption describing the intended shot.
 */
function PhotoPlaceholder({
  label,
  aspectRatio = '4/3',
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      width: '100%',
      aspectRatio,
      background: 'var(--surface-placeholder)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '12px',
      boxSizing: 'border-box',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-mono-sm)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      textAlign: 'center',
      color: 'var(--text-on-placeholder)',
      lineHeight: 1.5
    }
  }, label));
}
Object.assign(__ds_scope, { PhotoPlaceholder });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/PhotoPlaceholder.jsx", error: String((e && e.message) || e) }); }

// components/editorial/PullQuote.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * PullQuote — thin black frame around a bold serif quotation, with a small
 * mono attribution line. The report's signature "highlight" treatment.
 */
function PullQuote({
  quote,
  attribution,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      border: '1.5px solid var(--border-frame)',
      padding: '28px 30px',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      fontSize: 'var(--text-body-lg)',
      lineHeight: 1.4,
      color: 'var(--text-primary)'
    }
  }, "“", quote, "”"), attribution && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '16px',
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-mono-sm)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: 'var(--text-accent)'
    }
  }, "— ", attribution));
}
Object.assign(__ds_scope, { PullQuote });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/PullQuote.jsx", error: String((e && e.message) || e) }); }

// components/editorial/SectionLabel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SectionLabel — running header shown at the top of every page: italic serif
 * masthead on the left, small-caps sans section label on the right, hairline
 * rule beneath. (Page numbering lives in PageFooter, not here.)
 */
function SectionLabel({
  report,
  sectionLabel,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontStyle: 'italic',
      fontSize: '15px',
      color: 'var(--text-primary)'
    }
  }, report), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-sans-xs)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: 'var(--text-secondary)'
    }
  }, sectionLabel)), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--border-hairline)',
      marginTop: '10px'
    }
  }));
}
Object.assign(__ds_scope, { SectionLabel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/SectionLabel.jsx", error: String((e && e.message) || e) }); }

// components/editorial/Stamp.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Stamp — solid black masthead/seal lockup, magazine-cover convention.
 * Carries the report name in display serif plus a mono edition line in bronze.
 */
function Stamp({
  name,
  edition,
  size = 220,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: 'var(--surface-stamp)',
      color: 'var(--text-on-stamp)',
      width: size,
      height: size,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '16px',
      boxSizing: 'border-box',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: Math.round(size * 0.1),
      fontWeight: 600,
      marginBottom: '8px'
    }
  }, name), edition && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-mono-xs)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-label)',
      color: 'var(--color-accent-bronze)'
    }
  }, edition));
}
Object.assign(__ds_scope, { Stamp });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/Stamp.jsx", error: String((e && e.message) || e) }); }

// components/editorial/StatBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * StatBlock — one large "headline number" in display serif with a small
 * mono caption underneath. Used in rows of 3-4 across a section.
 */
function StatBlock({
  value,
  caption,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 'var(--text-display-md)',
      lineHeight: 'var(--leading-display)',
      color: 'var(--text-primary)'
    }
  }, value), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '10px',
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--text-mono-sm)',
      letterSpacing: 'var(--tracking-label)',
      textTransform: 'uppercase',
      color: 'var(--text-secondary)',
      borderTop: '1px solid var(--border-hairline)',
      paddingTop: '10px'
    }
  }, caption));
}
Object.assign(__ds_scope, { StatBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/StatBlock.jsx", error: String((e && e.message) || e) }); }

__ds_ns.ChapterNumber = __ds_scope.ChapterNumber;

__ds_ns.CreditsBox = __ds_scope.CreditsBox;

__ds_ns.DataTable = __ds_scope.DataTable;

__ds_ns.HairlineDivider = __ds_scope.HairlineDivider;

__ds_ns.Kicker = __ds_scope.Kicker;

__ds_ns.PageFooter = __ds_scope.PageFooter;

__ds_ns.PhotoPlaceholder = __ds_scope.PhotoPlaceholder;

__ds_ns.PullQuote = __ds_scope.PullQuote;

__ds_ns.SectionLabel = __ds_scope.SectionLabel;

__ds_ns.Stamp = __ds_scope.Stamp;

__ds_ns.StatBlock = __ds_scope.StatBlock;

})();
