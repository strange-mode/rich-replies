import {
  require_double_struck,
  require_fraktur,
  require_fraktur_bold,
  require_sans_serif,
  require_sans_serif_bold,
  require_sans_serif_bold_italic,
  require_sans_serif_italic,
  require_script,
  require_script_bold,
  require_tex_calligraphic,
  require_tex_calligraphic_bold,
  require_tex_oldstyle,
  require_tex_oldstyle_bold,
  require_tex_size3,
  require_tex_size4
} from "./mathjax-chunk-6PXFWRJE.js";
import {
  require_largeop,
  require_monospace,
  require_smallop,
  require_tex_mathit
} from "./mathjax-chunk-N3GFIOA6.js";
import {
  require_OutputJax,
  require_TeXAtom as require_TeXAtom2,
  require_maction as require_maction2,
  require_math as require_math2,
  require_menclose as require_menclose2,
  require_merror,
  require_mfenced as require_mfenced2,
  require_mfrac as require_mfrac2,
  require_mglyph as require_mglyph2,
  require_mi as require_mi2,
  require_mmultiscripts as require_mmultiscripts2,
  require_mn as require_mn2,
  require_mpadded as require_mpadded2,
  require_mphantom,
  require_mroot as require_mroot2,
  require_mrow as require_mrow2,
  require_ms as require_ms2,
  require_mspace as require_mspace2,
  require_msqrt as require_msqrt2,
  require_msubsup as require_msubsup2,
  require_mtable as require_mtable2,
  require_mtd as require_mtd2,
  require_mtext as require_mtext2,
  require_mtr as require_mtr2,
  require_munderover as require_munderover2,
  require_semantics as require_semantics2
} from "./mathjax-chunk-PQW773Y6.js";
import {
  require_BBox,
  require_Notation,
  require_TeXAtom,
  require_TextNode,
  require_maction,
  require_math,
  require_menclose,
  require_mfenced,
  require_mfrac,
  require_mglyph,
  require_mi,
  require_mmultiscripts,
  require_mn,
  require_mo as require_mo2,
  require_mpadded,
  require_mroot,
  require_mrow,
  require_ms,
  require_mspace,
  require_msqrt,
  require_msubsup,
  require_mtable,
  require_mtd,
  require_mtext,
  require_mtr,
  require_munderover,
  require_scriptbase,
  require_semantics
} from "./mathjax-chunk-5CI4R4M4.js";
import {
  require_Factory,
  require_MathItem
} from "./mathjax-chunk-ST6R4RC5.js";
import {
  require_mo
} from "./mathjax-chunk-HOE6XVR3.js";
import {
  require_lengths
} from "./mathjax-chunk-TV7P33RK.js";
import {
  require_MmlNode,
  require_string
} from "./mathjax-chunk-C2GA2TUF.js";
import {
  require_bold,
  require_bold_italic
} from "./mathjax-chunk-YIU4KQSM.js";
import {
  require_italic,
  require_tex_variant
} from "./mathjax-chunk-DD5KB55M.js";
import {
  require_FontData as require_FontData2
} from "./mathjax-chunk-N5D5SALR.js";
import {
  require_FontData
} from "./mathjax-chunk-IZFDLNQF.js";
import {
  require_Options
} from "./mathjax-chunk-EG5WJGW4.js";
import {
  require_normal
} from "./mathjax-chunk-IUZGAJNP.js";
import {
  require_normal_0
} from "./mathjax-chunk-6JRDCPID.js";
import {
  require_normal_1
} from "./mathjax-chunk-SYRN35JR.js";
import {
  require_normal_2
} from "./mathjax-chunk-4WQBILGT.js";
import {
  require_normal_3
} from "./mathjax-chunk-7KPSXYZE.js";
import {
  __commonJS
} from "./mathjax-chunk-SGZTTA2A.js";

// node_modules/mathjax-full/js/util/Styles.js
var require_Styles = __commonJS({
  "node_modules/mathjax-full/js/util/Styles.js"(exports) {
    "use strict";
    var __values = exports && exports.__values || function(o) {
      var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
      if (m) return m.call(o);
      if (o && typeof o.length === "number") return {
        next: function() {
          if (o && i >= o.length) o = void 0;
          return { value: o && o[i++], done: !o };
        }
      };
      throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
    };
    var __read = exports && exports.__read || function(o, n) {
      var m = typeof Symbol === "function" && o[Symbol.iterator];
      if (!m) return o;
      var i = m.call(o), r, ar = [], e;
      try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
      } catch (error) {
        e = { error };
      } finally {
        try {
          if (r && !r.done && (m = i["return"])) m.call(i);
        } finally {
          if (e) throw e.error;
        }
      }
      return ar;
    };
    var __spreadArray = exports && exports.__spreadArray || function(to, from, pack) {
      if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
          if (!ar) ar = Array.prototype.slice.call(from, 0, i);
          ar[i] = from[i];
        }
      }
      return to.concat(ar || Array.prototype.slice.call(from));
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Styles = void 0;
    var TRBL = ["top", "right", "bottom", "left"];
    var WSC = ["width", "style", "color"];
    function splitSpaces(text) {
      var parts = text.split(/((?:'[^']*'|"[^"]*"|,[\s\n]|[^\s\n])*)/g);
      var split = [];
      while (parts.length > 1) {
        parts.shift();
        split.push(parts.shift());
      }
      return split;
    }
    function splitTRBL(name) {
      var e_1, _a;
      var parts = splitSpaces(this.styles[name]);
      if (parts.length === 0) {
        parts.push("");
      }
      if (parts.length === 1) {
        parts.push(parts[0]);
      }
      if (parts.length === 2) {
        parts.push(parts[0]);
      }
      if (parts.length === 3) {
        parts.push(parts[1]);
      }
      try {
        for (var _b = __values(Styles.connect[name].children), _c = _b.next(); !_c.done; _c = _b.next()) {
          var child = _c.value;
          this.setStyle(this.childName(name, child), parts.shift());
        }
      } catch (e_1_1) {
        e_1 = { error: e_1_1 };
      } finally {
        try {
          if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
        } finally {
          if (e_1) throw e_1.error;
        }
      }
    }
    function combineTRBL(name) {
      var e_2, _a;
      var children = Styles.connect[name].children;
      var parts = [];
      try {
        for (var children_1 = __values(children), children_1_1 = children_1.next(); !children_1_1.done; children_1_1 = children_1.next()) {
          var child = children_1_1.value;
          var part = this.styles[name + "-" + child];
          if (!part) {
            delete this.styles[name];
            return;
          }
          parts.push(part);
        }
      } catch (e_2_1) {
        e_2 = { error: e_2_1 };
      } finally {
        try {
          if (children_1_1 && !children_1_1.done && (_a = children_1.return)) _a.call(children_1);
        } finally {
          if (e_2) throw e_2.error;
        }
      }
      if (parts[3] === parts[1]) {
        parts.pop();
        if (parts[2] === parts[0]) {
          parts.pop();
          if (parts[1] === parts[0]) {
            parts.pop();
          }
        }
      }
      this.styles[name] = parts.join(" ");
    }
    function splitSame(name) {
      var e_3, _a;
      try {
        for (var _b = __values(Styles.connect[name].children), _c = _b.next(); !_c.done; _c = _b.next()) {
          var child = _c.value;
          this.setStyle(this.childName(name, child), this.styles[name]);
        }
      } catch (e_3_1) {
        e_3 = { error: e_3_1 };
      } finally {
        try {
          if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
        } finally {
          if (e_3) throw e_3.error;
        }
      }
    }
    function combineSame(name) {
      var e_4, _a;
      var children = __spreadArray([], __read(Styles.connect[name].children), false);
      var value = this.styles[this.childName(name, children.shift())];
      try {
        for (var children_2 = __values(children), children_2_1 = children_2.next(); !children_2_1.done; children_2_1 = children_2.next()) {
          var child = children_2_1.value;
          if (this.styles[this.childName(name, child)] !== value) {
            delete this.styles[name];
            return;
          }
        }
      } catch (e_4_1) {
        e_4 = { error: e_4_1 };
      } finally {
        try {
          if (children_2_1 && !children_2_1.done && (_a = children_2.return)) _a.call(children_2);
        } finally {
          if (e_4) throw e_4.error;
        }
      }
      this.styles[name] = value;
    }
    var BORDER = {
      width: /^(?:[\d.]+(?:[a-z]+)|thin|medium|thick|inherit|initial|unset)$/,
      style: /^(?:none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset|inherit|initial|unset)$/
    };
    function splitWSC(name) {
      var e_5, _a, e_6, _b;
      var parts = { width: "", style: "", color: "" };
      try {
        for (var _c = __values(splitSpaces(this.styles[name])), _d = _c.next(); !_d.done; _d = _c.next()) {
          var part = _d.value;
          if (part.match(BORDER.width) && parts.width === "") {
            parts.width = part;
          } else if (part.match(BORDER.style) && parts.style === "") {
            parts.style = part;
          } else {
            parts.color = part;
          }
        }
      } catch (e_5_1) {
        e_5 = { error: e_5_1 };
      } finally {
        try {
          if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
        } finally {
          if (e_5) throw e_5.error;
        }
      }
      try {
        for (var _e = __values(Styles.connect[name].children), _f = _e.next(); !_f.done; _f = _e.next()) {
          var child = _f.value;
          this.setStyle(this.childName(name, child), parts[child]);
        }
      } catch (e_6_1) {
        e_6 = { error: e_6_1 };
      } finally {
        try {
          if (_f && !_f.done && (_b = _e.return)) _b.call(_e);
        } finally {
          if (e_6) throw e_6.error;
        }
      }
    }
    function combineWSC(name) {
      var e_7, _a;
      var parts = [];
      try {
        for (var _b = __values(Styles.connect[name].children), _c = _b.next(); !_c.done; _c = _b.next()) {
          var child = _c.value;
          var value = this.styles[this.childName(name, child)];
          if (value) {
            parts.push(value);
          }
        }
      } catch (e_7_1) {
        e_7 = { error: e_7_1 };
      } finally {
        try {
          if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
        } finally {
          if (e_7) throw e_7.error;
        }
      }
      if (parts.length) {
        this.styles[name] = parts.join(" ");
      } else {
        delete this.styles[name];
      }
    }
    var FONT = {
      style: /^(?:normal|italic|oblique|inherit|initial|unset)$/,
      variant: new RegExp("^(?:" + [
        "normal|none",
        "inherit|initial|unset",
        "common-ligatures|no-common-ligatures",
        "discretionary-ligatures|no-discretionary-ligatures",
        "historical-ligatures|no-historical-ligatures",
        "contextual|no-contextual",
        "(?:stylistic|character-variant|swash|ornaments|annotation)\\([^)]*\\)",
        "small-caps|all-small-caps|petite-caps|all-petite-caps|unicase|titling-caps",
        "lining-nums|oldstyle-nums|proportional-nums|tabular-nums",
        "diagonal-fractions|stacked-fractions",
        "ordinal|slashed-zero",
        "jis78|jis83|jis90|jis04|simplified|traditional",
        "full-width|proportional-width",
        "ruby"
      ].join("|") + ")$"),
      weight: /^(?:normal|bold|bolder|lighter|[1-9]00|inherit|initial|unset)$/,
      stretch: new RegExp("^(?:" + [
        "normal",
        "(?:(?:ultra|extra|semi)-)?condensed",
        "(?:(?:semi|extra|ulta)-)?expanded",
        "inherit|initial|unset"
      ].join("|") + ")$"),
      size: new RegExp("^(?:" + [
        "xx-small|x-small|small|medium|large|x-large|xx-large|larger|smaller",
        "[d.]+%|[d.]+[a-z]+",
        "inherit|initial|unset"
      ].join("|") + ")(?:/(?:normal|[d.+](?:%|[a-z]+)?))?$")
    };
    function splitFont(name) {
      var e_8, _a, e_9, _b;
      var parts = splitSpaces(this.styles[name]);
      var value = {
        style: "",
        variant: [],
        weight: "",
        stretch: "",
        size: "",
        family: "",
        "line-height": ""
      };
      try {
        for (var parts_1 = __values(parts), parts_1_1 = parts_1.next(); !parts_1_1.done; parts_1_1 = parts_1.next()) {
          var part = parts_1_1.value;
          value.family = part;
          try {
            for (var _c = (e_9 = void 0, __values(Object.keys(FONT))), _d = _c.next(); !_d.done; _d = _c.next()) {
              var name_1 = _d.value;
              if ((Array.isArray(value[name_1]) || value[name_1] === "") && part.match(FONT[name_1])) {
                if (name_1 === "size") {
                  var _e = __read(part.split(/\//), 2), size = _e[0], height = _e[1];
                  value[name_1] = size;
                  if (height) {
                    value["line-height"] = height;
                  }
                } else if (value.size === "") {
                  if (Array.isArray(value[name_1])) {
                    value[name_1].push(part);
                  } else {
                    value[name_1] = part;
                  }
                }
              }
            }
          } catch (e_9_1) {
            e_9 = { error: e_9_1 };
          } finally {
            try {
              if (_d && !_d.done && (_b = _c.return)) _b.call(_c);
            } finally {
              if (e_9) throw e_9.error;
            }
          }
        }
      } catch (e_8_1) {
        e_8 = { error: e_8_1 };
      } finally {
        try {
          if (parts_1_1 && !parts_1_1.done && (_a = parts_1.return)) _a.call(parts_1);
        } finally {
          if (e_8) throw e_8.error;
        }
      }
      saveFontParts(name, value);
      delete this.styles[name];
    }
    function saveFontParts(name, value) {
      var e_10, _a;
      try {
        for (var _b = __values(Styles.connect[name].children), _c = _b.next(); !_c.done; _c = _b.next()) {
          var child = _c.value;
          var cname = this.childName(name, child);
          if (Array.isArray(value[child])) {
            var values = value[child];
            if (values.length) {
              this.styles[cname] = values.join(" ");
            }
          } else if (value[child] !== "") {
            this.styles[cname] = value[child];
          }
        }
      } catch (e_10_1) {
        e_10 = { error: e_10_1 };
      } finally {
        try {
          if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
        } finally {
          if (e_10) throw e_10.error;
        }
      }
    }
    function combineFont(_name) {
    }
    var Styles = (function() {
      function Styles2(cssText) {
        if (cssText === void 0) {
          cssText = "";
        }
        this.parse(cssText);
      }
      Object.defineProperty(Styles2.prototype, "cssText", {
        get: function() {
          var e_11, _a;
          var styles = [];
          try {
            for (var _b = __values(Object.keys(this.styles)), _c = _b.next(); !_c.done; _c = _b.next()) {
              var name_2 = _c.value;
              var parent_1 = this.parentName(name_2);
              if (!this.styles[parent_1]) {
                styles.push(name_2 + ": " + this.styles[name_2] + ";");
              }
            }
          } catch (e_11_1) {
            e_11 = { error: e_11_1 };
          } finally {
            try {
              if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            } finally {
              if (e_11) throw e_11.error;
            }
          }
          return styles.join(" ");
        },
        enumerable: false,
        configurable: true
      });
      Styles2.prototype.set = function(name, value) {
        name = this.normalizeName(name);
        this.setStyle(name, value);
        if (Styles2.connect[name] && !Styles2.connect[name].combine) {
          this.combineChildren(name);
          delete this.styles[name];
        }
        while (name.match(/-/)) {
          name = this.parentName(name);
          if (!Styles2.connect[name])
            break;
          Styles2.connect[name].combine.call(this, name);
        }
      };
      Styles2.prototype.get = function(name) {
        name = this.normalizeName(name);
        return this.styles.hasOwnProperty(name) ? this.styles[name] : "";
      };
      Styles2.prototype.setStyle = function(name, value) {
        this.styles[name] = value;
        if (Styles2.connect[name] && Styles2.connect[name].children) {
          Styles2.connect[name].split.call(this, name);
        }
        if (value === "") {
          delete this.styles[name];
        }
      };
      Styles2.prototype.combineChildren = function(name) {
        var e_12, _a;
        var parent = this.parentName(name);
        try {
          for (var _b = __values(Styles2.connect[name].children), _c = _b.next(); !_c.done; _c = _b.next()) {
            var child = _c.value;
            var cname = this.childName(parent, child);
            Styles2.connect[cname].combine.call(this, cname);
          }
        } catch (e_12_1) {
          e_12 = { error: e_12_1 };
        } finally {
          try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
          } finally {
            if (e_12) throw e_12.error;
          }
        }
      };
      Styles2.prototype.parentName = function(name) {
        var parent = name.replace(/-[^-]*$/, "");
        return name === parent ? "" : parent;
      };
      Styles2.prototype.childName = function(name, child) {
        if (child.match(/-/)) {
          return child;
        }
        if (Styles2.connect[name] && !Styles2.connect[name].combine) {
          child += name.replace(/.*-/, "-");
          name = this.parentName(name);
        }
        return name + "-" + child;
      };
      Styles2.prototype.normalizeName = function(name) {
        return name.replace(/[A-Z]/g, function(c) {
          return "-" + c.toLowerCase();
        });
      };
      Styles2.prototype.parse = function(cssText) {
        if (cssText === void 0) {
          cssText = "";
        }
        var PATTERN = this.constructor.pattern;
        this.styles = {};
        var parts = cssText.replace(PATTERN.comment, "").split(PATTERN.style);
        while (parts.length > 1) {
          var _a = __read(parts.splice(0, 3), 3), space = _a[0], name_3 = _a[1], value = _a[2];
          if (space.match(/[^\s\n]/))
            return;
          this.set(name_3, value);
        }
      };
      Styles2.pattern = {
        style: /([-a-z]+)[\s\n]*:[\s\n]*((?:'[^']*'|"[^"]*"|\n|.)*?)[\s\n]*(?:;|$)/g,
        comment: /\/\*[^]*?\*\//g
      };
      Styles2.connect = {
        padding: {
          children: TRBL,
          split: splitTRBL,
          combine: combineTRBL
        },
        border: {
          children: TRBL,
          split: splitSame,
          combine: combineSame
        },
        "border-top": {
          children: WSC,
          split: splitWSC,
          combine: combineWSC
        },
        "border-right": {
          children: WSC,
          split: splitWSC,
          combine: combineWSC
        },
        "border-bottom": {
          children: WSC,
          split: splitWSC,
          combine: combineWSC
        },
        "border-left": {
          children: WSC,
          split: splitWSC,
          combine: combineWSC
        },
        "border-width": {
          children: TRBL,
          split: splitTRBL,
          combine: null
        },
        "border-style": {
          children: TRBL,
          split: splitTRBL,
          combine: null
        },
        "border-color": {
          children: TRBL,
          split: splitTRBL,
          combine: null
        },
        font: {
          children: ["style", "variant", "weight", "stretch", "line-height", "size", "family"],
          split: splitFont,
          combine: combineFont
        }
      };
      return Styles2;
    })();
    exports.Styles = Styles;
  }
});

// node_modules/mathjax-full/js/util/StyleList.js
var require_StyleList = __commonJS({
  "node_modules/mathjax-full/js/util/StyleList.js"(exports) {
    "use strict";
    var __values = exports && exports.__values || function(o) {
      var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
      if (m) return m.call(o);
      if (o && typeof o.length === "number") return {
        next: function() {
          if (o && i >= o.length) o = void 0;
          return { value: o && o[i++], done: !o };
        }
      };
      throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CssStyles = void 0;
    var CssStyles = (function() {
      function CssStyles2(styles) {
        if (styles === void 0) {
          styles = null;
        }
        this.styles = {};
        this.addStyles(styles);
      }
      Object.defineProperty(CssStyles2.prototype, "cssText", {
        get: function() {
          return this.getStyleString();
        },
        enumerable: false,
        configurable: true
      });
      CssStyles2.prototype.addStyles = function(styles) {
        var e_1, _a;
        if (!styles)
          return;
        try {
          for (var _b = __values(Object.keys(styles)), _c = _b.next(); !_c.done; _c = _b.next()) {
            var style = _c.value;
            if (!this.styles[style]) {
              this.styles[style] = {};
            }
            Object.assign(this.styles[style], styles[style]);
          }
        } catch (e_1_1) {
          e_1 = { error: e_1_1 };
        } finally {
          try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
          } finally {
            if (e_1) throw e_1.error;
          }
        }
      };
      CssStyles2.prototype.removeStyles = function() {
        var e_2, _a;
        var selectors = [];
        for (var _i = 0; _i < arguments.length; _i++) {
          selectors[_i] = arguments[_i];
        }
        try {
          for (var selectors_1 = __values(selectors), selectors_1_1 = selectors_1.next(); !selectors_1_1.done; selectors_1_1 = selectors_1.next()) {
            var selector = selectors_1_1.value;
            delete this.styles[selector];
          }
        } catch (e_2_1) {
          e_2 = { error: e_2_1 };
        } finally {
          try {
            if (selectors_1_1 && !selectors_1_1.done && (_a = selectors_1.return)) _a.call(selectors_1);
          } finally {
            if (e_2) throw e_2.error;
          }
        }
      };
      CssStyles2.prototype.clear = function() {
        this.styles = {};
      };
      CssStyles2.prototype.getStyleString = function() {
        return this.getStyleRules().join("\n\n");
      };
      CssStyles2.prototype.getStyleRules = function() {
        var e_3, _a;
        var selectors = Object.keys(this.styles);
        var defs = new Array(selectors.length);
        var i = 0;
        try {
          for (var selectors_2 = __values(selectors), selectors_2_1 = selectors_2.next(); !selectors_2_1.done; selectors_2_1 = selectors_2.next()) {
            var selector = selectors_2_1.value;
            defs[i++] = selector + " {\n" + this.getStyleDefString(this.styles[selector]) + "\n}";
          }
        } catch (e_3_1) {
          e_3 = { error: e_3_1 };
        } finally {
          try {
            if (selectors_2_1 && !selectors_2_1.done && (_a = selectors_2.return)) _a.call(selectors_2);
          } finally {
            if (e_3) throw e_3.error;
          }
        }
        return defs;
      };
      CssStyles2.prototype.getStyleDefString = function(styles) {
        var e_4, _a;
        var properties = Object.keys(styles);
        var values = new Array(properties.length);
        var i = 0;
        try {
          for (var properties_1 = __values(properties), properties_1_1 = properties_1.next(); !properties_1_1.done; properties_1_1 = properties_1.next()) {
            var property = properties_1_1.value;
            values[i++] = "  " + property + ": " + styles[property] + ";";
          }
        } catch (e_4_1) {
          e_4 = { error: e_4_1 };
        } finally {
          try {
            if (properties_1_1 && !properties_1_1.done && (_a = properties_1.return)) _a.call(properties_1);
          } finally {
            if (e_4) throw e_4.error;
          }
        }
        return values.join("\n");
      };
      return CssStyles2;
    })();
    exports.CssStyles = CssStyles;
  }
});

// node_modules/mathjax-full/js/output/common/OutputJax.js
var require_OutputJax2 = __commonJS({
  "node_modules/mathjax-full/js/output/common/OutputJax.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    var __assign = exports && exports.__assign || function() {
      __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
          s = arguments[i];
          for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
            t[p] = s[p];
        }
        return t;
      };
      return __assign.apply(this, arguments);
    };
    var __read = exports && exports.__read || function(o, n) {
      var m = typeof Symbol === "function" && o[Symbol.iterator];
      if (!m) return o;
      var i = m.call(o), r, ar = [], e;
      try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
      } catch (error) {
        e = { error };
      } finally {
        try {
          if (r && !r.done && (m = i["return"])) m.call(i);
        } finally {
          if (e) throw e.error;
        }
      }
      return ar;
    };
    var __values = exports && exports.__values || function(o) {
      var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
      if (m) return m.call(o);
      if (o && typeof o.length === "number") return {
        next: function() {
          if (o && i >= o.length) o = void 0;
          return { value: o && o[i++], done: !o };
        }
      };
      throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CommonOutputJax = void 0;
    var OutputJax_js_1 = require_OutputJax();
    var MathItem_js_1 = require_MathItem();
    var Options_js_1 = require_Options();
    var lengths_js_1 = require_lengths();
    var Styles_js_1 = require_Styles();
    var StyleList_js_1 = require_StyleList();
    var CommonOutputJax = (function(_super) {
      __extends(CommonOutputJax2, _super);
      function CommonOutputJax2(options, defaultFactory, defaultFont) {
        if (options === void 0) {
          options = null;
        }
        if (defaultFactory === void 0) {
          defaultFactory = null;
        }
        if (defaultFont === void 0) {
          defaultFont = null;
        }
        var _this = this;
        var _a = __read((0, Options_js_1.separateOptions)(options, defaultFont.OPTIONS), 2), jaxOptions = _a[0], fontOptions = _a[1];
        _this = _super.call(this, jaxOptions) || this;
        _this.factory = _this.options.wrapperFactory || new defaultFactory();
        _this.factory.jax = _this;
        _this.cssStyles = _this.options.cssStyles || new StyleList_js_1.CssStyles();
        _this.font = _this.options.font || new defaultFont(fontOptions);
        _this.unknownCache = /* @__PURE__ */ new Map();
        return _this;
      }
      CommonOutputJax2.prototype.typeset = function(math, html) {
        this.setDocument(html);
        var node = this.createNode();
        this.toDOM(math, node, html);
        return node;
      };
      CommonOutputJax2.prototype.createNode = function() {
        var jax = this.constructor.NAME;
        return this.html("mjx-container", { "class": "MathJax", jax });
      };
      CommonOutputJax2.prototype.setScale = function(node) {
        var scale = this.math.metrics.scale * this.options.scale;
        if (scale !== 1) {
          this.adaptor.setStyle(node, "fontSize", (0, lengths_js_1.percent)(scale));
        }
      };
      CommonOutputJax2.prototype.toDOM = function(math, node, html) {
        if (html === void 0) {
          html = null;
        }
        this.setDocument(html);
        this.math = math;
        this.pxPerEm = math.metrics.ex / this.font.params.x_height;
        math.root.setTeXclass(null);
        this.setScale(node);
        this.nodeMap = /* @__PURE__ */ new Map();
        this.container = node;
        this.processMath(math.root, node);
        this.nodeMap = null;
        this.executeFilters(this.postFilters, math, html, node);
      };
      CommonOutputJax2.prototype.getBBox = function(math, html) {
        this.setDocument(html);
        this.math = math;
        math.root.setTeXclass(null);
        this.nodeMap = /* @__PURE__ */ new Map();
        var bbox = this.factory.wrap(math.root).getOuterBBox();
        this.nodeMap = null;
        return bbox;
      };
      CommonOutputJax2.prototype.getMetrics = function(html) {
        var e_1, _a;
        this.setDocument(html);
        var adaptor = this.adaptor;
        var maps = this.getMetricMaps(html);
        try {
          for (var _b = __values(html.math), _c = _b.next(); !_c.done; _c = _b.next()) {
            var math = _c.value;
            var parent_1 = adaptor.parent(math.start.node);
            if (math.state() < MathItem_js_1.STATE.METRICS && parent_1) {
              var map = maps[math.display ? 1 : 0];
              var _d = map.get(parent_1), em = _d.em, ex = _d.ex, containerWidth = _d.containerWidth, lineWidth = _d.lineWidth, scale = _d.scale, family = _d.family;
              math.setMetrics(em, ex, containerWidth, lineWidth, scale);
              if (this.options.mtextInheritFont) {
                math.outputData.mtextFamily = family;
              }
              if (this.options.merrorInheritFont) {
                math.outputData.merrorFamily = family;
              }
              math.state(MathItem_js_1.STATE.METRICS);
            }
          }
        } catch (e_1_1) {
          e_1 = { error: e_1_1 };
        } finally {
          try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
          } finally {
            if (e_1) throw e_1.error;
          }
        }
      };
      CommonOutputJax2.prototype.getMetricsFor = function(node, display) {
        var getFamily = this.options.mtextInheritFont || this.options.merrorInheritFont;
        var test = this.getTestElement(node, display);
        var metrics = this.measureMetrics(test, getFamily);
        this.adaptor.remove(test);
        return metrics;
      };
      CommonOutputJax2.prototype.getMetricMaps = function(html) {
        var e_2, _a, e_3, _b, e_4, _c, e_5, _d, e_6, _e;
        var adaptor = this.adaptor;
        var domMaps = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
        try {
          for (var _f = __values(html.math), _g = _f.next(); !_g.done; _g = _f.next()) {
            var math = _g.value;
            var node = adaptor.parent(math.start.node);
            if (node && math.state() < MathItem_js_1.STATE.METRICS) {
              var map = domMaps[math.display ? 1 : 0];
              if (!map.has(node)) {
                map.set(node, this.getTestElement(node, math.display));
              }
            }
          }
        } catch (e_2_1) {
          e_2 = { error: e_2_1 };
        } finally {
          try {
            if (_g && !_g.done && (_a = _f.return)) _a.call(_f);
          } finally {
            if (e_2) throw e_2.error;
          }
        }
        var getFamily = this.options.mtextInheritFont || this.options.merrorInheritFont;
        var maps = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
        try {
          for (var _h = __values(maps.keys()), _j = _h.next(); !_j.done; _j = _h.next()) {
            var i = _j.value;
            try {
              for (var _k = (e_4 = void 0, __values(domMaps[i].keys())), _l = _k.next(); !_l.done; _l = _k.next()) {
                var node = _l.value;
                maps[i].set(node, this.measureMetrics(domMaps[i].get(node), getFamily));
              }
            } catch (e_4_1) {
              e_4 = { error: e_4_1 };
            } finally {
              try {
                if (_l && !_l.done && (_c = _k.return)) _c.call(_k);
              } finally {
                if (e_4) throw e_4.error;
              }
            }
          }
        } catch (e_3_1) {
          e_3 = { error: e_3_1 };
        } finally {
          try {
            if (_j && !_j.done && (_b = _h.return)) _b.call(_h);
          } finally {
            if (e_3) throw e_3.error;
          }
        }
        try {
          for (var _m = __values(maps.keys()), _o = _m.next(); !_o.done; _o = _m.next()) {
            var i = _o.value;
            try {
              for (var _p = (e_6 = void 0, __values(domMaps[i].values())), _q = _p.next(); !_q.done; _q = _p.next()) {
                var node = _q.value;
                adaptor.remove(node);
              }
            } catch (e_6_1) {
              e_6 = { error: e_6_1 };
            } finally {
              try {
                if (_q && !_q.done && (_e = _p.return)) _e.call(_p);
              } finally {
                if (e_6) throw e_6.error;
              }
            }
          }
        } catch (e_5_1) {
          e_5 = { error: e_5_1 };
        } finally {
          try {
            if (_o && !_o.done && (_d = _m.return)) _d.call(_m);
          } finally {
            if (e_5) throw e_5.error;
          }
        }
        return maps;
      };
      CommonOutputJax2.prototype.getTestElement = function(node, display) {
        var adaptor = this.adaptor;
        if (!this.testInline) {
          this.testInline = this.html("mjx-test", { style: {
            display: "inline-block",
            width: "100%",
            "font-style": "normal",
            "font-weight": "normal",
            "font-size": "100%",
            "font-size-adjust": "none",
            "text-indent": 0,
            "text-transform": "none",
            "letter-spacing": "normal",
            "word-spacing": "normal",
            overflow: "hidden",
            height: "1px",
            "margin-right": "-1px"
          } }, [
            this.html("mjx-left-box", { style: {
              display: "inline-block",
              width: 0,
              "float": "left"
            } }),
            this.html("mjx-ex-box", { style: {
              position: "absolute",
              overflow: "hidden",
              width: "1px",
              height: "60ex"
            } }),
            this.html("mjx-right-box", { style: {
              display: "inline-block",
              width: 0,
              "float": "right"
            } })
          ]);
          this.testDisplay = adaptor.clone(this.testInline);
          adaptor.setStyle(this.testDisplay, "display", "table");
          adaptor.setStyle(this.testDisplay, "margin-right", "");
          adaptor.setStyle(adaptor.firstChild(this.testDisplay), "display", "none");
          var right = adaptor.lastChild(this.testDisplay);
          adaptor.setStyle(right, "display", "table-cell");
          adaptor.setStyle(right, "width", "10000em");
          adaptor.setStyle(right, "float", "");
        }
        return adaptor.append(node, adaptor.clone(display ? this.testDisplay : this.testInline));
      };
      CommonOutputJax2.prototype.measureMetrics = function(node, getFamily) {
        var adaptor = this.adaptor;
        var family = getFamily ? adaptor.fontFamily(node) : "";
        var em = adaptor.fontSize(node);
        var _a = __read(adaptor.nodeSize(adaptor.childNode(node, 1)), 2), w = _a[0], h = _a[1];
        var ex = w ? h / 60 : em * this.options.exFactor;
        var containerWidth = !w ? 1e6 : adaptor.getStyle(node, "display") === "table" ? adaptor.nodeSize(adaptor.lastChild(node))[0] - 1 : adaptor.nodeBBox(adaptor.lastChild(node)).left - adaptor.nodeBBox(adaptor.firstChild(node)).left - 2;
        var scale = Math.max(this.options.minScale, this.options.matchFontHeight ? ex / this.font.params.x_height / em : 1);
        var lineWidth = 1e6;
        return { em, ex, containerWidth, lineWidth, scale, family };
      };
      CommonOutputJax2.prototype.styleSheet = function(html) {
        var e_7, _a;
        this.setDocument(html);
        this.cssStyles.clear();
        this.cssStyles.addStyles(this.constructor.commonStyles);
        if ("getStyles" in html) {
          try {
            for (var _b = __values(html.getStyles()), _c = _b.next(); !_c.done; _c = _b.next()) {
              var styles = _c.value;
              this.cssStyles.addStyles(styles);
            }
          } catch (e_7_1) {
            e_7 = { error: e_7_1 };
          } finally {
            try {
              if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            } finally {
              if (e_7) throw e_7.error;
            }
          }
        }
        this.addWrapperStyles(this.cssStyles);
        this.addFontStyles(this.cssStyles);
        var sheet = this.html("style", { id: "MJX-styles" }, [this.text("\n" + this.cssStyles.cssText + "\n")]);
        return sheet;
      };
      CommonOutputJax2.prototype.addFontStyles = function(styles) {
        styles.addStyles(this.font.styles);
      };
      CommonOutputJax2.prototype.addWrapperStyles = function(styles) {
        var e_8, _a;
        try {
          for (var _b = __values(this.factory.getKinds()), _c = _b.next(); !_c.done; _c = _b.next()) {
            var kind = _c.value;
            this.addClassStyles(this.factory.getNodeClass(kind), styles);
          }
        } catch (e_8_1) {
          e_8 = { error: e_8_1 };
        } finally {
          try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
          } finally {
            if (e_8) throw e_8.error;
          }
        }
      };
      CommonOutputJax2.prototype.addClassStyles = function(CLASS, styles) {
        styles.addStyles(CLASS.styles);
      };
      CommonOutputJax2.prototype.setDocument = function(html) {
        if (html) {
          this.document = html;
          this.adaptor.document = html.document;
        }
      };
      CommonOutputJax2.prototype.html = function(type, def, content, ns) {
        if (def === void 0) {
          def = {};
        }
        if (content === void 0) {
          content = [];
        }
        return this.adaptor.node(type, def, content, ns);
      };
      CommonOutputJax2.prototype.text = function(text) {
        return this.adaptor.text(text);
      };
      CommonOutputJax2.prototype.fixed = function(m, n) {
        if (n === void 0) {
          n = 3;
        }
        if (Math.abs(m) < 6e-4) {
          return "0";
        }
        return m.toFixed(n).replace(/\.?0+$/, "");
      };
      CommonOutputJax2.prototype.measureText = function(text, variant, font) {
        if (font === void 0) {
          font = ["", false, false];
        }
        var node = this.unknownText(text, variant);
        if (variant === "-explicitFont") {
          var styles = this.cssFontStyles(font);
          this.adaptor.setAttributes(node, { style: styles });
        }
        return this.measureTextNodeWithCache(node, text, variant, font);
      };
      CommonOutputJax2.prototype.measureTextNodeWithCache = function(text, chars, variant, font) {
        if (font === void 0) {
          font = ["", false, false];
        }
        if (variant === "-explicitFont") {
          variant = [font[0], font[1] ? "T" : "F", font[2] ? "T" : "F", ""].join("-");
        }
        if (!this.unknownCache.has(variant)) {
          this.unknownCache.set(variant, /* @__PURE__ */ new Map());
        }
        var map = this.unknownCache.get(variant);
        var cached = map.get(chars);
        if (cached)
          return cached;
        var bbox = this.measureTextNode(text);
        map.set(chars, bbox);
        return bbox;
      };
      CommonOutputJax2.prototype.measureXMLnode = function(xml) {
        var adaptor = this.adaptor;
        var content = this.html("mjx-xml-block", { style: { display: "inline-block" } }, [adaptor.clone(xml)]);
        var base = this.html("mjx-baseline", { style: { display: "inline-block", width: 0, height: 0 } });
        var style = {
          position: "absolute",
          display: "inline-block",
          "font-family": "initial",
          "line-height": "normal"
        };
        var node = this.html("mjx-measure-xml", { style }, [base, content]);
        adaptor.append(adaptor.parent(this.math.start.node), this.container);
        adaptor.append(this.container, node);
        var em = this.math.metrics.em * this.math.metrics.scale;
        var _a = adaptor.nodeBBox(content), left = _a.left, right = _a.right, bottom = _a.bottom, top = _a.top;
        var w = (right - left) / em;
        var h = (adaptor.nodeBBox(base).top - top) / em;
        var d = (bottom - top) / em - h;
        adaptor.remove(this.container);
        adaptor.remove(node);
        return { w, h, d };
      };
      CommonOutputJax2.prototype.cssFontStyles = function(font, styles) {
        if (styles === void 0) {
          styles = {};
        }
        var _a = __read(font, 3), family = _a[0], italic = _a[1], bold = _a[2];
        styles["font-family"] = this.font.getFamily(family);
        if (italic)
          styles["font-style"] = "italic";
        if (bold)
          styles["font-weight"] = "bold";
        return styles;
      };
      CommonOutputJax2.prototype.getFontData = function(styles) {
        if (!styles) {
          styles = new Styles_js_1.Styles();
        }
        return [
          this.font.getFamily(styles.get("font-family")),
          styles.get("font-style") === "italic",
          styles.get("font-weight") === "bold"
        ];
      };
      CommonOutputJax2.NAME = "Common";
      CommonOutputJax2.OPTIONS = __assign(__assign({}, OutputJax_js_1.AbstractOutputJax.OPTIONS), { scale: 1, minScale: 0.5, mtextInheritFont: false, merrorInheritFont: false, mtextFont: "", merrorFont: "serif", mathmlSpacing: false, skipAttributes: {}, exFactor: 0.5, displayAlign: "center", displayIndent: "0", wrapperFactory: null, font: null, cssStyles: null });
      CommonOutputJax2.commonStyles = {};
      return CommonOutputJax2;
    })(OutputJax_js_1.AbstractOutputJax);
    exports.CommonOutputJax = CommonOutputJax;
  }
});

// node_modules/mathjax-full/js/core/Tree/WrapperFactory.js
var require_WrapperFactory = __commonJS({
  "node_modules/mathjax-full/js/core/Tree/WrapperFactory.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    var __read = exports && exports.__read || function(o, n) {
      var m = typeof Symbol === "function" && o[Symbol.iterator];
      if (!m) return o;
      var i = m.call(o), r, ar = [], e;
      try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
      } catch (error) {
        e = { error };
      } finally {
        try {
          if (r && !r.done && (m = i["return"])) m.call(i);
        } finally {
          if (e) throw e.error;
        }
      }
      return ar;
    };
    var __spreadArray = exports && exports.__spreadArray || function(to, from, pack) {
      if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
          if (!ar) ar = Array.prototype.slice.call(from, 0, i);
          ar[i] = from[i];
        }
      }
      return to.concat(ar || Array.prototype.slice.call(from));
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.AbstractWrapperFactory = void 0;
    var Factory_js_1 = require_Factory();
    var AbstractWrapperFactory = (function(_super) {
      __extends(AbstractWrapperFactory2, _super);
      function AbstractWrapperFactory2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      AbstractWrapperFactory2.prototype.wrap = function(node) {
        var args = [];
        for (var _i = 1; _i < arguments.length; _i++) {
          args[_i - 1] = arguments[_i];
        }
        return this.create.apply(this, __spreadArray([node.kind, node], __read(args), false));
      };
      return AbstractWrapperFactory2;
    })(Factory_js_1.AbstractFactory);
    exports.AbstractWrapperFactory = AbstractWrapperFactory;
  }
});

// node_modules/mathjax-full/js/output/common/WrapperFactory.js
var require_WrapperFactory2 = __commonJS({
  "node_modules/mathjax-full/js/output/common/WrapperFactory.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CommonWrapperFactory = void 0;
    var WrapperFactory_js_1 = require_WrapperFactory();
    var CommonWrapperFactory = (function(_super) {
      __extends(CommonWrapperFactory2, _super);
      function CommonWrapperFactory2() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.jax = null;
        return _this;
      }
      Object.defineProperty(CommonWrapperFactory2.prototype, "Wrappers", {
        get: function() {
          return this.node;
        },
        enumerable: false,
        configurable: true
      });
      CommonWrapperFactory2.defaultNodes = {};
      return CommonWrapperFactory2;
    })(WrapperFactory_js_1.AbstractWrapperFactory);
    exports.CommonWrapperFactory = CommonWrapperFactory;
  }
});

// node_modules/mathjax-full/js/core/Tree/Wrapper.js
var require_Wrapper = __commonJS({
  "node_modules/mathjax-full/js/core/Tree/Wrapper.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.AbstractWrapper = void 0;
    var AbstractWrapper = (function() {
      function AbstractWrapper2(factory, node) {
        this.factory = factory;
        this.node = node;
      }
      Object.defineProperty(AbstractWrapper2.prototype, "kind", {
        get: function() {
          return this.node.kind;
        },
        enumerable: false,
        configurable: true
      });
      AbstractWrapper2.prototype.wrap = function(node) {
        return this.factory.wrap(node);
      };
      return AbstractWrapper2;
    })();
    exports.AbstractWrapper = AbstractWrapper;
  }
});

// node_modules/mathjax-full/js/output/common/Wrapper.js
var require_Wrapper2 = __commonJS({
  "node_modules/mathjax-full/js/output/common/Wrapper.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    }) : function(o, v) {
      o["default"] = v;
    });
    var __importStar = exports && exports.__importStar || function(mod) {
      if (mod && mod.__esModule) return mod;
      var result = {};
      if (mod != null) {
        for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
      }
      __setModuleDefault(result, mod);
      return result;
    };
    var __values = exports && exports.__values || function(o) {
      var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
      if (m) return m.call(o);
      if (o && typeof o.length === "number") return {
        next: function() {
          if (o && i >= o.length) o = void 0;
          return { value: o && o[i++], done: !o };
        }
      };
      throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
    };
    var __read = exports && exports.__read || function(o, n) {
      var m = typeof Symbol === "function" && o[Symbol.iterator];
      if (!m) return o;
      var i = m.call(o), r, ar = [], e;
      try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
      } catch (error) {
        e = { error };
      } finally {
        try {
          if (r && !r.done && (m = i["return"])) m.call(i);
        } finally {
          if (e) throw e.error;
        }
      }
      return ar;
    };
    var __spreadArray = exports && exports.__spreadArray || function(to, from, pack) {
      if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
          if (!ar) ar = Array.prototype.slice.call(from, 0, i);
          ar[i] = from[i];
        }
      }
      return to.concat(ar || Array.prototype.slice.call(from));
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CommonWrapper = void 0;
    var Wrapper_js_1 = require_Wrapper();
    var MmlNode_js_1 = require_MmlNode();
    var string_js_1 = require_string();
    var LENGTHS = __importStar(require_lengths());
    var Styles_js_1 = require_Styles();
    var BBox_js_1 = require_BBox();
    var FontData_js_1 = require_FontData();
    var SMALLSIZE = 2 / 18;
    function MathMLSpace(script, size) {
      return script ? size < SMALLSIZE ? 0 : SMALLSIZE : size;
    }
    var CommonWrapper = (function(_super) {
      __extends(CommonWrapper2, _super);
      function CommonWrapper2(factory, node, parent) {
        if (parent === void 0) {
          parent = null;
        }
        var _this = _super.call(this, factory, node) || this;
        _this.parent = null;
        _this.removedStyles = null;
        _this.styles = null;
        _this.variant = "";
        _this.bboxComputed = false;
        _this.stretch = FontData_js_1.NOSTRETCH;
        _this.font = null;
        _this.parent = parent;
        _this.font = factory.jax.font;
        _this.bbox = BBox_js_1.BBox.zero();
        _this.getStyles();
        _this.getVariant();
        _this.getScale();
        _this.getSpace();
        _this.childNodes = node.childNodes.map(function(child) {
          var wrapped = _this.wrap(child);
          if (wrapped.bbox.pwidth && (node.notParent || node.isKind("math"))) {
            _this.bbox.pwidth = BBox_js_1.BBox.fullWidth;
          }
          return wrapped;
        });
        return _this;
      }
      Object.defineProperty(CommonWrapper2.prototype, "jax", {
        get: function() {
          return this.factory.jax;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(CommonWrapper2.prototype, "adaptor", {
        get: function() {
          return this.factory.jax.adaptor;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(CommonWrapper2.prototype, "metrics", {
        get: function() {
          return this.factory.jax.math.metrics;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(CommonWrapper2.prototype, "fixesPWidth", {
        get: function() {
          return !this.node.notParent && !this.node.isToken;
        },
        enumerable: false,
        configurable: true
      });
      CommonWrapper2.prototype.wrap = function(node, parent) {
        if (parent === void 0) {
          parent = null;
        }
        var wrapped = this.factory.wrap(node, parent || this);
        if (parent) {
          parent.childNodes.push(wrapped);
        }
        this.jax.nodeMap.set(node, wrapped);
        return wrapped;
      };
      CommonWrapper2.prototype.getBBox = function(save) {
        if (save === void 0) {
          save = true;
        }
        if (this.bboxComputed) {
          return this.bbox;
        }
        var bbox = save ? this.bbox : BBox_js_1.BBox.zero();
        this.computeBBox(bbox);
        this.bboxComputed = save;
        return bbox;
      };
      CommonWrapper2.prototype.getOuterBBox = function(save) {
        var e_1, _a;
        if (save === void 0) {
          save = true;
        }
        var bbox = this.getBBox(save);
        if (!this.styles)
          return bbox;
        var obox = new BBox_js_1.BBox();
        Object.assign(obox, bbox);
        try {
          for (var _b = __values(BBox_js_1.BBox.StyleAdjust), _c = _b.next(); !_c.done; _c = _b.next()) {
            var _d = __read(_c.value, 2), name_1 = _d[0], side = _d[1];
            var x = this.styles.get(name_1);
            if (x) {
              obox[side] += this.length2em(x, 1, obox.rscale);
            }
          }
        } catch (e_1_1) {
          e_1 = { error: e_1_1 };
        } finally {
          try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
          } finally {
            if (e_1) throw e_1.error;
          }
        }
        return obox;
      };
      CommonWrapper2.prototype.computeBBox = function(bbox, recompute) {
        var e_2, _a;
        if (recompute === void 0) {
          recompute = false;
        }
        bbox.empty();
        try {
          for (var _b = __values(this.childNodes), _c = _b.next(); !_c.done; _c = _b.next()) {
            var child = _c.value;
            bbox.append(child.getOuterBBox());
          }
        } catch (e_2_1) {
          e_2 = { error: e_2_1 };
        } finally {
          try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
          } finally {
            if (e_2) throw e_2.error;
          }
        }
        bbox.clean();
        if (this.fixesPWidth && this.setChildPWidths(recompute)) {
          this.computeBBox(bbox, true);
        }
      };
      CommonWrapper2.prototype.setChildPWidths = function(recompute, w, clear) {
        var e_3, _a;
        if (w === void 0) {
          w = null;
        }
        if (clear === void 0) {
          clear = true;
        }
        if (recompute) {
          return false;
        }
        if (clear) {
          this.bbox.pwidth = "";
        }
        var changed = false;
        try {
          for (var _b = __values(this.childNodes), _c = _b.next(); !_c.done; _c = _b.next()) {
            var child = _c.value;
            var cbox = child.getOuterBBox();
            if (cbox.pwidth && child.setChildPWidths(recompute, w === null ? cbox.w : w, clear)) {
              changed = true;
            }
          }
        } catch (e_3_1) {
          e_3 = { error: e_3_1 };
        } finally {
          try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
          } finally {
            if (e_3) throw e_3.error;
          }
        }
        return changed;
      };
      CommonWrapper2.prototype.invalidateBBox = function() {
        if (this.bboxComputed) {
          this.bboxComputed = false;
          if (this.parent) {
            this.parent.invalidateBBox();
          }
        }
      };
      CommonWrapper2.prototype.copySkewIC = function(bbox) {
        var first = this.childNodes[0];
        if (first === null || first === void 0 ? void 0 : first.bbox.sk) {
          bbox.sk = first.bbox.sk;
        }
        if (first === null || first === void 0 ? void 0 : first.bbox.dx) {
          bbox.dx = first.bbox.dx;
        }
        var last = this.childNodes[this.childNodes.length - 1];
        if (last === null || last === void 0 ? void 0 : last.bbox.ic) {
          bbox.ic = last.bbox.ic;
          bbox.w += bbox.ic;
        }
      };
      CommonWrapper2.prototype.getStyles = function() {
        var styleString = this.node.attributes.getExplicit("style");
        if (!styleString)
          return;
        var style = this.styles = new Styles_js_1.Styles(styleString);
        for (var i = 0, m = CommonWrapper2.removeStyles.length; i < m; i++) {
          var id = CommonWrapper2.removeStyles[i];
          if (style.get(id)) {
            if (!this.removedStyles)
              this.removedStyles = {};
            this.removedStyles[id] = style.get(id);
            style.set(id, "");
          }
        }
      };
      CommonWrapper2.prototype.getVariant = function() {
        if (!this.node.isToken)
          return;
        var attributes = this.node.attributes;
        var variant = attributes.get("mathvariant");
        if (!attributes.getExplicit("mathvariant")) {
          var values = attributes.getList("fontfamily", "fontweight", "fontstyle");
          if (this.removedStyles) {
            var style = this.removedStyles;
            if (style.fontFamily)
              values.family = style.fontFamily;
            if (style.fontWeight)
              values.weight = style.fontWeight;
            if (style.fontStyle)
              values.style = style.fontStyle;
          }
          if (values.fontfamily)
            values.family = values.fontfamily;
          if (values.fontweight)
            values.weight = values.fontweight;
          if (values.fontstyle)
            values.style = values.fontstyle;
          if (values.weight && values.weight.match(/^\d+$/)) {
            values.weight = parseInt(values.weight) > 600 ? "bold" : "normal";
          }
          if (values.family) {
            variant = this.explicitVariant(values.family, values.weight, values.style);
          } else {
            if (this.node.getProperty("variantForm"))
              variant = "-tex-variant";
            variant = (CommonWrapper2.BOLDVARIANTS[values.weight] || {})[variant] || variant;
            variant = (CommonWrapper2.ITALICVARIANTS[values.style] || {})[variant] || variant;
          }
        }
        this.variant = variant;
      };
      CommonWrapper2.prototype.explicitVariant = function(fontFamily, fontWeight, fontStyle) {
        var style = this.styles;
        if (!style)
          style = this.styles = new Styles_js_1.Styles();
        style.set("fontFamily", fontFamily);
        if (fontWeight)
          style.set("fontWeight", fontWeight);
        if (fontStyle)
          style.set("fontStyle", fontStyle);
        return "-explicitFont";
      };
      CommonWrapper2.prototype.getScale = function() {
        var scale = 1, parent = this.parent;
        var pscale = parent ? parent.bbox.scale : 1;
        var attributes = this.node.attributes;
        var scriptlevel = Math.min(attributes.get("scriptlevel"), 2);
        var fontsize = attributes.get("fontsize");
        var mathsize = this.node.isToken || this.node.isKind("mstyle") ? attributes.get("mathsize") : attributes.getInherited("mathsize");
        if (scriptlevel !== 0) {
          scale = Math.pow(attributes.get("scriptsizemultiplier"), scriptlevel);
          var scriptminsize = this.length2em(attributes.get("scriptminsize"), 0.8, 1);
          if (scale < scriptminsize)
            scale = scriptminsize;
        }
        if (this.removedStyles && this.removedStyles.fontSize && !fontsize) {
          fontsize = this.removedStyles.fontSize;
        }
        if (fontsize && !attributes.getExplicit("mathsize")) {
          mathsize = fontsize;
        }
        if (mathsize !== "1") {
          scale *= this.length2em(mathsize, 1, 1);
        }
        this.bbox.scale = scale;
        this.bbox.rscale = scale / pscale;
      };
      CommonWrapper2.prototype.getSpace = function() {
        var isTop = this.isTopEmbellished();
        var hasSpacing = this.node.hasSpacingAttributes();
        if (this.jax.options.mathmlSpacing || hasSpacing) {
          isTop && this.getMathMLSpacing();
        } else {
          this.getTeXSpacing(isTop, hasSpacing);
        }
      };
      CommonWrapper2.prototype.getMathMLSpacing = function() {
        var node = this.node.coreMO();
        var child = node.coreParent();
        var parent = child.parent;
        if (!parent || !parent.isKind("mrow") || parent.childNodes.length === 1)
          return;
        var attributes = node.attributes;
        var isScript = attributes.get("scriptlevel") > 0;
        this.bbox.L = attributes.isSet("lspace") ? Math.max(0, this.length2em(attributes.get("lspace"))) : MathMLSpace(isScript, node.lspace);
        this.bbox.R = attributes.isSet("rspace") ? Math.max(0, this.length2em(attributes.get("rspace"))) : MathMLSpace(isScript, node.rspace);
        var n = parent.childIndex(child);
        if (n === 0)
          return;
        var prev = parent.childNodes[n - 1];
        if (!prev.isEmbellished)
          return;
        var bbox = this.jax.nodeMap.get(prev).getBBox();
        if (bbox.R) {
          this.bbox.L = Math.max(0, this.bbox.L - bbox.R);
        }
      };
      CommonWrapper2.prototype.getTeXSpacing = function(isTop, hasSpacing) {
        if (!hasSpacing) {
          var space = this.node.texSpacing();
          if (space) {
            this.bbox.L = this.length2em(space);
          }
        }
        if (isTop || hasSpacing) {
          var attributes = this.node.coreMO().attributes;
          if (attributes.isSet("lspace")) {
            this.bbox.L = Math.max(0, this.length2em(attributes.get("lspace")));
          }
          if (attributes.isSet("rspace")) {
            this.bbox.R = Math.max(0, this.length2em(attributes.get("rspace")));
          }
        }
      };
      CommonWrapper2.prototype.isTopEmbellished = function() {
        return this.node.isEmbellished && !(this.node.parent && this.node.parent.isEmbellished);
      };
      CommonWrapper2.prototype.core = function() {
        return this.jax.nodeMap.get(this.node.core());
      };
      CommonWrapper2.prototype.coreMO = function() {
        return this.jax.nodeMap.get(this.node.coreMO());
      };
      CommonWrapper2.prototype.getText = function() {
        var e_4, _a;
        var text = "";
        if (this.node.isToken) {
          try {
            for (var _b = __values(this.node.childNodes), _c = _b.next(); !_c.done; _c = _b.next()) {
              var child = _c.value;
              if (child instanceof MmlNode_js_1.TextNode) {
                text += child.getText();
              }
            }
          } catch (e_4_1) {
            e_4 = { error: e_4_1 };
          } finally {
            try {
              if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            } finally {
              if (e_4) throw e_4.error;
            }
          }
        }
        return text;
      };
      CommonWrapper2.prototype.canStretch = function(direction) {
        this.stretch = FontData_js_1.NOSTRETCH;
        if (this.node.isEmbellished) {
          var core = this.core();
          if (core && core.node !== this.node) {
            if (core.canStretch(direction)) {
              this.stretch = core.stretch;
            }
          }
        }
        return this.stretch.dir !== 0;
      };
      CommonWrapper2.prototype.getAlignShift = function() {
        var _a;
        var _b = (_a = this.node.attributes).getList.apply(_a, __spreadArray([], __read(MmlNode_js_1.indentAttributes), false)), indentalign = _b.indentalign, indentshift = _b.indentshift, indentalignfirst = _b.indentalignfirst, indentshiftfirst = _b.indentshiftfirst;
        if (indentalignfirst !== "indentalign") {
          indentalign = indentalignfirst;
        }
        if (indentalign === "auto") {
          indentalign = this.jax.options.displayAlign;
        }
        if (indentshiftfirst !== "indentshift") {
          indentshift = indentshiftfirst;
        }
        if (indentshift === "auto") {
          indentshift = this.jax.options.displayIndent;
          if (indentalign === "right" && !indentshift.match(/^\s*0[a-z]*\s*$/)) {
            indentshift = ("-" + indentshift.trim()).replace(/^--/, "");
          }
        }
        var shift = this.length2em(indentshift, this.metrics.containerWidth);
        return [indentalign, shift];
      };
      CommonWrapper2.prototype.getAlignX = function(W, bbox, align) {
        return align === "right" ? W - (bbox.w + bbox.R) * bbox.rscale : align === "left" ? bbox.L * bbox.rscale : (W - bbox.w * bbox.rscale) / 2;
      };
      CommonWrapper2.prototype.getAlignY = function(H, D, h, d, align) {
        return align === "top" ? H - h : align === "bottom" ? d - D : align === "center" ? (H - h - (D - d)) / 2 : 0;
      };
      CommonWrapper2.prototype.getWrapWidth = function(i) {
        return this.childNodes[i].getBBox().w;
      };
      CommonWrapper2.prototype.getChildAlign = function(_i) {
        return "left";
      };
      CommonWrapper2.prototype.percent = function(m) {
        return LENGTHS.percent(m);
      };
      CommonWrapper2.prototype.em = function(m) {
        return LENGTHS.em(m);
      };
      CommonWrapper2.prototype.px = function(m, M) {
        if (M === void 0) {
          M = -LENGTHS.BIGDIMEN;
        }
        return LENGTHS.px(m, M, this.metrics.em);
      };
      CommonWrapper2.prototype.length2em = function(length, size, scale) {
        if (size === void 0) {
          size = 1;
        }
        if (scale === void 0) {
          scale = null;
        }
        if (scale === null) {
          scale = this.bbox.scale;
        }
        return LENGTHS.length2em(length, size, scale, this.jax.pxPerEm);
      };
      CommonWrapper2.prototype.unicodeChars = function(text, name) {
        if (name === void 0) {
          name = this.variant;
        }
        var chars = (0, string_js_1.unicodeChars)(text);
        var variant = this.font.getVariant(name);
        if (variant && variant.chars) {
          var map_1 = variant.chars;
          chars = chars.map(function(n) {
            return ((map_1[n] || [])[3] || {}).smp || n;
          });
        }
        return chars;
      };
      CommonWrapper2.prototype.remapChars = function(chars) {
        return chars;
      };
      CommonWrapper2.prototype.mmlText = function(text) {
        return this.node.factory.create("text").setText(text);
      };
      CommonWrapper2.prototype.mmlNode = function(kind, properties, children) {
        if (properties === void 0) {
          properties = {};
        }
        if (children === void 0) {
          children = [];
        }
        return this.node.factory.create(kind, properties, children);
      };
      CommonWrapper2.prototype.createMo = function(text) {
        var mmlFactory = this.node.factory;
        var textNode = mmlFactory.create("text").setText(text);
        var mml = mmlFactory.create("mo", { stretchy: true }, [textNode]);
        mml.inheritAttributesFrom(this.node);
        var node = this.wrap(mml);
        node.parent = this;
        return node;
      };
      CommonWrapper2.prototype.getVariantChar = function(variant, n) {
        var char = this.font.getChar(variant, n) || [0, 0, 0, { unknown: true }];
        if (char.length === 3) {
          char[3] = {};
        }
        return char;
      };
      CommonWrapper2.kind = "unknown";
      CommonWrapper2.styles = {};
      CommonWrapper2.removeStyles = [
        "fontSize",
        "fontFamily",
        "fontWeight",
        "fontStyle",
        "fontVariant",
        "font"
      ];
      CommonWrapper2.skipAttributes = {
        fontfamily: true,
        fontsize: true,
        fontweight: true,
        fontstyle: true,
        color: true,
        background: true,
        "class": true,
        href: true,
        style: true,
        xmlns: true
      };
      CommonWrapper2.BOLDVARIANTS = {
        bold: {
          normal: "bold",
          italic: "bold-italic",
          fraktur: "bold-fraktur",
          script: "bold-script",
          "sans-serif": "bold-sans-serif",
          "sans-serif-italic": "sans-serif-bold-italic"
        },
        normal: {
          bold: "normal",
          "bold-italic": "italic",
          "bold-fraktur": "fraktur",
          "bold-script": "script",
          "bold-sans-serif": "sans-serif",
          "sans-serif-bold-italic": "sans-serif-italic"
        }
      };
      CommonWrapper2.ITALICVARIANTS = {
        italic: {
          normal: "italic",
          bold: "bold-italic",
          "sans-serif": "sans-serif-italic",
          "bold-sans-serif": "sans-serif-bold-italic"
        },
        normal: {
          italic: "normal",
          "bold-italic": "bold",
          "sans-serif-italic": "sans-serif",
          "sans-serif-bold-italic": "bold-sans-serif"
        }
      };
      return CommonWrapper2;
    })(Wrapper_js_1.AbstractWrapper);
    exports.CommonWrapper = CommonWrapper;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrapper.js
var require_Wrapper3 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrapper.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    var __values = exports && exports.__values || function(o) {
      var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
      if (m) return m.call(o);
      if (o && typeof o.length === "number") return {
        next: function() {
          if (o && i >= o.length) o = void 0;
          return { value: o && o[i++], done: !o };
        }
      };
      throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
    };
    var __read = exports && exports.__read || function(o, n) {
      var m = typeof Symbol === "function" && o[Symbol.iterator];
      if (!m) return o;
      var i = m.call(o), r, ar = [], e;
      try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
      } catch (error) {
        e = { error };
      } finally {
        try {
          if (r && !r.done && (m = i["return"])) m.call(i);
        } finally {
          if (e) throw e.error;
        }
      }
      return ar;
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGWrapper = void 0;
    var BBox_js_1 = require_BBox();
    var Wrapper_js_1 = require_Wrapper2();
    var svg_js_1 = require_svg();
    var SVGWrapper = (function(_super) {
      __extends(SVGWrapper2, _super);
      function SVGWrapper2() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.element = null;
        _this.dx = 0;
        return _this;
      }
      SVGWrapper2.prototype.toSVG = function(parent) {
        this.addChildren(this.standardSVGnode(parent));
      };
      SVGWrapper2.prototype.addChildren = function(parent) {
        var e_1, _a;
        var x = 0;
        try {
          for (var _b = __values(this.childNodes), _c = _b.next(); !_c.done; _c = _b.next()) {
            var child = _c.value;
            child.toSVG(parent);
            var bbox = child.getOuterBBox();
            if (child.element) {
              child.place(x + bbox.L * bbox.rscale, 0);
            }
            x += (bbox.L + bbox.w + bbox.R) * bbox.rscale;
          }
        } catch (e_1_1) {
          e_1 = { error: e_1_1 };
        } finally {
          try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
          } finally {
            if (e_1) throw e_1.error;
          }
        }
      };
      SVGWrapper2.prototype.standardSVGnode = function(parent) {
        var svg = this.createSVGnode(parent);
        this.handleStyles();
        this.handleScale();
        this.handleBorder();
        this.handleColor();
        this.handleAttributes();
        return svg;
      };
      SVGWrapper2.prototype.createSVGnode = function(parent) {
        this.element = this.svg("g", { "data-mml-node": this.node.kind });
        var href = this.node.attributes.get("href");
        if (href) {
          parent = this.adaptor.append(parent, this.svg("a", { href }));
          var _a = this.getOuterBBox(), h = _a.h, d = _a.d, w = _a.w;
          this.adaptor.append(this.element, this.svg("rect", {
            "data-hitbox": true,
            fill: "none",
            stroke: "none",
            "pointer-events": "all",
            width: this.fixed(w),
            height: this.fixed(h + d),
            y: this.fixed(-d)
          }));
        }
        this.adaptor.append(parent, this.element);
        return this.element;
      };
      SVGWrapper2.prototype.handleStyles = function() {
        var _this = this;
        if (!this.styles)
          return;
        var styles = this.styles.cssText;
        if (styles) {
          this.adaptor.setAttribute(this.element, "style", styles);
        }
        BBox_js_1.BBox.StyleAdjust.forEach(function(_a) {
          var _b = __read(_a, 3), name = _b[0], lr = _b[2];
          if (lr !== 0)
            return;
          var x = _this.styles.get(name);
          if (x) {
            _this.dx += _this.length2em(x, 1, _this.bbox.rscale);
          }
        });
      };
      SVGWrapper2.prototype.handleScale = function() {
        if (this.bbox.rscale !== 1) {
          var scale = "scale(" + this.fixed(this.bbox.rscale / 1e3, 3) + ")";
          this.adaptor.setAttribute(this.element, "transform", scale);
        }
      };
      SVGWrapper2.prototype.handleColor = function() {
        var _a;
        var adaptor = this.adaptor;
        var attributes = this.node.attributes;
        var mathcolor = attributes.getExplicit("mathcolor");
        var color = attributes.getExplicit("color");
        var mathbackground = attributes.getExplicit("mathbackground");
        var background = attributes.getExplicit("background");
        var bgcolor = ((_a = this.styles) === null || _a === void 0 ? void 0 : _a.get("background-color")) || "";
        if (mathcolor || color) {
          adaptor.setAttribute(this.element, "fill", mathcolor || color);
          adaptor.setAttribute(this.element, "stroke", mathcolor || color);
        }
        if (mathbackground || background || bgcolor) {
          var _b = this.getOuterBBox(), h = _b.h, d = _b.d, w = _b.w;
          var rect = this.svg("rect", {
            fill: mathbackground || background || bgcolor,
            x: this.fixed(-this.dx),
            y: this.fixed(-d),
            width: this.fixed(w),
            height: this.fixed(h + d),
            "data-bgcolor": true
          });
          var child = adaptor.firstChild(this.element);
          if (child) {
            adaptor.insert(rect, child);
          } else {
            adaptor.append(this.element, rect);
          }
        }
      };
      SVGWrapper2.prototype.handleBorder = function() {
        var e_2, _a, e_3, _b;
        if (!this.styles)
          return;
        var width = Array(4).fill(0);
        var style = Array(4);
        var color = Array(4);
        try {
          for (var _c = __values([["Top", 0], ["Right", 1], ["Bottom", 2], ["Left", 3]]), _d = _c.next(); !_d.done; _d = _c.next()) {
            var _e = __read(_d.value, 2), name_1 = _e[0], i = _e[1];
            var key = "border" + name_1;
            var w_1 = this.styles.get(key + "Width");
            if (!w_1)
              continue;
            width[i] = Math.max(0, this.length2em(w_1, 1, this.bbox.rscale));
            style[i] = this.styles.get(key + "Style") || "solid";
            color[i] = this.styles.get(key + "Color") || "currentColor";
          }
        } catch (e_2_1) {
          e_2 = { error: e_2_1 };
        } finally {
          try {
            if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
          } finally {
            if (e_2) throw e_2.error;
          }
        }
        var f = SVGWrapper2.borderFuzz;
        var bbox = this.getOuterBBox();
        var _f = __read([bbox.h + f, bbox.d + f, bbox.w + f], 3), h = _f[0], d = _f[1], w = _f[2];
        var outerRT = [w, h];
        var outerLT = [-f, h];
        var outerRB = [w, -d];
        var outerLB = [-f, -d];
        var innerRT = [w - width[1], h - width[0]];
        var innerLT = [-f + width[3], h - width[0]];
        var innerRB = [w - width[1], -d + width[2]];
        var innerLB = [-f + width[3], -d + width[2]];
        var paths = [
          [outerLT, outerRT, innerRT, innerLT],
          [outerRB, outerRT, innerRT, innerRB],
          [outerLB, outerRB, innerRB, innerLB],
          [outerLB, outerLT, innerLT, innerLB]
        ];
        var adaptor = this.adaptor;
        var child = adaptor.firstChild(this.element);
        try {
          for (var _g = __values([0, 1, 2, 3]), _h = _g.next(); !_h.done; _h = _g.next()) {
            var i = _h.value;
            if (!width[i])
              continue;
            var path = paths[i];
            if (style[i] === "dashed" || style[i] === "dotted") {
              this.addBorderBroken(path, color[i], style[i], width[i], i);
            } else {
              this.addBorderSolid(path, color[i], child);
            }
          }
        } catch (e_3_1) {
          e_3 = { error: e_3_1 };
        } finally {
          try {
            if (_h && !_h.done && (_b = _g.return)) _b.call(_g);
          } finally {
            if (e_3) throw e_3.error;
          }
        }
      };
      SVGWrapper2.prototype.addBorderSolid = function(path, color, child) {
        var _this = this;
        var border = this.svg("polygon", {
          points: path.map(function(_a) {
            var _b = __read(_a, 2), x = _b[0], y = _b[1];
            return "".concat(_this.fixed(x - _this.dx), ",").concat(_this.fixed(y));
          }).join(" "),
          stroke: "none",
          fill: color
        });
        if (child) {
          this.adaptor.insert(border, child);
        } else {
          this.adaptor.append(this.element, border);
        }
      };
      SVGWrapper2.prototype.addBorderBroken = function(path, color, style, t, i) {
        var dot = style === "dotted";
        var t2 = t / 2;
        var _a = __read([[t2, -t2, -t2, -t2], [-t2, t2, -t2, -t2], [t2, t2, -t2, t2], [t2, t2, t2, -t2]][i], 4), tx1 = _a[0], ty1 = _a[1], tx2 = _a[2], ty2 = _a[3];
        var _b = __read(path, 2), A = _b[0], B = _b[1];
        var x1 = A[0] + tx1 - this.dx, y1 = A[1] + ty1;
        var x2 = B[0] + tx2 - this.dx, y2 = B[1] + ty2;
        var W = Math.abs(i % 2 ? y2 - y1 : x2 - x1);
        var n = dot ? Math.ceil(W / (2 * t)) : Math.ceil((W - t) / (4 * t));
        var m = W / (4 * n + 1);
        var line = this.svg("line", {
          x1: this.fixed(x1),
          y1: this.fixed(y1),
          x2: this.fixed(x2),
          y2: this.fixed(y2),
          "stroke-width": this.fixed(t),
          stroke: color,
          "stroke-linecap": dot ? "round" : "square",
          "stroke-dasharray": dot ? [1, this.fixed(W / n - 2e-3)].join(" ") : [this.fixed(m), this.fixed(3 * m)].join(" ")
        });
        var adaptor = this.adaptor;
        var child = adaptor.firstChild(this.element);
        if (child) {
          adaptor.insert(line, child);
        } else {
          adaptor.append(this.element, line);
        }
      };
      SVGWrapper2.prototype.handleAttributes = function() {
        var e_4, _a, e_5, _b;
        var attributes = this.node.attributes;
        var defaults = attributes.getAllDefaults();
        var skip = SVGWrapper2.skipAttributes;
        try {
          for (var _c = __values(attributes.getExplicitNames()), _d = _c.next(); !_d.done; _d = _c.next()) {
            var name_2 = _d.value;
            if (skip[name_2] === false || !(name_2 in defaults) && !skip[name_2] && !this.adaptor.hasAttribute(this.element, name_2)) {
              this.adaptor.setAttribute(this.element, name_2, attributes.getExplicit(name_2));
            }
          }
        } catch (e_4_1) {
          e_4 = { error: e_4_1 };
        } finally {
          try {
            if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
          } finally {
            if (e_4) throw e_4.error;
          }
        }
        if (attributes.get("class")) {
          var names = attributes.get("class").trim().split(/ +/);
          try {
            for (var names_1 = __values(names), names_1_1 = names_1.next(); !names_1_1.done; names_1_1 = names_1.next()) {
              var name_3 = names_1_1.value;
              this.adaptor.addClass(this.element, name_3);
            }
          } catch (e_5_1) {
            e_5 = { error: e_5_1 };
          } finally {
            try {
              if (names_1_1 && !names_1_1.done && (_b = names_1.return)) _b.call(names_1);
            } finally {
              if (e_5) throw e_5.error;
            }
          }
        }
      };
      SVGWrapper2.prototype.place = function(x, y, element) {
        if (element === void 0) {
          element = null;
        }
        x += this.dx;
        if (!(x || y))
          return;
        if (!element) {
          element = this.element;
          y = this.handleId(y);
        }
        var translate = "translate(".concat(this.fixed(x), ",").concat(this.fixed(y), ")");
        var transform = this.adaptor.getAttribute(element, "transform") || "";
        this.adaptor.setAttribute(element, "transform", translate + (transform ? " " + transform : ""));
      };
      SVGWrapper2.prototype.handleId = function(y) {
        if (!this.node.attributes || !this.node.attributes.get("id")) {
          return y;
        }
        var adaptor = this.adaptor;
        var h = this.getBBox().h;
        var children = adaptor.childNodes(this.element);
        children.forEach(function(child) {
          return adaptor.remove(child);
        });
        var g = this.svg("g", { "data-idbox": true, transform: "translate(0,".concat(this.fixed(-h), ")") }, children);
        adaptor.append(this.element, this.svg("text", { "data-id-align": true }, [this.text("")]));
        adaptor.append(this.element, g);
        return y + h;
      };
      SVGWrapper2.prototype.firstChild = function() {
        var adaptor = this.adaptor;
        var child = adaptor.firstChild(this.element);
        if (child && adaptor.kind(child) === "text" && adaptor.getAttribute(child, "data-id-align")) {
          child = adaptor.firstChild(adaptor.next(child));
        }
        if (child && adaptor.kind(child) === "rect" && adaptor.getAttribute(child, "data-hitbox")) {
          child = adaptor.next(child);
        }
        return child;
      };
      SVGWrapper2.prototype.placeChar = function(n, x, y, parent, variant) {
        var e_6, _a;
        if (variant === void 0) {
          variant = null;
        }
        if (variant === null) {
          variant = this.variant;
        }
        var C = n.toString(16).toUpperCase();
        var _b = __read(this.getVariantChar(variant, n), 4), w = _b[2], data = _b[3];
        if ("p" in data) {
          var path = data.p ? "M" + data.p + "Z" : "";
          this.place(x, y, this.adaptor.append(parent, this.charNode(variant, C, path)));
        } else if ("c" in data) {
          var g = this.adaptor.append(parent, this.svg("g", { "data-c": C }));
          this.place(x, y, g);
          x = 0;
          try {
            for (var _c = __values(this.unicodeChars(data.c, variant)), _d = _c.next(); !_d.done; _d = _c.next()) {
              var n_1 = _d.value;
              x += this.placeChar(n_1, x, y, g, variant);
            }
          } catch (e_6_1) {
            e_6 = { error: e_6_1 };
          } finally {
            try {
              if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
            } finally {
              if (e_6) throw e_6.error;
            }
          }
        } else if (data.unknown) {
          var char = String.fromCodePoint(n);
          var text = this.adaptor.append(parent, this.jax.unknownText(char, variant));
          this.place(x, y, text);
          return this.jax.measureTextNodeWithCache(text, char, variant).w;
        }
        return w;
      };
      SVGWrapper2.prototype.charNode = function(variant, C, path) {
        var cache = this.jax.options.fontCache;
        return cache !== "none" ? this.useNode(variant, C, path) : this.pathNode(C, path);
      };
      SVGWrapper2.prototype.pathNode = function(C, path) {
        return this.svg("path", { "data-c": C, d: path });
      };
      SVGWrapper2.prototype.useNode = function(variant, C, path) {
        var use = this.svg("use", { "data-c": C });
        var id = "#" + this.jax.fontCache.cachePath(variant, C, path);
        this.adaptor.setAttribute(use, "href", id, svg_js_1.XLINKNS);
        return use;
      };
      SVGWrapper2.prototype.drawBBox = function() {
        var _a = this.getBBox(), w = _a.w, h = _a.h, d = _a.d;
        var box = this.svg("g", { style: {
          opacity: 0.25
        } }, [
          this.svg("rect", {
            fill: "red",
            height: this.fixed(h),
            width: this.fixed(w)
          }),
          this.svg("rect", {
            fill: "green",
            height: this.fixed(d),
            width: this.fixed(w),
            y: this.fixed(-d)
          })
        ]);
        var node = this.element || this.parent.element;
        this.adaptor.append(node, box);
      };
      SVGWrapper2.prototype.html = function(type, def, content) {
        if (def === void 0) {
          def = {};
        }
        if (content === void 0) {
          content = [];
        }
        return this.jax.html(type, def, content);
      };
      SVGWrapper2.prototype.svg = function(type, def, content) {
        if (def === void 0) {
          def = {};
        }
        if (content === void 0) {
          content = [];
        }
        return this.jax.svg(type, def, content);
      };
      SVGWrapper2.prototype.text = function(text) {
        return this.jax.text(text);
      };
      SVGWrapper2.prototype.fixed = function(x, n) {
        if (n === void 0) {
          n = 1;
        }
        return this.jax.fixed(x * 1e3, n);
      };
      SVGWrapper2.kind = "unknown";
      SVGWrapper2.borderFuzz = 5e-3;
      return SVGWrapper2;
    })(Wrapper_js_1.CommonWrapper);
    exports.SVGWrapper = SVGWrapper;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/math.js
var require_math3 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/math.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    var __read = exports && exports.__read || function(o, n) {
      var m = typeof Symbol === "function" && o[Symbol.iterator];
      if (!m) return o;
      var i = m.call(o), r, ar = [], e;
      try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
      } catch (error) {
        e = { error };
      } finally {
        try {
          if (r && !r.done && (m = i["return"])) m.call(i);
        } finally {
          if (e) throw e.error;
        }
      }
      return ar;
    };
    var __values = exports && exports.__values || function(o) {
      var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
      if (m) return m.call(o);
      if (o && typeof o.length === "number") return {
        next: function() {
          if (o && i >= o.length) o = void 0;
          return { value: o && o[i++], done: !o };
        }
      };
      throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGmath = void 0;
    var Wrapper_js_1 = require_Wrapper3();
    var math_js_1 = require_math();
    var math_js_2 = require_math2();
    var BBox_js_1 = require_BBox();
    var SVGmath = (function(_super) {
      __extends(SVGmath2, _super);
      function SVGmath2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGmath2.prototype.toSVG = function(parent) {
        _super.prototype.toSVG.call(this, parent);
        var adaptor = this.adaptor;
        var display = this.node.attributes.get("display") === "block";
        if (display) {
          adaptor.setAttribute(this.jax.container, "display", "true");
          this.handleDisplay();
        }
        if (this.jax.document.options.internalSpeechTitles) {
          this.handleSpeech();
        }
      };
      SVGmath2.prototype.handleDisplay = function() {
        var _a = __read(this.getAlignShift(), 2), align = _a[0], shift = _a[1];
        if (align !== "center") {
          this.adaptor.setAttribute(this.jax.container, "justify", align);
        }
        if (this.bbox.pwidth === BBox_js_1.BBox.fullWidth) {
          this.adaptor.setAttribute(this.jax.container, "width", "full");
          if (this.jax.table) {
            var _b = this.jax.table.getOuterBBox(), L = _b.L, w = _b.w, R = _b.R;
            if (align === "right") {
              R = Math.max(R || -shift, -shift);
            } else if (align === "left") {
              L = Math.max(L || shift, shift);
            } else if (align === "center") {
              w += 2 * Math.abs(shift);
            }
            this.jax.minwidth = Math.max(0, L + w + R);
          }
        } else {
          this.jax.shift = shift;
        }
      };
      SVGmath2.prototype.handleSpeech = function() {
        var e_1, _a;
        var adaptor = this.adaptor;
        var attributes = this.node.attributes;
        var speech = attributes.get("aria-label") || attributes.get("data-semantic-speech");
        if (speech) {
          var id = this.getTitleID();
          var label = this.svg("title", { id }, [this.text(speech)]);
          adaptor.insert(label, adaptor.firstChild(this.element));
          adaptor.setAttribute(this.element, "aria-labeledby", id);
          adaptor.removeAttribute(this.element, "aria-label");
          try {
            for (var _b = __values(this.childNodes[0].childNodes), _c = _b.next(); !_c.done; _c = _b.next()) {
              var child = _c.value;
              adaptor.setAttribute(child.element, "aria-hidden", "true");
            }
          } catch (e_1_1) {
            e_1 = { error: e_1_1 };
          } finally {
            try {
              if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            } finally {
              if (e_1) throw e_1.error;
            }
          }
        }
      };
      SVGmath2.prototype.getTitleID = function() {
        return "mjx-svg-title-" + String(this.jax.options.titleID++);
      };
      SVGmath2.prototype.setChildPWidths = function(recompute, w, _clear) {
        if (w === void 0) {
          w = null;
        }
        if (_clear === void 0) {
          _clear = true;
        }
        return _super.prototype.setChildPWidths.call(this, recompute, this.parent ? w : this.metrics.containerWidth / this.jax.pxPerEm, false);
      };
      SVGmath2.kind = math_js_2.MmlMath.prototype.kind;
      SVGmath2.styles = {
        'mjx-container[jax="SVG"][display="true"]': {
          display: "block",
          "text-align": "center",
          margin: "1em 0"
        },
        'mjx-container[jax="SVG"][display="true"][width="full"]': {
          display: "flex"
        },
        'mjx-container[jax="SVG"][justify="left"]': {
          "text-align": "left"
        },
        'mjx-container[jax="SVG"][justify="right"]': {
          "text-align": "right"
        }
      };
      return SVGmath2;
    })((0, math_js_1.CommonMathMixin)(Wrapper_js_1.SVGWrapper));
    exports.SVGmath = SVGmath;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/mrow.js
var require_mrow3 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/mrow.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGinferredMrow = exports.SVGmrow = void 0;
    var Wrapper_js_1 = require_Wrapper3();
    var mrow_js_1 = require_mrow();
    var mrow_js_2 = require_mrow();
    var mrow_js_3 = require_mrow2();
    var SVGmrow = (function(_super) {
      __extends(SVGmrow2, _super);
      function SVGmrow2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGmrow2.prototype.toSVG = function(parent) {
        var svg = this.node.isInferred ? this.element = parent : this.standardSVGnode(parent);
        this.addChildren(svg);
      };
      SVGmrow2.kind = mrow_js_3.MmlMrow.prototype.kind;
      return SVGmrow2;
    })((0, mrow_js_1.CommonMrowMixin)(Wrapper_js_1.SVGWrapper));
    exports.SVGmrow = SVGmrow;
    var SVGinferredMrow = (function(_super) {
      __extends(SVGinferredMrow2, _super);
      function SVGinferredMrow2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGinferredMrow2.kind = mrow_js_3.MmlInferredMrow.prototype.kind;
      return SVGinferredMrow2;
    })((0, mrow_js_2.CommonInferredMrowMixin)(SVGmrow));
    exports.SVGinferredMrow = SVGinferredMrow;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/mi.js
var require_mi3 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/mi.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGmi = void 0;
    var Wrapper_js_1 = require_Wrapper3();
    var mi_js_1 = require_mi();
    var mi_js_2 = require_mi2();
    var SVGmi = (function(_super) {
      __extends(SVGmi2, _super);
      function SVGmi2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGmi2.kind = mi_js_2.MmlMi.prototype.kind;
      return SVGmi2;
    })((0, mi_js_1.CommonMiMixin)(Wrapper_js_1.SVGWrapper));
    exports.SVGmi = SVGmi;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/mo.js
var require_mo3 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/mo.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    var __values = exports && exports.__values || function(o) {
      var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
      if (m) return m.call(o);
      if (o && typeof o.length === "number") return {
        next: function() {
          if (o && i >= o.length) o = void 0;
          return { value: o && o[i++], done: !o };
        }
      };
      throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
    };
    var __read = exports && exports.__read || function(o, n) {
      var m = typeof Symbol === "function" && o[Symbol.iterator];
      if (!m) return o;
      var i = m.call(o), r, ar = [], e;
      try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
      } catch (error) {
        e = { error };
      } finally {
        try {
          if (r && !r.done && (m = i["return"])) m.call(i);
        } finally {
          if (e) throw e.error;
        }
      }
      return ar;
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGmo = void 0;
    var Wrapper_js_1 = require_Wrapper3();
    var mo_js_1 = require_mo2();
    var mo_js_2 = require_mo();
    var VFUZZ = 0.1;
    var HFUZZ = 0.1;
    var SVGmo = (function(_super) {
      __extends(SVGmo2, _super);
      function SVGmo2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGmo2.prototype.toSVG = function(parent) {
        var attributes = this.node.attributes;
        var symmetric = attributes.get("symmetric") && this.stretch.dir !== 2;
        var stretchy = this.stretch.dir !== 0;
        if (stretchy && this.size === null) {
          this.getStretchedVariant([]);
        }
        var svg = this.standardSVGnode(parent);
        if (stretchy && this.size < 0) {
          this.stretchSVG();
        } else {
          var u = symmetric || attributes.get("largeop") ? this.fixed(this.getCenterOffset()) : "0";
          var v = this.node.getProperty("mathaccent") ? this.fixed(this.getAccentOffset()) : "0";
          if (u !== "0" || v !== "0") {
            this.adaptor.setAttribute(svg, "transform", "translate(".concat(v, " ").concat(u, ")"));
          }
          this.addChildren(svg);
        }
      };
      SVGmo2.prototype.stretchSVG = function() {
        var stretch = this.stretch.stretch;
        var variants = this.getStretchVariants();
        var bbox = this.getBBox();
        if (this.stretch.dir === 1) {
          this.stretchVertical(stretch, variants, bbox);
        } else {
          this.stretchHorizontal(stretch, variants, bbox);
        }
      };
      SVGmo2.prototype.getStretchVariants = function() {
        var e_1, _a;
        var c = this.stretch.c || this.getText().codePointAt(0);
        var variants = [];
        try {
          for (var _b = __values(this.stretch.stretch.keys()), _c = _b.next(); !_c.done; _c = _b.next()) {
            var i = _c.value;
            variants[i] = this.font.getStretchVariant(c, i);
          }
        } catch (e_1_1) {
          e_1 = { error: e_1_1 };
        } finally {
          try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
          } finally {
            if (e_1) throw e_1.error;
          }
        }
        return variants;
      };
      SVGmo2.prototype.stretchVertical = function(stretch, variant, bbox) {
        var h = bbox.h, d = bbox.d, w = bbox.w;
        var T = this.addTop(stretch[0], variant[0], h, w);
        var B = this.addBot(stretch[2], variant[2], d, w);
        if (stretch.length === 4) {
          var _a = __read(this.addMidV(stretch[3], variant[3], w), 2), H = _a[0], D = _a[1];
          this.addExtV(stretch[1], variant[1], h, 0, T, H, w);
          this.addExtV(stretch[1], variant[1], 0, d, D, B, w);
        } else {
          this.addExtV(stretch[1], variant[1], h, d, T, B, w);
        }
      };
      SVGmo2.prototype.stretchHorizontal = function(stretch, variant, bbox) {
        var w = bbox.w;
        var L = this.addLeft(stretch[0], variant[0]);
        var R = this.addRight(stretch[2], variant[2], w);
        if (stretch.length === 4) {
          var _a = __read(this.addMidH(stretch[3], variant[3], w), 2), x1 = _a[0], x2 = _a[1];
          var w2 = w / 2;
          this.addExtH(stretch[1], variant[1], w2, L, w2 - x1);
          this.addExtH(stretch[1], variant[1], w2, x2 - w2, R, w2);
        } else {
          this.addExtH(stretch[1], variant[1], w, L, R);
        }
      };
      SVGmo2.prototype.getChar = function(n, variant) {
        var char = this.font.getChar(variant, n) || [0, 0, 0, null];
        return [char[0], char[1], char[2], char[3] || {}];
      };
      SVGmo2.prototype.addGlyph = function(n, variant, x, y, parent) {
        if (parent === void 0) {
          parent = null;
        }
        return this.placeChar(n, x, y, parent || this.element, variant);
      };
      SVGmo2.prototype.addTop = function(n, v, H, W) {
        if (!n)
          return 0;
        var _a = __read(this.getChar(n, v), 3), h = _a[0], d = _a[1], w = _a[2];
        this.addGlyph(n, v, (W - w) / 2, H - h);
        return h + d;
      };
      SVGmo2.prototype.addExtV = function(n, v, H, D, T, B, W) {
        var _this = this;
        if (!n)
          return;
        T = Math.max(0, T - VFUZZ);
        B = Math.max(0, B - VFUZZ);
        var adaptor = this.adaptor;
        var _a = __read(this.getChar(n, v), 3), h = _a[0], d = _a[1], w = _a[2];
        var Y = H + D - T - B;
        var s = 1.5 * Y / (h + d);
        var y = (s * (h - d) - Y) / 2;
        if (Y <= 0)
          return;
        var svg = this.svg("svg", {
          width: this.fixed(w),
          height: this.fixed(Y),
          y: this.fixed(B - D),
          x: this.fixed((W - w) / 2),
          viewBox: [0, y, w, Y].map(function(x) {
            return _this.fixed(x);
          }).join(" ")
        });
        this.addGlyph(n, v, 0, 0, svg);
        var glyph = adaptor.lastChild(svg);
        adaptor.setAttribute(glyph, "transform", "scale(1,".concat(this.jax.fixed(s), ")"));
        adaptor.append(this.element, svg);
      };
      SVGmo2.prototype.addBot = function(n, v, D, W) {
        if (!n)
          return 0;
        var _a = __read(this.getChar(n, v), 3), h = _a[0], d = _a[1], w = _a[2];
        this.addGlyph(n, v, (W - w) / 2, d - D);
        return h + d;
      };
      SVGmo2.prototype.addMidV = function(n, v, W) {
        if (!n)
          return [0, 0];
        var _a = __read(this.getChar(n, v), 3), h = _a[0], d = _a[1], w = _a[2];
        var y = (d - h) / 2 + this.font.params.axis_height;
        this.addGlyph(n, v, (W - w) / 2, y);
        return [h + y, d - y];
      };
      SVGmo2.prototype.addLeft = function(n, v) {
        return n ? this.addGlyph(n, v, 0, 0) : 0;
      };
      SVGmo2.prototype.addExtH = function(n, v, W, L, R, x) {
        var _this = this;
        if (x === void 0) {
          x = 0;
        }
        if (!n)
          return;
        R = Math.max(0, R - HFUZZ);
        L = Math.max(0, L - HFUZZ);
        var adaptor = this.adaptor;
        var _a = __read(this.getChar(n, v), 3), h = _a[0], d = _a[1], w = _a[2];
        var X = W - L - R;
        var Y = h + d + 2 * VFUZZ;
        var s = 1.5 * (X / w);
        var D = -(d + VFUZZ);
        if (X <= 0)
          return;
        var svg = this.svg("svg", {
          width: this.fixed(X),
          height: this.fixed(Y),
          x: this.fixed(x + L),
          y: this.fixed(D),
          viewBox: [(s * w - X) / 2, D, X, Y].map(function(x2) {
            return _this.fixed(x2);
          }).join(" ")
        });
        this.addGlyph(n, v, 0, 0, svg);
        var glyph = adaptor.lastChild(svg);
        adaptor.setAttribute(glyph, "transform", "scale(" + this.jax.fixed(s) + ",1)");
        adaptor.append(this.element, svg);
      };
      SVGmo2.prototype.addRight = function(n, v, W) {
        if (!n)
          return 0;
        var w = this.getChar(n, v)[2];
        return this.addGlyph(n, v, W - w, 0);
      };
      SVGmo2.prototype.addMidH = function(n, v, W) {
        if (!n)
          return [0, 0];
        var w = this.getChar(n, v)[2];
        this.addGlyph(n, v, (W - w) / 2, 0);
        return [(W - w) / 2, (W + w) / 2];
      };
      SVGmo2.kind = mo_js_2.MmlMo.prototype.kind;
      return SVGmo2;
    })((0, mo_js_1.CommonMoMixin)(Wrapper_js_1.SVGWrapper));
    exports.SVGmo = SVGmo;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/mn.js
var require_mn3 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/mn.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGmn = void 0;
    var Wrapper_js_1 = require_Wrapper3();
    var mn_js_1 = require_mn();
    var mn_js_2 = require_mn2();
    var SVGmn = (function(_super) {
      __extends(SVGmn2, _super);
      function SVGmn2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGmn2.kind = mn_js_2.MmlMn.prototype.kind;
      return SVGmn2;
    })((0, mn_js_1.CommonMnMixin)(Wrapper_js_1.SVGWrapper));
    exports.SVGmn = SVGmn;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/ms.js
var require_ms3 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/ms.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGms = void 0;
    var Wrapper_js_1 = require_Wrapper3();
    var ms_js_1 = require_ms();
    var ms_js_2 = require_ms2();
    var SVGms = (function(_super) {
      __extends(SVGms2, _super);
      function SVGms2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGms2.kind = ms_js_2.MmlMs.prototype.kind;
      return SVGms2;
    })((0, ms_js_1.CommonMsMixin)(Wrapper_js_1.SVGWrapper));
    exports.SVGms = SVGms;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/mtext.js
var require_mtext3 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/mtext.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGmtext = void 0;
    var Wrapper_js_1 = require_Wrapper3();
    var mtext_js_1 = require_mtext();
    var mtext_js_2 = require_mtext2();
    var SVGmtext = (function(_super) {
      __extends(SVGmtext2, _super);
      function SVGmtext2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGmtext2.kind = mtext_js_2.MmlMtext.prototype.kind;
      return SVGmtext2;
    })((0, mtext_js_1.CommonMtextMixin)(Wrapper_js_1.SVGWrapper));
    exports.SVGmtext = SVGmtext;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/merror.js
var require_merror2 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/merror.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGmerror = void 0;
    var Wrapper_js_1 = require_Wrapper3();
    var merror_js_1 = require_merror();
    var SVGmerror = (function(_super) {
      __extends(SVGmerror2, _super);
      function SVGmerror2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGmerror2.prototype.toSVG = function(parent) {
        var svg = this.standardSVGnode(parent);
        var _a = this.getBBox(), h = _a.h, d = _a.d, w = _a.w;
        this.adaptor.append(this.element, this.svg("rect", {
          "data-background": true,
          width: this.fixed(w),
          height: this.fixed(h + d),
          y: this.fixed(-d)
        }));
        var title = this.node.attributes.get("title");
        if (title) {
          this.adaptor.append(this.element, this.svg("title", {}, [this.adaptor.text(title)]));
        }
        this.addChildren(svg);
      };
      SVGmerror2.kind = merror_js_1.MmlMerror.prototype.kind;
      SVGmerror2.styles = {
        'g[data-mml-node="merror"] > g': {
          fill: "red",
          stroke: "red"
        },
        'g[data-mml-node="merror"] > rect[data-background]': {
          fill: "yellow",
          stroke: "none"
        }
      };
      return SVGmerror2;
    })(Wrapper_js_1.SVGWrapper);
    exports.SVGmerror = SVGmerror;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/mspace.js
var require_mspace3 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/mspace.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGmspace = void 0;
    var Wrapper_js_1 = require_Wrapper3();
    var mspace_js_1 = require_mspace();
    var mspace_js_2 = require_mspace2();
    var SVGmspace = (function(_super) {
      __extends(SVGmspace2, _super);
      function SVGmspace2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGmspace2.kind = mspace_js_2.MmlMspace.prototype.kind;
      return SVGmspace2;
    })((0, mspace_js_1.CommonMspaceMixin)(Wrapper_js_1.SVGWrapper));
    exports.SVGmspace = SVGmspace;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/mpadded.js
var require_mpadded3 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/mpadded.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    var __read = exports && exports.__read || function(o, n) {
      var m = typeof Symbol === "function" && o[Symbol.iterator];
      if (!m) return o;
      var i = m.call(o), r, ar = [], e;
      try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
      } catch (error) {
        e = { error };
      } finally {
        try {
          if (r && !r.done && (m = i["return"])) m.call(i);
        } finally {
          if (e) throw e.error;
        }
      }
      return ar;
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGmpadded = void 0;
    var Wrapper_js_1 = require_Wrapper3();
    var mpadded_js_1 = require_mpadded();
    var mpadded_js_2 = require_mpadded2();
    var SVGmpadded = (function(_super) {
      __extends(SVGmpadded2, _super);
      function SVGmpadded2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGmpadded2.prototype.toSVG = function(parent) {
        var svg = this.standardSVGnode(parent);
        var _a = __read(this.getDimens(), 9), dw = _a[5], x = _a[6], y = _a[7], dx = _a[8];
        var align = this.node.attributes.get("data-align") || "left";
        var X = x + dx - (dw < 0 && align !== "left" ? align === "center" ? dw / 2 : dw : 0);
        if (X || y) {
          svg = this.adaptor.append(svg, this.svg("g"));
          this.place(X, y, svg);
        }
        this.addChildren(svg);
      };
      SVGmpadded2.kind = mpadded_js_2.MmlMpadded.prototype.kind;
      return SVGmpadded2;
    })((0, mpadded_js_1.CommonMpaddedMixin)(Wrapper_js_1.SVGWrapper));
    exports.SVGmpadded = SVGmpadded;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/mphantom.js
var require_mphantom2 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/mphantom.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGmphantom = void 0;
    var Wrapper_js_1 = require_Wrapper3();
    var mphantom_js_1 = require_mphantom();
    var SVGmphantom = (function(_super) {
      __extends(SVGmphantom2, _super);
      function SVGmphantom2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGmphantom2.prototype.toSVG = function(parent) {
        this.standardSVGnode(parent);
      };
      SVGmphantom2.kind = mphantom_js_1.MmlMphantom.prototype.kind;
      return SVGmphantom2;
    })(Wrapper_js_1.SVGWrapper);
    exports.SVGmphantom = SVGmphantom;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/mfrac.js
var require_mfrac3 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/mfrac.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    var __read = exports && exports.__read || function(o, n) {
      var m = typeof Symbol === "function" && o[Symbol.iterator];
      if (!m) return o;
      var i = m.call(o), r, ar = [], e;
      try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
      } catch (error) {
        e = { error };
      } finally {
        try {
          if (r && !r.done && (m = i["return"])) m.call(i);
        } finally {
          if (e) throw e.error;
        }
      }
      return ar;
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGmfrac = void 0;
    var Wrapper_js_1 = require_Wrapper3();
    var mfrac_js_1 = require_mfrac();
    var mfrac_js_2 = require_mfrac2();
    var SVGmfrac = (function(_super) {
      __extends(SVGmfrac2, _super);
      function SVGmfrac2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGmfrac2.prototype.toSVG = function(parent) {
        this.standardSVGnode(parent);
        var _a = this.node.attributes.getList("linethickness", "bevelled"), linethickness = _a.linethickness, bevelled = _a.bevelled;
        var display = this.isDisplay();
        if (bevelled) {
          this.makeBevelled(display);
        } else {
          var thickness = this.length2em(String(linethickness), 0.06);
          if (thickness === 0) {
            this.makeAtop(display);
          } else {
            this.makeFraction(display, thickness);
          }
        }
      };
      SVGmfrac2.prototype.makeFraction = function(display, t) {
        var svg = this.element;
        var _a = this.node.attributes.getList("numalign", "denomalign"), numalign = _a.numalign, denomalign = _a.denomalign;
        var _b = __read(this.childNodes, 2), num = _b[0], den = _b[1];
        var nbox = num.getOuterBBox();
        var dbox = den.getOuterBBox();
        var tex = this.font.params;
        var a = tex.axis_height;
        var d = 0.1;
        var pad = this.node.getProperty("withDelims") ? 0 : tex.nulldelimiterspace;
        var W = Math.max((nbox.L + nbox.w + nbox.R) * nbox.rscale, (dbox.L + dbox.w + dbox.R) * dbox.rscale);
        var nx = this.getAlignX(W, nbox, numalign) + d + pad;
        var dx = this.getAlignX(W, dbox, denomalign) + d + pad;
        var _c = this.getTUV(display, t), T = _c.T, u = _c.u, v = _c.v;
        num.toSVG(svg);
        num.place(nx, a + T + Math.max(nbox.d * nbox.rscale, u));
        den.toSVG(svg);
        den.place(dx, a - T - Math.max(dbox.h * dbox.rscale, v));
        this.adaptor.append(svg, this.svg("rect", {
          width: this.fixed(W + 2 * d),
          height: this.fixed(t),
          x: this.fixed(pad),
          y: this.fixed(a - t / 2)
        }));
      };
      SVGmfrac2.prototype.makeAtop = function(display) {
        var svg = this.element;
        var _a = this.node.attributes.getList("numalign", "denomalign"), numalign = _a.numalign, denomalign = _a.denomalign;
        var _b = __read(this.childNodes, 2), num = _b[0], den = _b[1];
        var nbox = num.getOuterBBox();
        var dbox = den.getOuterBBox();
        var tex = this.font.params;
        var pad = this.node.getProperty("withDelims") ? 0 : tex.nulldelimiterspace;
        var W = Math.max((nbox.L + nbox.w + nbox.R) * nbox.rscale, (dbox.L + dbox.w + dbox.R) * dbox.rscale);
        var nx = this.getAlignX(W, nbox, numalign) + pad;
        var dx = this.getAlignX(W, dbox, denomalign) + pad;
        var _c = this.getUVQ(display), u = _c.u, v = _c.v;
        num.toSVG(svg);
        num.place(nx, u);
        den.toSVG(svg);
        den.place(dx, -v);
      };
      SVGmfrac2.prototype.makeBevelled = function(display) {
        var svg = this.element;
        var _a = __read(this.childNodes, 2), num = _a[0], den = _a[1];
        var _b = this.getBevelData(display), u = _b.u, v = _b.v, delta = _b.delta, nbox = _b.nbox, dbox = _b.dbox;
        var w = (nbox.L + nbox.w + nbox.R) * nbox.rscale;
        num.toSVG(svg);
        this.bevel.toSVG(svg);
        den.toSVG(svg);
        num.place(nbox.L * nbox.rscale, u);
        this.bevel.place(w - delta / 2, 0);
        den.place(w + this.bevel.getOuterBBox().w + dbox.L * dbox.rscale - delta, v);
      };
      SVGmfrac2.kind = mfrac_js_2.MmlMfrac.prototype.kind;
      return SVGmfrac2;
    })((0, mfrac_js_1.CommonMfracMixin)(Wrapper_js_1.SVGWrapper));
    exports.SVGmfrac = SVGmfrac;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/msqrt.js
var require_msqrt3 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/msqrt.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGmsqrt = void 0;
    var Wrapper_js_1 = require_Wrapper3();
    var msqrt_js_1 = require_msqrt();
    var msqrt_js_2 = require_msqrt2();
    var SVGmsqrt = (function(_super) {
      __extends(SVGmsqrt2, _super);
      function SVGmsqrt2() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.dx = 0;
        return _this;
      }
      SVGmsqrt2.prototype.toSVG = function(parent) {
        var surd = this.childNodes[this.surd];
        var base = this.childNodes[this.base];
        var root = this.root ? this.childNodes[this.root] : null;
        var sbox = surd.getBBox();
        var bbox = base.getOuterBBox();
        var q = this.getPQ(sbox)[1];
        var t = this.font.params.rule_thickness * this.bbox.scale;
        var H = bbox.h + q + t;
        var SVG = this.standardSVGnode(parent);
        var BASE = this.adaptor.append(SVG, this.svg("g"));
        this.addRoot(SVG, root, sbox, H);
        surd.toSVG(SVG);
        surd.place(this.dx, H - sbox.h);
        base.toSVG(BASE);
        base.place(this.dx + sbox.w, 0);
        this.adaptor.append(SVG, this.svg("rect", {
          width: this.fixed(bbox.w),
          height: this.fixed(t),
          x: this.fixed(this.dx + sbox.w),
          y: this.fixed(H - t)
        }));
      };
      SVGmsqrt2.prototype.addRoot = function(_ROOT, _root, _sbox, _H) {
      };
      SVGmsqrt2.kind = msqrt_js_2.MmlMsqrt.prototype.kind;
      return SVGmsqrt2;
    })((0, msqrt_js_1.CommonMsqrtMixin)(Wrapper_js_1.SVGWrapper));
    exports.SVGmsqrt = SVGmsqrt;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/mroot.js
var require_mroot3 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/mroot.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    var __read = exports && exports.__read || function(o, n) {
      var m = typeof Symbol === "function" && o[Symbol.iterator];
      if (!m) return o;
      var i = m.call(o), r, ar = [], e;
      try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
      } catch (error) {
        e = { error };
      } finally {
        try {
          if (r && !r.done && (m = i["return"])) m.call(i);
        } finally {
          if (e) throw e.error;
        }
      }
      return ar;
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGmroot = void 0;
    var msqrt_js_1 = require_msqrt3();
    var mroot_js_1 = require_mroot();
    var mroot_js_2 = require_mroot2();
    var SVGmroot = (function(_super) {
      __extends(SVGmroot2, _super);
      function SVGmroot2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGmroot2.prototype.addRoot = function(ROOT, root, sbox, H) {
        root.toSVG(ROOT);
        var _a = __read(this.getRootDimens(sbox, H), 3), x = _a[0], h = _a[1], dx = _a[2];
        var bbox = root.getOuterBBox();
        root.place(dx * bbox.rscale, h);
        this.dx = x;
      };
      SVGmroot2.kind = mroot_js_2.MmlMroot.prototype.kind;
      return SVGmroot2;
    })((0, mroot_js_1.CommonMrootMixin)(msqrt_js_1.SVGmsqrt));
    exports.SVGmroot = SVGmroot;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/mfenced.js
var require_mfenced3 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/mfenced.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    var __values = exports && exports.__values || function(o) {
      var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
      if (m) return m.call(o);
      if (o && typeof o.length === "number") return {
        next: function() {
          if (o && i >= o.length) o = void 0;
          return { value: o && o[i++], done: !o };
        }
      };
      throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGmfenced = void 0;
    var Wrapper_js_1 = require_Wrapper3();
    var mfenced_js_1 = require_mfenced();
    var mfenced_js_2 = require_mfenced2();
    var SVGmfenced = (function(_super) {
      __extends(SVGmfenced2, _super);
      function SVGmfenced2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGmfenced2.prototype.toSVG = function(parent) {
        var svg = this.standardSVGnode(parent);
        this.setChildrenParent(this.mrow);
        this.mrow.toSVG(svg);
        this.setChildrenParent(this);
      };
      SVGmfenced2.prototype.setChildrenParent = function(parent) {
        var e_1, _a;
        try {
          for (var _b = __values(this.childNodes), _c = _b.next(); !_c.done; _c = _b.next()) {
            var child = _c.value;
            child.parent = parent;
          }
        } catch (e_1_1) {
          e_1 = { error: e_1_1 };
        } finally {
          try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
          } finally {
            if (e_1) throw e_1.error;
          }
        }
      };
      SVGmfenced2.kind = mfenced_js_2.MmlMfenced.prototype.kind;
      return SVGmfenced2;
    })((0, mfenced_js_1.CommonMfencedMixin)(Wrapper_js_1.SVGWrapper));
    exports.SVGmfenced = SVGmfenced;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/scriptbase.js
var require_scriptbase2 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/scriptbase.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    var __read = exports && exports.__read || function(o, n) {
      var m = typeof Symbol === "function" && o[Symbol.iterator];
      if (!m) return o;
      var i = m.call(o), r, ar = [], e;
      try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
      } catch (error) {
        e = { error };
      } finally {
        try {
          if (r && !r.done && (m = i["return"])) m.call(i);
        } finally {
          if (e) throw e.error;
        }
      }
      return ar;
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGscriptbase = void 0;
    var Wrapper_js_1 = require_Wrapper3();
    var scriptbase_js_1 = require_scriptbase();
    var SVGscriptbase = (function(_super) {
      __extends(SVGscriptbase2, _super);
      function SVGscriptbase2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGscriptbase2.prototype.toSVG = function(parent) {
        var svg = this.standardSVGnode(parent);
        var w = this.getBaseWidth();
        var _a = __read(this.getOffset(), 2), x = _a[0], v = _a[1];
        this.baseChild.toSVG(svg);
        this.scriptChild.toSVG(svg);
        this.scriptChild.place(w + x, v);
      };
      SVGscriptbase2.kind = "scriptbase";
      return SVGscriptbase2;
    })((0, scriptbase_js_1.CommonScriptbaseMixin)(Wrapper_js_1.SVGWrapper));
    exports.SVGscriptbase = SVGscriptbase;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/msubsup.js
var require_msubsup3 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/msubsup.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    var __read = exports && exports.__read || function(o, n) {
      var m = typeof Symbol === "function" && o[Symbol.iterator];
      if (!m) return o;
      var i = m.call(o), r, ar = [], e;
      try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
      } catch (error) {
        e = { error };
      } finally {
        try {
          if (r && !r.done && (m = i["return"])) m.call(i);
        } finally {
          if (e) throw e.error;
        }
      }
      return ar;
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGmsubsup = exports.SVGmsup = exports.SVGmsub = void 0;
    var scriptbase_js_1 = require_scriptbase2();
    var msubsup_js_1 = require_msubsup();
    var msubsup_js_2 = require_msubsup();
    var msubsup_js_3 = require_msubsup();
    var msubsup_js_4 = require_msubsup2();
    var SVGmsub = (function(_super) {
      __extends(SVGmsub2, _super);
      function SVGmsub2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGmsub2.kind = msubsup_js_4.MmlMsub.prototype.kind;
      return SVGmsub2;
    })((0, msubsup_js_1.CommonMsubMixin)(scriptbase_js_1.SVGscriptbase));
    exports.SVGmsub = SVGmsub;
    var SVGmsup = (function(_super) {
      __extends(SVGmsup2, _super);
      function SVGmsup2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGmsup2.kind = msubsup_js_4.MmlMsup.prototype.kind;
      return SVGmsup2;
    })((0, msubsup_js_2.CommonMsupMixin)(scriptbase_js_1.SVGscriptbase));
    exports.SVGmsup = SVGmsup;
    var SVGmsubsup = (function(_super) {
      __extends(SVGmsubsup2, _super);
      function SVGmsubsup2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGmsubsup2.prototype.toSVG = function(parent) {
        var svg = this.standardSVGnode(parent);
        var _a = __read([this.baseChild, this.supChild, this.subChild], 3), base = _a[0], sup = _a[1], sub = _a[2];
        var w = this.getBaseWidth();
        var x = this.getAdjustedIc();
        var _b = __read(this.getUVQ(), 2), u = _b[0], v = _b[1];
        base.toSVG(svg);
        sup.toSVG(svg);
        sub.toSVG(svg);
        sub.place(w, v);
        sup.place(w + x, u);
      };
      SVGmsubsup2.kind = msubsup_js_4.MmlMsubsup.prototype.kind;
      return SVGmsubsup2;
    })((0, msubsup_js_3.CommonMsubsupMixin)(scriptbase_js_1.SVGscriptbase));
    exports.SVGmsubsup = SVGmsubsup;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/munderover.js
var require_munderover3 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/munderover.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    var __read = exports && exports.__read || function(o, n) {
      var m = typeof Symbol === "function" && o[Symbol.iterator];
      if (!m) return o;
      var i = m.call(o), r, ar = [], e;
      try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
      } catch (error) {
        e = { error };
      } finally {
        try {
          if (r && !r.done && (m = i["return"])) m.call(i);
        } finally {
          if (e) throw e.error;
        }
      }
      return ar;
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGmunderover = exports.SVGmover = exports.SVGmunder = void 0;
    var msubsup_js_1 = require_msubsup3();
    var munderover_js_1 = require_munderover();
    var munderover_js_2 = require_munderover();
    var munderover_js_3 = require_munderover();
    var munderover_js_4 = require_munderover2();
    var SVGmunder = (function(_super) {
      __extends(SVGmunder2, _super);
      function SVGmunder2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGmunder2.prototype.toSVG = function(parent) {
        if (this.hasMovableLimits()) {
          _super.prototype.toSVG.call(this, parent);
          return;
        }
        var svg = this.standardSVGnode(parent);
        var _a = __read([this.baseChild, this.scriptChild], 2), base = _a[0], script = _a[1];
        var _b = __read([base.getOuterBBox(), script.getOuterBBox()], 2), bbox = _b[0], sbox = _b[1];
        base.toSVG(svg);
        script.toSVG(svg);
        var delta = this.isLineBelow ? 0 : this.getDelta(true);
        var v = this.getUnderKV(bbox, sbox)[1];
        var _c = __read(this.getDeltaW([bbox, sbox], [0, -delta]), 2), bx = _c[0], sx = _c[1];
        base.place(bx, 0);
        script.place(sx, v);
      };
      SVGmunder2.kind = munderover_js_4.MmlMunder.prototype.kind;
      return SVGmunder2;
    })((0, munderover_js_1.CommonMunderMixin)(msubsup_js_1.SVGmsub));
    exports.SVGmunder = SVGmunder;
    var SVGmover = (function(_super) {
      __extends(SVGmover2, _super);
      function SVGmover2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGmover2.prototype.toSVG = function(parent) {
        if (this.hasMovableLimits()) {
          _super.prototype.toSVG.call(this, parent);
          return;
        }
        var svg = this.standardSVGnode(parent);
        var _a = __read([this.baseChild, this.scriptChild], 2), base = _a[0], script = _a[1];
        var _b = __read([base.getOuterBBox(), script.getOuterBBox()], 2), bbox = _b[0], sbox = _b[1];
        base.toSVG(svg);
        script.toSVG(svg);
        var delta = this.isLineAbove ? 0 : this.getDelta();
        var u = this.getOverKU(bbox, sbox)[1];
        var _c = __read(this.getDeltaW([bbox, sbox], [0, delta]), 2), bx = _c[0], sx = _c[1];
        base.place(bx, 0);
        script.place(sx, u);
      };
      SVGmover2.kind = munderover_js_4.MmlMover.prototype.kind;
      return SVGmover2;
    })((0, munderover_js_2.CommonMoverMixin)(msubsup_js_1.SVGmsup));
    exports.SVGmover = SVGmover;
    var SVGmunderover = (function(_super) {
      __extends(SVGmunderover2, _super);
      function SVGmunderover2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGmunderover2.prototype.toSVG = function(parent) {
        if (this.hasMovableLimits()) {
          _super.prototype.toSVG.call(this, parent);
          return;
        }
        var svg = this.standardSVGnode(parent);
        var _a = __read([this.baseChild, this.overChild, this.underChild], 3), base = _a[0], over = _a[1], under = _a[2];
        var _b = __read([base.getOuterBBox(), over.getOuterBBox(), under.getOuterBBox()], 3), bbox = _b[0], obox = _b[1], ubox = _b[2];
        base.toSVG(svg);
        under.toSVG(svg);
        over.toSVG(svg);
        var delta = this.getDelta();
        var u = this.getOverKU(bbox, obox)[1];
        var v = this.getUnderKV(bbox, ubox)[1];
        var _c = __read(this.getDeltaW([bbox, ubox, obox], [0, this.isLineBelow ? 0 : -delta, this.isLineAbove ? 0 : delta]), 3), bx = _c[0], ux = _c[1], ox = _c[2];
        base.place(bx, 0);
        under.place(ux, v);
        over.place(ox, u);
      };
      SVGmunderover2.kind = munderover_js_4.MmlMunderover.prototype.kind;
      return SVGmunderover2;
    })((0, munderover_js_3.CommonMunderoverMixin)(msubsup_js_1.SVGmsubsup));
    exports.SVGmunderover = SVGmunderover;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/mmultiscripts.js
var require_mmultiscripts3 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/mmultiscripts.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    var __read = exports && exports.__read || function(o, n) {
      var m = typeof Symbol === "function" && o[Symbol.iterator];
      if (!m) return o;
      var i = m.call(o), r, ar = [], e;
      try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
      } catch (error) {
        e = { error };
      } finally {
        try {
          if (r && !r.done && (m = i["return"])) m.call(i);
        } finally {
          if (e) throw e.error;
        }
      }
      return ar;
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGmmultiscripts = exports.AlignX = void 0;
    var msubsup_js_1 = require_msubsup3();
    var mmultiscripts_js_1 = require_mmultiscripts();
    var mmultiscripts_js_2 = require_mmultiscripts2();
    var string_js_1 = require_string();
    function AlignX(align) {
      return {
        left: function(_w, _W) {
          return 0;
        },
        center: function(w, W) {
          return (W - w) / 2;
        },
        right: function(w, W) {
          return W - w;
        }
      }[align] || (function(_w, _W) {
        return 0;
      });
    }
    exports.AlignX = AlignX;
    var SVGmmultiscripts = (function(_super) {
      __extends(SVGmmultiscripts2, _super);
      function SVGmmultiscripts2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGmmultiscripts2.prototype.toSVG = function(parent) {
        var svg = this.standardSVGnode(parent);
        var data = this.scriptData;
        var scriptalign = this.node.getProperty("scriptalign") || "right left";
        var _a = __read((0, string_js_1.split)(scriptalign + " " + scriptalign), 2), preAlign = _a[0], postAlign = _a[1];
        var sub = this.combinePrePost(data.sub, data.psub);
        var sup = this.combinePrePost(data.sup, data.psup);
        var _b = __read(this.getUVQ(sub, sup), 2), u = _b[0], v = _b[1];
        var x = 0;
        if (data.numPrescripts) {
          x = this.addScripts(0.05, u, v, this.firstPrescript, data.numPrescripts, preAlign);
        }
        var base = this.baseChild;
        base.toSVG(svg);
        base.place(x, 0);
        x += base.getOuterBBox().w;
        if (data.numScripts) {
          this.addScripts(x, u, v, 1, data.numScripts, postAlign);
        }
      };
      SVGmmultiscripts2.prototype.addScripts = function(x, u, v, i, n, align) {
        var adaptor = this.adaptor;
        var alignX = AlignX(align);
        var supRow = adaptor.append(this.element, this.svg("g"));
        var subRow = adaptor.append(this.element, this.svg("g"));
        this.place(x, u, supRow);
        this.place(x, v, subRow);
        var m = i + 2 * n;
        var dx = 0;
        while (i < m) {
          var _a = __read([this.childNodes[i++], this.childNodes[i++]], 2), sub = _a[0], sup = _a[1];
          var _b = __read([sub.getOuterBBox(), sup.getOuterBBox()], 2), subbox = _b[0], supbox = _b[1];
          var _c = __read([subbox.rscale, supbox.rscale], 2), subr = _c[0], supr = _c[1];
          var w = Math.max(subbox.w * subr, supbox.w * supr);
          sub.toSVG(subRow);
          sup.toSVG(supRow);
          sub.place(dx + alignX(subbox.w * subr, w), 0);
          sup.place(dx + alignX(supbox.w * supr, w), 0);
          dx += w;
        }
        return x + dx;
      };
      SVGmmultiscripts2.kind = mmultiscripts_js_2.MmlMmultiscripts.prototype.kind;
      return SVGmmultiscripts2;
    })((0, mmultiscripts_js_1.CommonMmultiscriptsMixin)(msubsup_js_1.SVGmsubsup));
    exports.SVGmmultiscripts = SVGmmultiscripts;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/mtable.js
var require_mtable3 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/mtable.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    var __read = exports && exports.__read || function(o, n) {
      var m = typeof Symbol === "function" && o[Symbol.iterator];
      if (!m) return o;
      var i = m.call(o), r, ar = [], e;
      try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
      } catch (error) {
        e = { error };
      } finally {
        try {
          if (r && !r.done && (m = i["return"])) m.call(i);
        } finally {
          if (e) throw e.error;
        }
      }
      return ar;
    };
    var __spreadArray = exports && exports.__spreadArray || function(to, from, pack) {
      if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
          if (!ar) ar = Array.prototype.slice.call(from, 0, i);
          ar[i] = from[i];
        }
      }
      return to.concat(ar || Array.prototype.slice.call(from));
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGmtable = void 0;
    var Wrapper_js_1 = require_Wrapper3();
    var mtable_js_1 = require_mtable();
    var mtable_js_2 = require_mtable2();
    var CLASSPREFIX = "mjx-";
    var SVGmtable = (function(_super) {
      __extends(SVGmtable2, _super);
      function SVGmtable2(factory, node, parent) {
        if (parent === void 0) {
          parent = null;
        }
        var _this = _super.call(this, factory, node, parent) || this;
        var def = { "data-labels": true };
        if (_this.isTop) {
          def.transform = "matrix(1 0 0 -1 0 0)";
        }
        _this.labels = _this.svg("g", def);
        return _this;
      }
      SVGmtable2.prototype.toSVG = function(parent) {
        var svg = this.standardSVGnode(parent);
        this.placeRows(svg);
        this.handleColumnLines(svg);
        this.handleRowLines(svg);
        this.handleFrame(svg);
        var dx = this.handlePWidth(svg);
        this.handleLabels(svg, parent, dx);
      };
      SVGmtable2.prototype.placeRows = function(svg) {
        var _a, _b, _c;
        var equal = this.node.attributes.get("equalrows");
        var _d = this.getTableData(), H = _d.H, D = _d.D;
        var HD = this.getEqualRowHeight();
        var rSpace = this.getRowHalfSpacing();
        var rLines = __spreadArray(__spreadArray([this.fLine], __read(this.rLines), false), [this.fLine], false);
        var y = this.getBBox().h - rLines[0];
        for (var i = 0; i < this.numRows; i++) {
          var row = this.childNodes[i];
          _a = __read(this.getRowHD(equal, HD, H[i], D[i]), 2), row.H = _a[0], row.D = _a[1];
          _b = __read([rSpace[i], rSpace[i + 1]], 2), row.tSpace = _b[0], row.bSpace = _b[1];
          _c = __read([rLines[i], rLines[i + 1]], 2), row.tLine = _c[0], row.bLine = _c[1];
          row.toSVG(svg);
          row.place(0, y - rSpace[i] - row.H);
          y -= rSpace[i] + row.H + row.D + rSpace[i + 1] + rLines[i + 1];
        }
      };
      SVGmtable2.prototype.getRowHD = function(equal, HD, H, D) {
        return equal ? [(HD + H - D) / 2, (HD - H + D) / 2] : [H, D];
      };
      SVGmtable2.prototype.handleColor = function() {
        _super.prototype.handleColor.call(this);
        var rect = this.firstChild();
        if (rect) {
          this.adaptor.setAttribute(rect, "width", this.fixed(this.getWidth()));
        }
      };
      SVGmtable2.prototype.handleColumnLines = function(svg) {
        if (this.node.attributes.get("columnlines") === "none")
          return;
        var lines = this.getColumnAttributes("columnlines");
        if (!lines)
          return;
        var cSpace = this.getColumnHalfSpacing();
        var cLines = this.cLines;
        var cWidth = this.getComputedWidths();
        var x = this.fLine;
        for (var i = 0; i < lines.length; i++) {
          x += cSpace[i] + cWidth[i] + cSpace[i + 1];
          if (lines[i] !== "none") {
            this.adaptor.append(svg, this.makeVLine(x, lines[i], cLines[i]));
          }
          x += cLines[i];
        }
      };
      SVGmtable2.prototype.handleRowLines = function(svg) {
        if (this.node.attributes.get("rowlines") === "none")
          return;
        var lines = this.getRowAttributes("rowlines");
        if (!lines)
          return;
        var equal = this.node.attributes.get("equalrows");
        var _a = this.getTableData(), H = _a.H, D = _a.D;
        var HD = this.getEqualRowHeight();
        var rSpace = this.getRowHalfSpacing();
        var rLines = this.rLines;
        var y = this.getBBox().h - this.fLine;
        for (var i = 0; i < lines.length; i++) {
          var _b = __read(this.getRowHD(equal, HD, H[i], D[i]), 2), rH = _b[0], rD = _b[1];
          y -= rSpace[i] + rH + rD + rSpace[i + 1];
          if (lines[i] !== "none") {
            this.adaptor.append(svg, this.makeHLine(y, lines[i], rLines[i]));
          }
          y -= rLines[i];
        }
      };
      SVGmtable2.prototype.handleFrame = function(svg) {
        if (this.frame && this.fLine) {
          var _a = this.getBBox(), h = _a.h, d = _a.d, w = _a.w;
          var style = this.node.attributes.get("frame");
          this.adaptor.append(svg, this.makeFrame(w, h, d, style));
        }
      };
      SVGmtable2.prototype.handlePWidth = function(svg) {
        if (!this.pWidth) {
          return 0;
        }
        var _a = this.getBBox(), w = _a.w, L = _a.L, R = _a.R;
        var W = L + this.pWidth + R;
        var align = this.getAlignShift()[0];
        var CW = Math.max(this.isTop ? W : 0, this.container.getWrapWidth(this.containerI)) - L - R;
        var dw = w - (this.pWidth > CW ? CW : this.pWidth);
        var dx = align === "left" ? 0 : align === "right" ? dw : dw / 2;
        if (dx) {
          var table = this.svg("g", {}, this.adaptor.childNodes(svg));
          this.place(dx, 0, table);
          this.adaptor.append(svg, table);
        }
        return dx;
      };
      SVGmtable2.prototype.lineClass = function(style) {
        return CLASSPREFIX + style;
      };
      SVGmtable2.prototype.makeFrame = function(w, h, d, style) {
        var t = this.fLine;
        return this.svg("rect", this.setLineThickness(t, style, {
          "data-frame": true,
          "class": this.lineClass(style),
          width: this.fixed(w - t),
          height: this.fixed(h + d - t),
          x: this.fixed(t / 2),
          y: this.fixed(t / 2 - d)
        }));
      };
      SVGmtable2.prototype.makeVLine = function(x, style, t) {
        var _a = this.getBBox(), h = _a.h, d = _a.d;
        var dt = style === "dotted" ? t / 2 : 0;
        var X = this.fixed(x + t / 2);
        return this.svg("line", this.setLineThickness(t, style, {
          "data-line": "v",
          "class": this.lineClass(style),
          x1: X,
          y1: this.fixed(dt - d),
          x2: X,
          y2: this.fixed(h - dt)
        }));
      };
      SVGmtable2.prototype.makeHLine = function(y, style, t) {
        var w = this.getBBox().w;
        var dt = style === "dotted" ? t / 2 : 0;
        var Y = this.fixed(y - t / 2);
        return this.svg("line", this.setLineThickness(t, style, {
          "data-line": "h",
          "class": this.lineClass(style),
          x1: this.fixed(dt),
          y1: Y,
          x2: this.fixed(w - dt),
          y2: Y
        }));
      };
      SVGmtable2.prototype.setLineThickness = function(t, style, properties) {
        if (t !== 0.07) {
          properties["stroke-thickness"] = this.fixed(t);
          if (style !== "solid") {
            properties["stroke-dasharray"] = (style === "dotted" ? "0," : "") + this.fixed(2 * t);
          }
        }
        return properties;
      };
      SVGmtable2.prototype.handleLabels = function(svg, _parent, dx) {
        if (!this.hasLabels)
          return;
        var labels = this.labels;
        var attributes = this.node.attributes;
        var side = attributes.get("side");
        this.spaceLabels();
        this.isTop ? this.topTable(svg, labels, side) : this.subTable(svg, labels, side, dx);
      };
      SVGmtable2.prototype.spaceLabels = function() {
        var adaptor = this.adaptor;
        var h = this.getBBox().h;
        var L = this.getTableData().L;
        var space = this.getRowHalfSpacing();
        var y = h - this.fLine;
        var current = adaptor.firstChild(this.labels);
        for (var i = 0; i < this.numRows; i++) {
          var row = this.childNodes[i];
          if (row.node.isKind("mlabeledtr")) {
            var cell = row.childNodes[0];
            y -= space[i] + row.H;
            row.placeCell(cell, { x: 0, y, w: L, lSpace: 0, rSpace: 0, lLine: 0, rLine: 0 });
            y -= row.D + space[i + 1] + this.rLines[i];
            current = adaptor.next(current);
          } else {
            y -= space[i] + row.H + row.D + space[i + 1] + this.rLines[i];
          }
        }
      };
      SVGmtable2.prototype.topTable = function(svg, labels, side) {
        var adaptor = this.adaptor;
        var _a = this.getBBox(), h = _a.h, d = _a.d, w = _a.w, L = _a.L, R = _a.R;
        var W = L + (this.pWidth || w) + R;
        var LW = this.getTableData().L;
        var _b = __read(this.getPadAlignShift(side), 3), align = _b[1], shift = _b[2];
        var dx = shift + (align === "right" ? -W : align === "center" ? -W / 2 : 0) + L;
        var matrix = "matrix(1 0 0 -1 0 0)";
        var scale = "scale(".concat(this.jax.fixed(this.font.params.x_height * 1e3 / this.metrics.ex, 2), ")");
        var transform = "translate(0 ".concat(this.fixed(h), ") ").concat(matrix, " ").concat(scale);
        var table = this.svg("svg", {
          "data-table": true,
          preserveAspectRatio: align === "left" ? "xMinYMid" : align === "right" ? "xMaxYMid" : "xMidYMid",
          viewBox: [this.fixed(-dx), this.fixed(-h), 1, this.fixed(h + d)].join(" ")
        }, [
          this.svg("g", { transform: matrix }, adaptor.childNodes(svg))
        ]);
        labels = this.svg("svg", {
          "data-labels": true,
          preserveAspectRatio: side === "left" ? "xMinYMid" : "xMaxYMid",
          viewBox: [side === "left" ? 0 : this.fixed(LW), this.fixed(-h), 1, this.fixed(h + d)].join(" ")
        }, [labels]);
        adaptor.append(svg, this.svg("g", { transform }, [table, labels]));
        this.place(-L, 0, svg);
      };
      SVGmtable2.prototype.subTable = function(svg, labels, side, dx) {
        var adaptor = this.adaptor;
        var _a = this.getBBox(), w = _a.w, L = _a.L, R = _a.R;
        var W = L + (this.pWidth || w) + R;
        var labelW = this.getTableData().L;
        var align = this.getAlignShift()[0];
        var CW = Math.max(W, this.container.getWrapWidth(this.containerI));
        this.place(side === "left" ? (align === "left" ? 0 : align === "right" ? W - CW + dx : (W - CW) / 2 + dx) - L : (align === "left" ? CW : align === "right" ? W + dx : (CW + W) / 2 + dx) - L - labelW, 0, labels);
        adaptor.append(svg, labels);
      };
      SVGmtable2.kind = mtable_js_2.MmlMtable.prototype.kind;
      SVGmtable2.styles = {
        'g[data-mml-node="mtable"] > line[data-line], svg[data-table] > g > line[data-line]': {
          "stroke-width": "70px",
          fill: "none"
        },
        'g[data-mml-node="mtable"] > rect[data-frame], svg[data-table] > g > rect[data-frame]': {
          "stroke-width": "70px",
          fill: "none"
        },
        'g[data-mml-node="mtable"] > .mjx-dashed, svg[data-table] > g > .mjx-dashed': {
          "stroke-dasharray": "140"
        },
        'g[data-mml-node="mtable"] > .mjx-dotted, svg[data-table] > g > .mjx-dotted': {
          "stroke-linecap": "round",
          "stroke-dasharray": "0,140"
        },
        'g[data-mml-node="mtable"] > g > svg': {
          overflow: "visible"
        }
      };
      return SVGmtable2;
    })((0, mtable_js_1.CommonMtableMixin)(Wrapper_js_1.SVGWrapper));
    exports.SVGmtable = SVGmtable;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/mtr.js
var require_mtr3 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/mtr.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    var __read = exports && exports.__read || function(o, n) {
      var m = typeof Symbol === "function" && o[Symbol.iterator];
      if (!m) return o;
      var i = m.call(o), r, ar = [], e;
      try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
      } catch (error) {
        e = { error };
      } finally {
        try {
          if (r && !r.done && (m = i["return"])) m.call(i);
        } finally {
          if (e) throw e.error;
        }
      }
      return ar;
    };
    var __spreadArray = exports && exports.__spreadArray || function(to, from, pack) {
      if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
          if (!ar) ar = Array.prototype.slice.call(from, 0, i);
          ar[i] = from[i];
        }
      }
      return to.concat(ar || Array.prototype.slice.call(from));
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGmlabeledtr = exports.SVGmtr = void 0;
    var Wrapper_js_1 = require_Wrapper3();
    var mtr_js_1 = require_mtr();
    var mtr_js_2 = require_mtr();
    var mtr_js_3 = require_mtr2();
    var SVGmtr = (function(_super) {
      __extends(SVGmtr2, _super);
      function SVGmtr2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGmtr2.prototype.toSVG = function(parent) {
        var svg = this.standardSVGnode(parent);
        this.placeCells(svg);
        this.placeColor();
      };
      SVGmtr2.prototype.placeCells = function(svg) {
        var cSpace = this.parent.getColumnHalfSpacing();
        var cLines = __spreadArray(__spreadArray([this.parent.fLine], __read(this.parent.cLines), false), [this.parent.fLine], false);
        var cWidth = this.parent.getComputedWidths();
        var scale = 1 / this.getBBox().rscale;
        var x = cLines[0];
        for (var i = 0; i < this.numCells; i++) {
          var child = this.getChild(i);
          child.toSVG(svg);
          x += this.placeCell(child, {
            x,
            y: 0,
            lSpace: cSpace[i] * scale,
            rSpace: cSpace[i + 1] * scale,
            w: cWidth[i] * scale,
            lLine: cLines[i] * scale,
            rLine: cLines[i + 1] * scale
          });
        }
      };
      SVGmtr2.prototype.placeCell = function(cell, sizes) {
        var x = sizes.x, y = sizes.y, lSpace = sizes.lSpace, w = sizes.w, rSpace = sizes.rSpace, lLine = sizes.lLine, rLine = sizes.rLine;
        var scale = 1 / this.getBBox().rscale;
        var _a = __read([this.H * scale, this.D * scale], 2), h = _a[0], d = _a[1];
        var _b = __read([this.tSpace * scale, this.bSpace * scale], 2), t = _b[0], b = _b[1];
        var _c = __read(cell.placeCell(x + lSpace, y, w, h, d), 2), dx = _c[0], dy = _c[1];
        var W = lSpace + w + rSpace;
        cell.placeColor(-(dx + lSpace + lLine / 2), -(d + b + dy), W + (lLine + rLine) / 2, h + d + t + b);
        return W + rLine;
      };
      SVGmtr2.prototype.placeColor = function() {
        var scale = 1 / this.getBBox().rscale;
        var adaptor = this.adaptor;
        var child = this.firstChild();
        if (child && adaptor.kind(child) === "rect" && adaptor.getAttribute(child, "data-bgcolor")) {
          var _a = __read([this.tLine / 2 * scale, this.bLine / 2 * scale], 2), TL = _a[0], BL = _a[1];
          var _b = __read([this.tSpace * scale, this.bSpace * scale], 2), TS = _b[0], BS = _b[1];
          var _c = __read([this.H * scale, this.D * scale], 2), H = _c[0], D = _c[1];
          adaptor.setAttribute(child, "y", this.fixed(-(D + BS + BL)));
          adaptor.setAttribute(child, "width", this.fixed(this.parent.getWidth() * scale));
          adaptor.setAttribute(child, "height", this.fixed(TL + TS + H + D + BS + BL));
        }
      };
      SVGmtr2.kind = mtr_js_3.MmlMtr.prototype.kind;
      return SVGmtr2;
    })((0, mtr_js_1.CommonMtrMixin)(Wrapper_js_1.SVGWrapper));
    exports.SVGmtr = SVGmtr;
    var SVGmlabeledtr = (function(_super) {
      __extends(SVGmlabeledtr2, _super);
      function SVGmlabeledtr2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGmlabeledtr2.prototype.toSVG = function(parent) {
        _super.prototype.toSVG.call(this, parent);
        var child = this.childNodes[0];
        if (child) {
          child.toSVG(this.parent.labels);
        }
      };
      SVGmlabeledtr2.kind = mtr_js_3.MmlMlabeledtr.prototype.kind;
      return SVGmlabeledtr2;
    })((0, mtr_js_2.CommonMlabeledtrMixin)(SVGmtr));
    exports.SVGmlabeledtr = SVGmlabeledtr;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/mtd.js
var require_mtd3 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/mtd.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGmtd = void 0;
    var Wrapper_js_1 = require_Wrapper3();
    var mtd_js_1 = require_mtd();
    var mtd_js_2 = require_mtd2();
    var SVGmtd = (function(_super) {
      __extends(SVGmtd2, _super);
      function SVGmtd2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGmtd2.prototype.placeCell = function(x, y, W, H, D) {
        var bbox = this.getBBox();
        var h = Math.max(bbox.h, 0.75);
        var d = Math.max(bbox.d, 0.25);
        var calign = this.node.attributes.get("columnalign");
        var ralign = this.node.attributes.get("rowalign");
        var alignX = this.getAlignX(W, bbox, calign);
        var alignY = this.getAlignY(H, D, h, d, ralign);
        this.place(x + alignX, y + alignY);
        return [alignX, alignY];
      };
      SVGmtd2.prototype.placeColor = function(x, y, W, H) {
        var adaptor = this.adaptor;
        var child = this.firstChild();
        if (child && adaptor.kind(child) === "rect" && adaptor.getAttribute(child, "data-bgcolor")) {
          adaptor.setAttribute(child, "x", this.fixed(x));
          adaptor.setAttribute(child, "y", this.fixed(y));
          adaptor.setAttribute(child, "width", this.fixed(W));
          adaptor.setAttribute(child, "height", this.fixed(H));
        }
      };
      SVGmtd2.kind = mtd_js_2.MmlMtd.prototype.kind;
      return SVGmtd2;
    })((0, mtd_js_1.CommonMtdMixin)(Wrapper_js_1.SVGWrapper));
    exports.SVGmtd = SVGmtd;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/maction.js
var require_maction3 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/maction.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGmaction = void 0;
    var Wrapper_js_1 = require_Wrapper3();
    var maction_js_1 = require_maction();
    var maction_js_2 = require_maction();
    var maction_js_3 = require_maction2();
    var SVGmaction = (function(_super) {
      __extends(SVGmaction2, _super);
      function SVGmaction2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGmaction2.prototype.toSVG = function(parent) {
        var svg = this.standardSVGnode(parent);
        var child = this.selected;
        var _a = child.getOuterBBox(), h = _a.h, d = _a.d, w = _a.w;
        this.adaptor.append(this.element, this.svg("rect", {
          width: this.fixed(w),
          height: this.fixed(h + d),
          y: this.fixed(-d),
          fill: "none",
          "pointer-events": "all"
        }));
        child.toSVG(svg);
        var bbox = child.getOuterBBox();
        if (child.element) {
          child.place(bbox.L * bbox.rscale, 0);
        }
        this.action(this, this.data);
      };
      SVGmaction2.prototype.setEventHandler = function(type, handler) {
        this.element.addEventListener(type, handler);
      };
      SVGmaction2.kind = maction_js_3.MmlMaction.prototype.kind;
      SVGmaction2.styles = {
        '[jax="SVG"] mjx-tool': {
          display: "inline-block",
          position: "relative",
          width: 0,
          height: 0
        },
        '[jax="SVG"] mjx-tool > mjx-tip': {
          position: "absolute",
          top: 0,
          left: 0
        },
        "mjx-tool > mjx-tip": {
          display: "inline-block",
          padding: ".2em",
          border: "1px solid #888",
          "font-size": "70%",
          "background-color": "#F8F8F8",
          color: "black",
          "box-shadow": "2px 2px 5px #AAAAAA"
        },
        'g[data-mml-node="maction"][data-toggle]': {
          cursor: "pointer"
        },
        "mjx-status": {
          display: "block",
          position: "fixed",
          left: "1em",
          bottom: "1em",
          "min-width": "25%",
          padding: ".2em .4em",
          border: "1px solid #888",
          "font-size": "90%",
          "background-color": "#F8F8F8",
          color: "black"
        }
      };
      SVGmaction2.actions = /* @__PURE__ */ new Map([
        ["toggle", [function(node, _data) {
          node.adaptor.setAttribute(node.element, "data-toggle", node.node.attributes.get("selection"));
          var math = node.factory.jax.math;
          var document = node.factory.jax.document;
          var mml = node.node;
          node.setEventHandler("click", function(event) {
            if (!math.end.node) {
              math.start.node = math.end.node = math.typesetRoot;
              math.start.n = math.end.n = 0;
            }
            mml.nextToggleSelection();
            math.rerender(document);
            event.stopPropagation();
          });
        }, {}]],
        ["tooltip", [function(node, data) {
          var tip = node.childNodes[1];
          if (!tip)
            return;
          var rect = node.firstChild();
          if (tip.node.isKind("mtext")) {
            var text = tip.node.getText();
            node.adaptor.insert(node.svg("title", {}, [node.text(text)]), rect);
          } else {
            var adaptor_1 = node.adaptor;
            var container_1 = node.jax.container;
            var math = node.node.factory.create("math", {}, [node.childNodes[1].node]);
            var tool_1 = node.html("mjx-tool", {}, [node.html("mjx-tip")]);
            var hidden_1 = adaptor_1.append(rect, node.svg("foreignObject", { style: { display: "none" } }, [tool_1]));
            node.jax.processMath(math, adaptor_1.firstChild(tool_1));
            node.childNodes[1].node.parent = node.node;
            node.setEventHandler("mouseover", function(event) {
              data.stopTimers(node, data);
              data.hoverTimer.set(node, setTimeout(function() {
                adaptor_1.setStyle(tool_1, "left", "0");
                adaptor_1.setStyle(tool_1, "top", "0");
                adaptor_1.append(container_1, tool_1);
                var tbox = adaptor_1.nodeBBox(tool_1);
                var nbox = adaptor_1.nodeBBox(node.element);
                var dx = (nbox.right - tbox.left) / node.metrics.em + node.dx;
                var dy = (nbox.bottom - tbox.bottom) / node.metrics.em + node.dy;
                adaptor_1.setStyle(tool_1, "left", node.px(dx));
                adaptor_1.setStyle(tool_1, "top", node.px(dy));
              }, data.postDelay));
              event.stopPropagation();
            });
            node.setEventHandler("mouseout", function(event) {
              data.stopTimers(node, data);
              var timer = setTimeout(function() {
                return adaptor_1.append(hidden_1, tool_1);
              }, data.clearDelay);
              data.clearTimer.set(node, timer);
              event.stopPropagation();
            });
          }
        }, maction_js_2.TooltipData]],
        ["statusline", [function(node, data) {
          var tip = node.childNodes[1];
          if (!tip)
            return;
          if (tip.node.isKind("mtext")) {
            var adaptor_2 = node.adaptor;
            var text_1 = tip.node.getText();
            adaptor_2.setAttribute(node.element, "data-statusline", text_1);
            node.setEventHandler("mouseover", function(event) {
              if (data.status === null) {
                var body = adaptor_2.body(adaptor_2.document);
                data.status = adaptor_2.append(body, node.html("mjx-status", {}, [node.text(text_1)]));
              }
              event.stopPropagation();
            });
            node.setEventHandler("mouseout", function(event) {
              if (data.status) {
                adaptor_2.remove(data.status);
                data.status = null;
              }
              event.stopPropagation();
            });
          }
        }, {
          status: null
        }]]
      ]);
      return SVGmaction2;
    })((0, maction_js_1.CommonMactionMixin)(Wrapper_js_1.SVGWrapper));
    exports.SVGmaction = SVGmaction;
  }
});

// node_modules/mathjax-full/js/output/svg/Notation.js
var require_Notation2 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Notation.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    }) : function(o, v) {
      o["default"] = v;
    });
    var __importStar = exports && exports.__importStar || function(mod) {
      if (mod && mod.__esModule) return mod;
      var result = {};
      if (mod != null) {
        for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
      }
      __setModuleDefault(result, mod);
      return result;
    };
    var __exportStar = exports && exports.__exportStar || function(m, exports2) {
      for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p)) __createBinding(exports2, m, p);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Arrow = exports.DiagonalArrow = exports.DiagonalStrike = exports.Border2 = exports.Border = exports.RenderLine = exports.lineOffset = exports.lineData = exports.computeLineData = void 0;
    var Notation = __importStar(require_Notation());
    __exportStar(require_Notation(), exports);
    exports.computeLineData = {
      top: function(h, _d, w, t) {
        return [0, h - t, w, h - t];
      },
      right: function(h, d, w, t) {
        return [w - t, -d, w - t, h];
      },
      bottom: function(_h, d, w, t) {
        return [0, t - d, w, t - d];
      },
      left: function(h, d, _w, t) {
        return [t, -d, t, h];
      },
      vertical: function(h, d, w, _t) {
        return [w / 2, h, w / 2, -d];
      },
      horizontal: function(h, d, w, _t) {
        return [0, (h - d) / 2, w, (h - d) / 2];
      },
      up: function(h, d, w, t) {
        return [t, t - d, w - t, h - t];
      },
      down: function(h, d, w, t) {
        return [t, h - t, w - t, t - d];
      }
    };
    var lineData = function(node, kind, offset) {
      if (offset === void 0) {
        offset = "";
      }
      var _a = node.getBBox(), h = _a.h, d = _a.d, w = _a.w;
      var t = node.thickness / 2;
      return (0, exports.lineOffset)(exports.computeLineData[kind](h, d, w, t), node, offset);
    };
    exports.lineData = lineData;
    var lineOffset = function(data, node, offset) {
      if (offset) {
        var d = node.getOffset(offset);
        if (d) {
          if (offset === "X") {
            data[0] -= d;
            data[2] -= d;
          } else {
            data[1] -= d;
            data[3] -= d;
          }
        }
      }
      return data;
    };
    exports.lineOffset = lineOffset;
    var RenderLine = function(line, offset) {
      if (offset === void 0) {
        offset = "";
      }
      return (function(node, _child) {
        var L = node.line((0, exports.lineData)(node, line, offset));
        node.adaptor.append(node.element, L);
      });
    };
    exports.RenderLine = RenderLine;
    var Border = function(side) {
      return Notation.CommonBorder(function(node, _child) {
        node.adaptor.append(node.element, node.line((0, exports.lineData)(node, side)));
      })(side);
    };
    exports.Border = Border;
    var Border2 = function(name, side1, side2) {
      return Notation.CommonBorder2(function(node, _child) {
        node.adaptor.append(node.element, node.line((0, exports.lineData)(node, side1)));
        node.adaptor.append(node.element, node.line((0, exports.lineData)(node, side2)));
      })(name, side1, side2);
    };
    exports.Border2 = Border2;
    var DiagonalStrike = function(name) {
      return Notation.CommonDiagonalStrike(function(_cname) {
        return function(node, _child) {
          node.adaptor.append(node.element, node.line((0, exports.lineData)(node, name)));
        };
      })(name);
    };
    exports.DiagonalStrike = DiagonalStrike;
    var DiagonalArrow = function(name) {
      return Notation.CommonDiagonalArrow(function(node, arrow) {
        node.adaptor.append(node.element, arrow);
      })(name);
    };
    exports.DiagonalArrow = DiagonalArrow;
    var Arrow = function(name) {
      return Notation.CommonArrow(function(node, arrow) {
        node.adaptor.append(node.element, arrow);
      })(name);
    };
    exports.Arrow = Arrow;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/menclose.js
var require_menclose3 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/menclose.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __setModuleDefault = exports && exports.__setModuleDefault || (Object.create ? (function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    }) : function(o, v) {
      o["default"] = v;
    });
    var __importStar = exports && exports.__importStar || function(mod) {
      if (mod && mod.__esModule) return mod;
      var result = {};
      if (mod != null) {
        for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
      }
      __setModuleDefault(result, mod);
      return result;
    };
    var __values = exports && exports.__values || function(o) {
      var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
      if (m) return m.call(o);
      if (o && typeof o.length === "number") return {
        next: function() {
          if (o && i >= o.length) o = void 0;
          return { value: o && o[i++], done: !o };
        }
      };
      throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
    };
    var __read = exports && exports.__read || function(o, n) {
      var m = typeof Symbol === "function" && o[Symbol.iterator];
      if (!m) return o;
      var i = m.call(o), r, ar = [], e;
      try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
      } catch (error) {
        e = { error };
      } finally {
        try {
          if (r && !r.done && (m = i["return"])) m.call(i);
        } finally {
          if (e) throw e.error;
        }
      }
      return ar;
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGmenclose = void 0;
    var Wrapper_js_1 = require_Wrapper3();
    var menclose_js_1 = require_menclose();
    var Notation = __importStar(require_Notation2());
    var menclose_js_2 = require_menclose2();
    var SVGmenclose = (function(_super) {
      __extends(SVGmenclose2, _super);
      function SVGmenclose2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGmenclose2.prototype.toSVG = function(parent) {
        var e_1, _a;
        var svg = this.standardSVGnode(parent);
        var left = this.getBBoxExtenders()[3];
        var def = {};
        if (left > 0) {
          def.transform = "translate(" + this.fixed(left) + ", 0)";
        }
        var block = this.adaptor.append(svg, this.svg("g", def));
        if (this.renderChild) {
          this.renderChild(this, block);
        } else {
          this.childNodes[0].toSVG(block);
        }
        try {
          for (var _b = __values(Object.keys(this.notations)), _c = _b.next(); !_c.done; _c = _b.next()) {
            var name_1 = _c.value;
            var notation = this.notations[name_1];
            !notation.renderChild && notation.renderer(this, svg);
          }
        } catch (e_1_1) {
          e_1 = { error: e_1_1 };
        } finally {
          try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
          } finally {
            if (e_1) throw e_1.error;
          }
        }
      };
      SVGmenclose2.prototype.arrow = function(W, a, double, offset, dist) {
        if (offset === void 0) {
          offset = "";
        }
        if (dist === void 0) {
          dist = 0;
        }
        var _a = this.getBBox(), w = _a.w, h = _a.h, d = _a.d;
        var dw = (W - w) / 2;
        var m = (h - d) / 2;
        var t = this.thickness;
        var t2 = t / 2;
        var _b = __read([t * this.arrowhead.x, t * this.arrowhead.y, t * this.arrowhead.dx], 3), x = _b[0], y = _b[1], dx = _b[2];
        var arrow = double ? this.fill("M", w + dw, m, "l", -(x + dx), y, "l", dx, t2 - y, "L", x - dw, m + t2, "l", dx, y - t2, "l", -(x + dx), -y, "l", x + dx, -y, "l", -dx, y - t2, "L", w + dw - x, m - t2, "l", -dx, t2 - y, "Z") : this.fill("M", w + dw, m, "l", -(x + dx), y, "l", dx, t2 - y, "L", -dw, m + t2, "l", 0, -t, "L", w + dw - x, m - t2, "l", -dx, t2 - y, "Z");
        var transform = [];
        if (dist) {
          transform.push(offset === "X" ? "translate(".concat(this.fixed(-dist), " 0)") : "translate(0 ".concat(this.fixed(dist), ")"));
        }
        if (a) {
          var A = this.jax.fixed(-a * 180 / Math.PI);
          transform.push("rotate(".concat(A, " ").concat(this.fixed(w / 2), " ").concat(this.fixed(m), ")"));
        }
        if (transform.length) {
          this.adaptor.setAttribute(arrow, "transform", transform.join(" "));
        }
        return arrow;
      };
      SVGmenclose2.prototype.line = function(pq) {
        var _a = __read(pq, 4), x1 = _a[0], y1 = _a[1], x2 = _a[2], y2 = _a[3];
        return this.svg("line", {
          x1: this.fixed(x1),
          y1: this.fixed(y1),
          x2: this.fixed(x2),
          y2: this.fixed(y2),
          "stroke-width": this.fixed(this.thickness)
        });
      };
      SVGmenclose2.prototype.box = function(w, h, d, r) {
        if (r === void 0) {
          r = 0;
        }
        var t = this.thickness;
        var def = {
          x: this.fixed(t / 2),
          y: this.fixed(t / 2 - d),
          width: this.fixed(w - t),
          height: this.fixed(h + d - t),
          fill: "none",
          "stroke-width": this.fixed(t)
        };
        if (r) {
          def.rx = this.fixed(r);
        }
        return this.svg("rect", def);
      };
      SVGmenclose2.prototype.ellipse = function(w, h, d) {
        var t = this.thickness;
        return this.svg("ellipse", {
          rx: this.fixed((w - t) / 2),
          ry: this.fixed((h + d - t) / 2),
          cx: this.fixed(w / 2),
          cy: this.fixed((h - d) / 2),
          "fill": "none",
          "stroke-width": this.fixed(t)
        });
      };
      SVGmenclose2.prototype.path = function(join) {
        var _this = this;
        var P = [];
        for (var _i = 1; _i < arguments.length; _i++) {
          P[_i - 1] = arguments[_i];
        }
        return this.svg("path", {
          d: P.map(function(x) {
            return typeof x === "string" ? x : _this.fixed(x);
          }).join(" "),
          style: { "stroke-width": this.fixed(this.thickness) },
          "stroke-linecap": "round",
          "stroke-linejoin": join,
          fill: "none"
        });
      };
      SVGmenclose2.prototype.fill = function() {
        var _this = this;
        var P = [];
        for (var _i = 0; _i < arguments.length; _i++) {
          P[_i] = arguments[_i];
        }
        return this.svg("path", {
          d: P.map(function(x) {
            return typeof x === "string" ? x : _this.fixed(x);
          }).join(" ")
        });
      };
      SVGmenclose2.kind = menclose_js_2.MmlMenclose.prototype.kind;
      SVGmenclose2.notations = new Map([
        Notation.Border("top"),
        Notation.Border("right"),
        Notation.Border("bottom"),
        Notation.Border("left"),
        Notation.Border2("actuarial", "top", "right"),
        Notation.Border2("madruwb", "bottom", "right"),
        Notation.DiagonalStrike("up"),
        Notation.DiagonalStrike("down"),
        ["horizontalstrike", {
          renderer: Notation.RenderLine("horizontal", "Y"),
          bbox: function(node) {
            return [0, node.padding, 0, node.padding];
          }
        }],
        ["verticalstrike", {
          renderer: Notation.RenderLine("vertical", "X"),
          bbox: function(node) {
            return [node.padding, 0, node.padding, 0];
          }
        }],
        ["box", {
          renderer: function(node, _child) {
            var _a = node.getBBox(), w = _a.w, h = _a.h, d = _a.d;
            node.adaptor.append(node.element, node.box(w, h, d));
          },
          bbox: Notation.fullBBox,
          border: Notation.fullBorder,
          remove: "left right top bottom"
        }],
        ["roundedbox", {
          renderer: function(node, _child) {
            var _a = node.getBBox(), w = _a.w, h = _a.h, d = _a.d;
            var r = node.thickness + node.padding;
            node.adaptor.append(node.element, node.box(w, h, d, r));
          },
          bbox: Notation.fullBBox
        }],
        ["circle", {
          renderer: function(node, _child) {
            var _a = node.getBBox(), w = _a.w, h = _a.h, d = _a.d;
            node.adaptor.append(node.element, node.ellipse(w, h, d));
          },
          bbox: Notation.fullBBox
        }],
        ["phasorangle", {
          renderer: function(node, _child) {
            var _a = node.getBBox(), w = _a.w, h = _a.h, d = _a.d;
            var a = node.getArgMod(1.75 * node.padding, h + d)[0];
            var t = node.thickness / 2;
            var HD = h + d;
            var cos = Math.cos(a);
            node.adaptor.append(node.element, node.path("mitre", "M", w, t - d, "L", t + cos * t, t - d, "L", cos * HD + t, HD - d - t));
          },
          bbox: function(node) {
            var p = node.padding / 2;
            var t = node.thickness;
            return [2 * p, p, p + t, 3 * p + t];
          },
          border: function(node) {
            return [0, 0, node.thickness, 0];
          },
          remove: "bottom"
        }],
        Notation.Arrow("up"),
        Notation.Arrow("down"),
        Notation.Arrow("left"),
        Notation.Arrow("right"),
        Notation.Arrow("updown"),
        Notation.Arrow("leftright"),
        Notation.DiagonalArrow("updiagonal"),
        Notation.DiagonalArrow("northeast"),
        Notation.DiagonalArrow("southeast"),
        Notation.DiagonalArrow("northwest"),
        Notation.DiagonalArrow("southwest"),
        Notation.DiagonalArrow("northeastsouthwest"),
        Notation.DiagonalArrow("northwestsoutheast"),
        ["longdiv", {
          renderer: function(node, _child) {
            var _a = node.getBBox(), w = _a.w, h = _a.h, d = _a.d;
            var t = node.thickness / 2;
            var p = node.padding;
            node.adaptor.append(node.element, node.path("round", "M", t, t - d, "a", p - t / 2, (h + d) / 2 - 4 * t, 0, "0,1", 0, h + d - 2 * t, "L", w - t, h - t));
          },
          bbox: function(node) {
            var p = node.padding;
            var t = node.thickness;
            return [p + t, p, p, 2 * p + t / 2];
          }
        }],
        ["radical", {
          renderer: function(node, child) {
            node.msqrt.toSVG(child);
            var left = node.sqrtTRBL()[3];
            node.place(-left, 0, child);
          },
          init: function(node) {
            node.msqrt = node.createMsqrt(node.childNodes[0]);
          },
          bbox: function(node) {
            return node.sqrtTRBL();
          },
          renderChild: true
        }]
      ]);
      return SVGmenclose2;
    })((0, menclose_js_1.CommonMencloseMixin)(Wrapper_js_1.SVGWrapper));
    exports.SVGmenclose = SVGmenclose;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/semantics.js
var require_semantics3 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/semantics.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGxml = exports.SVGannotationXML = exports.SVGannotation = exports.SVGsemantics = void 0;
    var Wrapper_js_1 = require_Wrapper3();
    var semantics_js_1 = require_semantics();
    var semantics_js_2 = require_semantics2();
    var MmlNode_js_1 = require_MmlNode();
    var SVGsemantics = (function(_super) {
      __extends(SVGsemantics2, _super);
      function SVGsemantics2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGsemantics2.prototype.toSVG = function(parent) {
        var svg = this.standardSVGnode(parent);
        if (this.childNodes.length) {
          this.childNodes[0].toSVG(svg);
        }
      };
      SVGsemantics2.kind = semantics_js_2.MmlSemantics.prototype.kind;
      return SVGsemantics2;
    })((0, semantics_js_1.CommonSemanticsMixin)(Wrapper_js_1.SVGWrapper));
    exports.SVGsemantics = SVGsemantics;
    var SVGannotation = (function(_super) {
      __extends(SVGannotation2, _super);
      function SVGannotation2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGannotation2.prototype.toSVG = function(parent) {
        _super.prototype.toSVG.call(this, parent);
      };
      SVGannotation2.prototype.computeBBox = function() {
        return this.bbox;
      };
      SVGannotation2.kind = semantics_js_2.MmlAnnotation.prototype.kind;
      return SVGannotation2;
    })(Wrapper_js_1.SVGWrapper);
    exports.SVGannotation = SVGannotation;
    var SVGannotationXML = (function(_super) {
      __extends(SVGannotationXML2, _super);
      function SVGannotationXML2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGannotationXML2.kind = semantics_js_2.MmlAnnotationXML.prototype.kind;
      SVGannotationXML2.styles = {
        "foreignObject[data-mjx-xml]": {
          "font-family": "initial",
          "line-height": "normal",
          overflow: "visible"
        }
      };
      return SVGannotationXML2;
    })(Wrapper_js_1.SVGWrapper);
    exports.SVGannotationXML = SVGannotationXML;
    var SVGxml = (function(_super) {
      __extends(SVGxml2, _super);
      function SVGxml2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGxml2.prototype.toSVG = function(parent) {
        var xml = this.adaptor.clone(this.node.getXML());
        var em = this.jax.math.metrics.em * this.jax.math.metrics.scale;
        var scale = this.fixed(1 / em);
        var _a = this.getBBox(), w = _a.w, h = _a.h, d = _a.d;
        this.element = this.adaptor.append(parent, this.svg("foreignObject", {
          "data-mjx-xml": true,
          y: this.jax.fixed(-h * em) + "px",
          width: this.jax.fixed(w * em) + "px",
          height: this.jax.fixed((h + d) * em) + "px",
          transform: "scale(".concat(scale, ") matrix(1 0 0 -1 0 0)")
        }, [xml]));
      };
      SVGxml2.prototype.computeBBox = function(bbox, _recompute) {
        if (_recompute === void 0) {
          _recompute = false;
        }
        var _a = this.jax.measureXMLnode(this.node.getXML()), w = _a.w, h = _a.h, d = _a.d;
        bbox.w = w;
        bbox.h = h;
        bbox.d = d;
      };
      SVGxml2.prototype.getStyles = function() {
      };
      SVGxml2.prototype.getScale = function() {
      };
      SVGxml2.prototype.getVariant = function() {
      };
      SVGxml2.kind = MmlNode_js_1.XMLNode.prototype.kind;
      SVGxml2.autoStyle = false;
      return SVGxml2;
    })(Wrapper_js_1.SVGWrapper);
    exports.SVGxml = SVGxml;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/mglyph.js
var require_mglyph3 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/mglyph.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGmglyph = void 0;
    var Wrapper_js_1 = require_Wrapper3();
    var mglyph_js_1 = require_mglyph();
    var mglyph_js_2 = require_mglyph2();
    var SVGmglyph = (function(_super) {
      __extends(SVGmglyph2, _super);
      function SVGmglyph2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGmglyph2.prototype.toSVG = function(parent) {
        var svg = this.standardSVGnode(parent);
        if (this.charWrapper) {
          this.charWrapper.toSVG(svg);
          return;
        }
        var _a = this.node.attributes.getList("src", "alt"), src = _a.src, alt = _a.alt;
        var h = this.fixed(this.height);
        var w = this.fixed(this.width);
        var y = this.fixed(this.height + (this.valign || 0));
        var properties = {
          width: w,
          height: h,
          transform: "translate(0 " + y + ") matrix(1 0 0 -1 0 0)",
          preserveAspectRatio: "none",
          "aria-label": alt,
          href: src
        };
        var img = this.svg("image", properties);
        this.adaptor.append(svg, img);
      };
      SVGmglyph2.kind = mglyph_js_2.MmlMglyph.prototype.kind;
      return SVGmglyph2;
    })((0, mglyph_js_1.CommonMglyphMixin)(Wrapper_js_1.SVGWrapper));
    exports.SVGmglyph = SVGmglyph;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/TeXAtom.js
var require_TeXAtom3 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/TeXAtom.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGTeXAtom = void 0;
    var Wrapper_js_1 = require_Wrapper3();
    var TeXAtom_js_1 = require_TeXAtom();
    var TeXAtom_js_2 = require_TeXAtom2();
    var MmlNode_js_1 = require_MmlNode();
    var SVGTeXAtom = (function(_super) {
      __extends(SVGTeXAtom2, _super);
      function SVGTeXAtom2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGTeXAtom2.prototype.toSVG = function(parent) {
        _super.prototype.toSVG.call(this, parent);
        this.adaptor.setAttribute(this.element, "data-mjx-texclass", MmlNode_js_1.TEXCLASSNAMES[this.node.texClass]);
        if (this.node.texClass === MmlNode_js_1.TEXCLASS.VCENTER) {
          var bbox = this.childNodes[0].getBBox();
          var h = bbox.h, d = bbox.d;
          var a = this.font.params.axis_height;
          var dh = (h + d) / 2 + a - h;
          var translate = "translate(0 " + this.fixed(dh) + ")";
          this.adaptor.setAttribute(this.element, "transform", translate);
        }
      };
      SVGTeXAtom2.kind = TeXAtom_js_2.TeXAtom.prototype.kind;
      return SVGTeXAtom2;
    })((0, TeXAtom_js_1.CommonTeXAtomMixin)(Wrapper_js_1.SVGWrapper));
    exports.SVGTeXAtom = SVGTeXAtom;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers/TextNode.js
var require_TextNode2 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers/TextNode.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    var __values = exports && exports.__values || function(o) {
      var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
      if (m) return m.call(o);
      if (o && typeof o.length === "number") return {
        next: function() {
          if (o && i >= o.length) o = void 0;
          return { value: o && o[i++], done: !o };
        }
      };
      throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGTextNode = void 0;
    var MmlNode_js_1 = require_MmlNode();
    var Wrapper_js_1 = require_Wrapper3();
    var TextNode_js_1 = require_TextNode();
    var SVGTextNode = (function(_super) {
      __extends(SVGTextNode2, _super);
      function SVGTextNode2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      SVGTextNode2.prototype.toSVG = function(parent) {
        var e_1, _a;
        var text = this.node.getText();
        var variant = this.parent.variant;
        if (text.length === 0)
          return;
        if (variant === "-explicitFont") {
          this.element = this.adaptor.append(parent, this.jax.unknownText(text, variant));
        } else {
          var chars = this.remappedText(text, variant);
          if (this.parent.childNodes.length > 1) {
            parent = this.element = this.adaptor.append(parent, this.svg("g", { "data-mml-node": "text" }));
          }
          var x = 0;
          try {
            for (var chars_1 = __values(chars), chars_1_1 = chars_1.next(); !chars_1_1.done; chars_1_1 = chars_1.next()) {
              var n = chars_1_1.value;
              x += this.placeChar(n, x, 0, parent, variant);
            }
          } catch (e_1_1) {
            e_1 = { error: e_1_1 };
          } finally {
            try {
              if (chars_1_1 && !chars_1_1.done && (_a = chars_1.return)) _a.call(chars_1);
            } finally {
              if (e_1) throw e_1.error;
            }
          }
        }
      };
      SVGTextNode2.kind = MmlNode_js_1.TextNode.prototype.kind;
      SVGTextNode2.styles = {
        'mjx-container[jax="SVG"] path[data-c], mjx-container[jax="SVG"] use[data-c]': {
          "stroke-width": 3
        }
      };
      return SVGTextNode2;
    })((0, TextNode_js_1.CommonTextNodeMixin)(Wrapper_js_1.SVGWrapper));
    exports.SVGTextNode = SVGTextNode;
  }
});

// node_modules/mathjax-full/js/output/svg/Wrappers.js
var require_Wrappers = __commonJS({
  "node_modules/mathjax-full/js/output/svg/Wrappers.js"(exports) {
    "use strict";
    var _a;
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGWrappers = void 0;
    var Wrapper_js_1 = require_Wrapper3();
    var math_js_1 = require_math3();
    var mrow_js_1 = require_mrow3();
    var mi_js_1 = require_mi3();
    var mo_js_1 = require_mo3();
    var mn_js_1 = require_mn3();
    var ms_js_1 = require_ms3();
    var mtext_js_1 = require_mtext3();
    var merror_js_1 = require_merror2();
    var mspace_js_1 = require_mspace3();
    var mpadded_js_1 = require_mpadded3();
    var mphantom_js_1 = require_mphantom2();
    var mfrac_js_1 = require_mfrac3();
    var msqrt_js_1 = require_msqrt3();
    var mroot_js_1 = require_mroot3();
    var mfenced_js_1 = require_mfenced3();
    var msubsup_js_1 = require_msubsup3();
    var munderover_js_1 = require_munderover3();
    var mmultiscripts_js_1 = require_mmultiscripts3();
    var mtable_js_1 = require_mtable3();
    var mtr_js_1 = require_mtr3();
    var mtd_js_1 = require_mtd3();
    var maction_js_1 = require_maction3();
    var menclose_js_1 = require_menclose3();
    var semantics_js_1 = require_semantics3();
    var mglyph_js_1 = require_mglyph3();
    var TeXAtom_js_1 = require_TeXAtom3();
    var TextNode_js_1 = require_TextNode2();
    exports.SVGWrappers = (_a = {}, _a[math_js_1.SVGmath.kind] = math_js_1.SVGmath, _a[mrow_js_1.SVGmrow.kind] = mrow_js_1.SVGmrow, _a[mrow_js_1.SVGinferredMrow.kind] = mrow_js_1.SVGinferredMrow, _a[mi_js_1.SVGmi.kind] = mi_js_1.SVGmi, _a[mo_js_1.SVGmo.kind] = mo_js_1.SVGmo, _a[mn_js_1.SVGmn.kind] = mn_js_1.SVGmn, _a[ms_js_1.SVGms.kind] = ms_js_1.SVGms, _a[mtext_js_1.SVGmtext.kind] = mtext_js_1.SVGmtext, _a[merror_js_1.SVGmerror.kind] = merror_js_1.SVGmerror, _a[mspace_js_1.SVGmspace.kind] = mspace_js_1.SVGmspace, _a[mpadded_js_1.SVGmpadded.kind] = mpadded_js_1.SVGmpadded, _a[mphantom_js_1.SVGmphantom.kind] = mphantom_js_1.SVGmphantom, _a[mfrac_js_1.SVGmfrac.kind] = mfrac_js_1.SVGmfrac, _a[msqrt_js_1.SVGmsqrt.kind] = msqrt_js_1.SVGmsqrt, _a[mroot_js_1.SVGmroot.kind] = mroot_js_1.SVGmroot, _a[mfenced_js_1.SVGmfenced.kind] = mfenced_js_1.SVGmfenced, _a[msubsup_js_1.SVGmsub.kind] = msubsup_js_1.SVGmsub, _a[msubsup_js_1.SVGmsup.kind] = msubsup_js_1.SVGmsup, _a[msubsup_js_1.SVGmsubsup.kind] = msubsup_js_1.SVGmsubsup, _a[munderover_js_1.SVGmunder.kind] = munderover_js_1.SVGmunder, _a[munderover_js_1.SVGmover.kind] = munderover_js_1.SVGmover, _a[munderover_js_1.SVGmunderover.kind] = munderover_js_1.SVGmunderover, _a[mmultiscripts_js_1.SVGmmultiscripts.kind] = mmultiscripts_js_1.SVGmmultiscripts, _a[mtable_js_1.SVGmtable.kind] = mtable_js_1.SVGmtable, _a[mtr_js_1.SVGmtr.kind] = mtr_js_1.SVGmtr, _a[mtr_js_1.SVGmlabeledtr.kind] = mtr_js_1.SVGmlabeledtr, _a[mtd_js_1.SVGmtd.kind] = mtd_js_1.SVGmtd, _a[maction_js_1.SVGmaction.kind] = maction_js_1.SVGmaction, _a[menclose_js_1.SVGmenclose.kind] = menclose_js_1.SVGmenclose, _a[semantics_js_1.SVGsemantics.kind] = semantics_js_1.SVGsemantics, _a[semantics_js_1.SVGannotation.kind] = semantics_js_1.SVGannotation, _a[semantics_js_1.SVGannotationXML.kind] = semantics_js_1.SVGannotationXML, _a[semantics_js_1.SVGxml.kind] = semantics_js_1.SVGxml, _a[mglyph_js_1.SVGmglyph.kind] = mglyph_js_1.SVGmglyph, _a[TeXAtom_js_1.SVGTeXAtom.kind] = TeXAtom_js_1.SVGTeXAtom, _a[TextNode_js_1.SVGTextNode.kind] = TextNode_js_1.SVGTextNode, _a[Wrapper_js_1.SVGWrapper.kind] = Wrapper_js_1.SVGWrapper, _a);
  }
});

// node_modules/mathjax-full/js/output/svg/WrapperFactory.js
var require_WrapperFactory3 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/WrapperFactory.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVGWrapperFactory = void 0;
    var WrapperFactory_js_1 = require_WrapperFactory2();
    var Wrappers_js_1 = require_Wrappers();
    var SVGWrapperFactory = (function(_super) {
      __extends(SVGWrapperFactory2, _super);
      function SVGWrapperFactory2() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.jax = null;
        return _this;
      }
      SVGWrapperFactory2.defaultNodes = Wrappers_js_1.SVGWrappers;
      return SVGWrapperFactory2;
    })(WrapperFactory_js_1.CommonWrapperFactory);
    exports.SVGWrapperFactory = SVGWrapperFactory;
  }
});

// node_modules/mathjax-full/js/output/common/fonts/tex.js
var require_tex = __commonJS({
  "node_modules/mathjax-full/js/output/common/fonts/tex.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    var __assign = exports && exports.__assign || function() {
      __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
          s = arguments[i];
          for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
            t[p] = s[p];
        }
        return t;
      };
      return __assign.apply(this, arguments);
    };
    var __read = exports && exports.__read || function(o, n) {
      var m = typeof Symbol === "function" && o[Symbol.iterator];
      if (!m) return o;
      var i = m.call(o), r, ar = [], e;
      try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
      } catch (error) {
        e = { error };
      } finally {
        try {
          if (r && !r.done && (m = i["return"])) m.call(i);
        } finally {
          if (e) throw e.error;
        }
      }
      return ar;
    };
    var __spreadArray = exports && exports.__spreadArray || function(to, from, pack) {
      if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
          if (!ar) ar = Array.prototype.slice.call(from, 0, i);
          ar[i] = from[i];
        }
      }
      return to.concat(ar || Array.prototype.slice.call(from));
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CommonTeXFontMixin = void 0;
    function CommonTeXFontMixin(Base) {
      var _a;
      return _a = (function(_super) {
        __extends(class_1, _super);
        function class_1() {
          return _super !== null && _super.apply(this, arguments) || this;
        }
        class_1.prototype.getDelimiterData = function(n) {
          return this.getChar("-smallop", n) || this.getChar("-size4", n);
        };
        return class_1;
      })(Base), _a.NAME = "TeX", _a.defaultVariants = __spreadArray(__spreadArray([], __read(Base.defaultVariants), false), [
        ["-smallop", "normal"],
        ["-largeop", "normal"],
        ["-size3", "normal"],
        ["-size4", "normal"],
        ["-tex-calligraphic", "italic"],
        ["-tex-bold-calligraphic", "bold-italic"],
        ["-tex-oldstyle", "normal"],
        ["-tex-bold-oldstyle", "bold"],
        ["-tex-mathit", "italic"],
        ["-tex-variant", "normal"]
      ], false), _a.defaultCssFonts = __assign(__assign({}, Base.defaultCssFonts), { "-smallop": ["serif", false, false], "-largeop": ["serif", false, false], "-size3": ["serif", false, false], "-size4": ["serif", false, false], "-tex-calligraphic": ["cursive", true, false], "-tex-bold-calligraphic": ["cursive", true, true], "-tex-oldstyle": ["serif", false, false], "-tex-bold-oldstyle": ["serif", false, true], "-tex-mathit": ["serif", true, false] }), _a.defaultSizeVariants = ["normal", "-smallop", "-largeop", "-size3", "-size4", "-tex-variant"], _a.defaultStretchVariants = ["-size4"], _a;
    }
    exports.CommonTeXFontMixin = CommonTeXFontMixin;
  }
});

// node_modules/mathjax-full/js/output/svg/fonts/tex/normal.js
var require_normal2 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/fonts/tex/normal.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.normal = void 0;
    var FontData_js_1 = require_FontData2();
    var normal_js_1 = require_normal();
    exports.normal = (0, FontData_js_1.AddPaths)(normal_js_1.normal, Object.assign({}, require_normal_0(), require_normal_1(), require_normal_2(), require_normal_3()), {
      8243: "′′",
      8244: "′′′",
      8246: "‵‵",
      8247: "‵‵‵",
      8279: "′′′′",
      8708: "∄",
      8716: "∌",
      8772: "≄",
      8777: "≉",
      8802: "≢",
      8813: "≭",
      8820: "≴",
      8821: "≵",
      8824: "≸",
      8825: "≹",
      8836: "⊄",
      8837: "⊅",
      8930: "⋢",
      8931: "⋣",
      10764: "∬∬"
    });
  }
});

// node_modules/mathjax-full/js/output/common/fonts/tex/delimiters.js
var require_delimiters = __commonJS({
  "node_modules/mathjax-full/js/output/common/fonts/tex/delimiters.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.delimiters = exports.VSIZES = exports.HDW3 = exports.HDW2 = exports.HDW1 = void 0;
    var FontData_js_1 = require_FontData();
    exports.HDW1 = [0.75, 0.25, 0.875];
    exports.HDW2 = [0.85, 0.349, 0.667];
    exports.HDW3 = [0.583, 0.082, 0.5];
    exports.VSIZES = [1, 1.2, 1.8, 2.4, 3];
    var DELIM2F = { c: 47, dir: FontData_js_1.V, sizes: exports.VSIZES };
    var DELIMAF = { c: 175, dir: FontData_js_1.H, sizes: [0.5], stretch: [0, 175], HDW: [0.59, -0.544, 0.5] };
    var DELIM2C6 = { c: 710, dir: FontData_js_1.H, sizes: [0.5, 0.556, 1, 1.444, 1.889] };
    var DELIM2DC = { c: 732, dir: FontData_js_1.H, sizes: [0.5, 0.556, 1, 1.444, 1.889] };
    var DELIM2013 = { c: 8211, dir: FontData_js_1.H, sizes: [0.5], stretch: [0, 8211], HDW: [0.285, -0.248, 0.5] };
    var DELIM2190 = { c: 8592, dir: FontData_js_1.H, sizes: [1], stretch: [8592, 8722], HDW: exports.HDW3 };
    var DELIM2192 = { c: 8594, dir: FontData_js_1.H, sizes: [1], stretch: [0, 8722, 8594], HDW: exports.HDW3 };
    var DELIM2194 = { c: 8596, dir: FontData_js_1.H, sizes: [1], stretch: [8592, 8722, 8594], HDW: exports.HDW3 };
    var DELIM21A4 = { c: 8612, dir: FontData_js_1.H, stretch: [8592, 8722, 8739], HDW: exports.HDW3, min: 1.278 };
    var DELIM21A6 = { c: 8614, dir: FontData_js_1.H, sizes: [1], stretch: [8739, 8722, 8594], HDW: exports.HDW3 };
    var DELIM21D0 = { c: 8656, dir: FontData_js_1.H, sizes: [1], stretch: [8656, 61], HDW: exports.HDW3 };
    var DELIM21D2 = { c: 8658, dir: FontData_js_1.H, sizes: [1], stretch: [0, 61, 8658], HDW: exports.HDW3 };
    var DELIM21D4 = { c: 8660, dir: FontData_js_1.H, sizes: [1], stretch: [8656, 61, 8658], HDW: exports.HDW3 };
    var DELIM2212 = { c: 8722, dir: FontData_js_1.H, sizes: [0.778], stretch: [0, 8722], HDW: exports.HDW3 };
    var DELIM2223 = { c: 8739, dir: FontData_js_1.V, sizes: [1], stretch: [0, 8739], HDW: [0.627, 0.015, 0.333] };
    var DELIM23DC = {
      c: 9180,
      dir: FontData_js_1.H,
      sizes: [0.778, 1],
      schar: [8994, 8994],
      variants: [5, 0],
      stretch: [57680, 57684, 57681],
      HDW: [0.32, 0.2, 0.5]
    };
    var DELIM23DD = {
      c: 9181,
      dir: FontData_js_1.H,
      sizes: [0.778, 1],
      schar: [8995, 8995],
      variants: [5, 0],
      stretch: [57682, 57684, 57683],
      HDW: [0.32, 0.2, 0.5]
    };
    var DELIM23DE = { c: 9182, dir: FontData_js_1.H, stretch: [57680, 57684, 57681, 57685], HDW: [0.32, 0.2, 0.5], min: 1.8 };
    var DELIM23DF = { c: 9183, dir: FontData_js_1.H, stretch: [57682, 57684, 57683, 57686], HDW: [0.32, 0.2, 0.5], min: 1.8 };
    var DELIM27E8 = { c: 10216, dir: FontData_js_1.V, sizes: exports.VSIZES };
    var DELIM27E9 = { c: 10217, dir: FontData_js_1.V, sizes: exports.VSIZES };
    var DELIM2906 = { c: 10502, dir: FontData_js_1.H, stretch: [8656, 61, 8739], HDW: exports.HDW3, min: 1.278 };
    var DELIM2907 = { c: 10503, dir: FontData_js_1.H, stretch: [8872, 61, 8658], HDW: exports.HDW3, min: 1.278 };
    exports.delimiters = {
      40: { dir: FontData_js_1.V, sizes: exports.VSIZES, stretch: [9115, 9116, 9117], HDW: [0.85, 0.349, 0.875] },
      41: { dir: FontData_js_1.V, sizes: exports.VSIZES, stretch: [9118, 9119, 9120], HDW: [0.85, 0.349, 0.875] },
      45: DELIM2212,
      47: DELIM2F,
      61: { dir: FontData_js_1.H, sizes: [0.778], stretch: [0, 61], HDW: exports.HDW3 },
      91: { dir: FontData_js_1.V, sizes: exports.VSIZES, stretch: [9121, 9122, 9123], HDW: exports.HDW2 },
      92: { dir: FontData_js_1.V, sizes: exports.VSIZES },
      93: { dir: FontData_js_1.V, sizes: exports.VSIZES, stretch: [9124, 9125, 9126], HDW: exports.HDW2 },
      94: DELIM2C6,
      95: DELIM2013,
      123: { dir: FontData_js_1.V, sizes: exports.VSIZES, stretch: [9127, 9130, 9129, 9128], HDW: [0.85, 0.349, 0.889] },
      124: { dir: FontData_js_1.V, sizes: [1], stretch: [0, 8739], HDW: [0.75, 0.25, 0.333] },
      125: { dir: FontData_js_1.V, sizes: exports.VSIZES, stretch: [9131, 9130, 9133, 9132], HDW: [0.85, 0.349, 0.889] },
      126: DELIM2DC,
      175: DELIMAF,
      710: DELIM2C6,
      713: DELIMAF,
      732: DELIM2DC,
      770: DELIM2C6,
      771: DELIM2DC,
      818: DELIM2013,
      8211: DELIM2013,
      8212: DELIM2013,
      8213: DELIM2013,
      8214: { dir: FontData_js_1.V, sizes: [0.602, 1], schar: [0, 8741], variants: [1, 0], stretch: [0, 8741], HDW: [0.602, 0, 0.556] },
      8215: DELIM2013,
      8254: DELIMAF,
      8407: DELIM2192,
      8592: DELIM2190,
      8593: { dir: FontData_js_1.V, sizes: [0.888], stretch: [8593, 9168], HDW: [0.6, 0, 0.667] },
      8594: DELIM2192,
      8595: { dir: FontData_js_1.V, sizes: [0.888], stretch: [0, 9168, 8595], HDW: [0.6, 0, 0.667] },
      8596: DELIM2194,
      8597: { dir: FontData_js_1.V, sizes: [1.044], stretch: [8593, 9168, 8595], HDW: exports.HDW1 },
      8606: { dir: FontData_js_1.H, sizes: [1], stretch: [8606, 8722], HDW: exports.HDW3 },
      8608: { dir: FontData_js_1.H, sizes: [1], stretch: [0, 8722, 8608], HDW: exports.HDW3 },
      8612: DELIM21A4,
      8613: { dir: FontData_js_1.V, stretch: [8593, 9168, 8869], HDW: exports.HDW1, min: 1.555 },
      8614: DELIM21A6,
      8615: { dir: FontData_js_1.V, stretch: [8868, 9168, 8595], HDW: exports.HDW1, min: 1.555 },
      8624: { dir: FontData_js_1.V, sizes: [0.722], stretch: [8624, 9168], HDW: exports.HDW1 },
      8625: { dir: FontData_js_1.V, sizes: [0.722], stretch: [8625, 9168], HDW: exports.HDW1 },
      8636: { dir: FontData_js_1.H, sizes: [1], stretch: [8636, 8722], HDW: exports.HDW3 },
      8637: { dir: FontData_js_1.H, sizes: [1], stretch: [8637, 8722], HDW: exports.HDW3 },
      8638: { dir: FontData_js_1.V, sizes: [0.888], stretch: [8638, 9168], HDW: exports.HDW1 },
      8639: { dir: FontData_js_1.V, sizes: [0.888], stretch: [8639, 9168], HDW: exports.HDW1 },
      8640: { dir: FontData_js_1.H, sizes: [1], stretch: [0, 8722, 8640], HDW: exports.HDW3 },
      8641: { dir: FontData_js_1.H, sizes: [1], stretch: [0, 8722, 8641], HDW: exports.HDW3 },
      8642: { dir: FontData_js_1.V, sizes: [0.888], stretch: [0, 9168, 8642], HDW: exports.HDW1 },
      8643: { dir: FontData_js_1.V, sizes: [0.888], stretch: [0, 9168, 8643], HDW: exports.HDW1 },
      8656: DELIM21D0,
      8657: { dir: FontData_js_1.V, sizes: [0.888], stretch: [8657, 8214], HDW: [0.599, 0, 0.778] },
      8658: DELIM21D2,
      8659: { dir: FontData_js_1.V, sizes: [0.888], stretch: [0, 8214, 8659], HDW: [0.6, 0, 0.778] },
      8660: DELIM21D4,
      8661: { dir: FontData_js_1.V, sizes: [1.044], stretch: [8657, 8214, 8659], HDW: [0.75, 0.25, 0.778] },
      8666: { dir: FontData_js_1.H, sizes: [1], stretch: [8666, 8801], HDW: [0.464, -0.036, 0.5] },
      8667: { dir: FontData_js_1.H, sizes: [1], stretch: [0, 8801, 8667], HDW: [0.464, -0.036, 0.5] },
      8722: DELIM2212,
      8725: DELIM2F,
      8730: { dir: FontData_js_1.V, sizes: exports.VSIZES, stretch: [57345, 57344, 9143], fullExt: [0.65, 2.3], HDW: [0.85, 0.35, 1.056] },
      8739: DELIM2223,
      8741: { dir: FontData_js_1.V, sizes: [1], stretch: [0, 8741], HDW: [0.627, 0.015, 0.556] },
      8968: { dir: FontData_js_1.V, sizes: exports.VSIZES, stretch: [9121, 9122], HDW: exports.HDW2 },
      8969: { dir: FontData_js_1.V, sizes: exports.VSIZES, stretch: [9124, 9125], HDW: exports.HDW2 },
      8970: { dir: FontData_js_1.V, sizes: exports.VSIZES, stretch: [0, 9122, 9123], HDW: exports.HDW2 },
      8971: { dir: FontData_js_1.V, sizes: exports.VSIZES, stretch: [0, 9125, 9126], HDW: exports.HDW2 },
      8978: DELIM23DC,
      8994: DELIM23DC,
      8995: DELIM23DD,
      9001: DELIM27E8,
      9002: DELIM27E9,
      9130: { dir: FontData_js_1.V, sizes: [0.32], stretch: [9130, 9130, 9130], HDW: [0.29, 0.015, 0.889] },
      9135: DELIM2013,
      9136: { dir: FontData_js_1.V, sizes: [0.989], stretch: [9127, 9130, 9133], HDW: [0.75, 0.25, 0.889] },
      9137: { dir: FontData_js_1.V, sizes: [0.989], stretch: [9131, 9130, 9129], HDW: [0.75, 0.25, 0.889] },
      9140: { dir: FontData_js_1.H, stretch: [9484, 8722, 9488], HDW: exports.HDW3, min: 1 },
      9141: { dir: FontData_js_1.H, stretch: [9492, 8722, 9496], HDW: exports.HDW3, min: 1 },
      9168: { dir: FontData_js_1.V, sizes: [0.602, 1], schar: [0, 8739], variants: [1, 0], stretch: [0, 8739], HDW: [0.602, 0, 0.333] },
      9180: DELIM23DC,
      9181: DELIM23DD,
      9182: DELIM23DE,
      9183: DELIM23DF,
      9184: { dir: FontData_js_1.H, stretch: [714, 713, 715], HDW: [0.59, -0.544, 0.5], min: 1 },
      9185: { dir: FontData_js_1.H, stretch: [715, 713, 714], HDW: [0.59, -0.544, 0.5], min: 1 },
      9472: DELIM2013,
      10072: DELIM2223,
      10216: DELIM27E8,
      10217: DELIM27E9,
      10222: { dir: FontData_js_1.V, sizes: [0.989], stretch: [9127, 9130, 9129], HDW: [0.75, 0.25, 0.889] },
      10223: { dir: FontData_js_1.V, sizes: [0.989], stretch: [9131, 9130, 9133], HDW: [0.75, 0.25, 0.889] },
      10229: DELIM2190,
      10230: DELIM2192,
      10231: DELIM2194,
      10232: DELIM21D0,
      10233: DELIM21D2,
      10234: DELIM21D4,
      10235: DELIM21A4,
      10236: DELIM21A6,
      10237: DELIM2906,
      10238: DELIM2907,
      10502: DELIM2906,
      10503: DELIM2907,
      10574: { dir: FontData_js_1.H, stretch: [8636, 8722, 8640], HDW: exports.HDW3, min: 2 },
      10575: { dir: FontData_js_1.V, stretch: [8638, 9168, 8642], HDW: exports.HDW1, min: 1.776 },
      10576: { dir: FontData_js_1.H, stretch: [8637, 8722, 8641], HDW: exports.HDW3, min: 2 },
      10577: { dir: FontData_js_1.V, stretch: [8639, 9168, 8643], HDW: exports.HDW1, min: 0.5 },
      10586: { dir: FontData_js_1.H, stretch: [8636, 8722, 8739], HDW: exports.HDW3, min: 1.278 },
      10587: { dir: FontData_js_1.H, stretch: [8739, 8722, 8640], HDW: exports.HDW3, min: 1.278 },
      10588: { dir: FontData_js_1.V, stretch: [8638, 9168, 8869], HDW: exports.HDW1, min: 1.556 },
      10589: { dir: FontData_js_1.V, stretch: [8868, 9168, 8642], HDW: exports.HDW1, min: 1.556 },
      10590: { dir: FontData_js_1.H, stretch: [8637, 8722, 8739], HDW: exports.HDW3, min: 1.278 },
      10591: { dir: FontData_js_1.H, stretch: [8739, 8722, 8641], HDW: exports.HDW3, min: 1.278 },
      10592: { dir: FontData_js_1.V, stretch: [8639, 9168, 8869], HDW: exports.HDW1, min: 1.776 },
      10593: { dir: FontData_js_1.V, stretch: [8868, 9168, 8643], HDW: exports.HDW1, min: 1.776 },
      12296: DELIM27E8,
      12297: DELIM27E9,
      65079: DELIM23DE,
      65080: DELIM23DF
    };
  }
});

// node_modules/mathjax-full/js/output/svg/fonts/tex.js
var require_tex2 = __commonJS({
  "node_modules/mathjax-full/js/output/svg/fonts/tex.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    var __values = exports && exports.__values || function(o) {
      var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
      if (m) return m.call(o);
      if (o && typeof o.length === "number") return {
        next: function() {
          if (o && i >= o.length) o = void 0;
          return { value: o && o[i++], done: !o };
        }
      };
      throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.TeXFont = void 0;
    var FontData_js_1 = require_FontData2();
    var tex_js_1 = require_tex();
    var bold_italic_js_1 = require_bold_italic();
    var bold_js_1 = require_bold();
    var double_struck_js_1 = require_double_struck();
    var fraktur_bold_js_1 = require_fraktur_bold();
    var fraktur_js_1 = require_fraktur();
    var italic_js_1 = require_italic();
    var largeop_js_1 = require_largeop();
    var monospace_js_1 = require_monospace();
    var normal_js_1 = require_normal2();
    var sans_serif_bold_italic_js_1 = require_sans_serif_bold_italic();
    var sans_serif_bold_js_1 = require_sans_serif_bold();
    var sans_serif_italic_js_1 = require_sans_serif_italic();
    var sans_serif_js_1 = require_sans_serif();
    var script_bold_js_1 = require_script_bold();
    var script_js_1 = require_script();
    var smallop_js_1 = require_smallop();
    var tex_calligraphic_bold_js_1 = require_tex_calligraphic_bold();
    var tex_calligraphic_js_1 = require_tex_calligraphic();
    var tex_mathit_js_1 = require_tex_mathit();
    var tex_oldstyle_bold_js_1 = require_tex_oldstyle_bold();
    var tex_oldstyle_js_1 = require_tex_oldstyle();
    var tex_size3_js_1 = require_tex_size3();
    var tex_size4_js_1 = require_tex_size4();
    var tex_variant_js_1 = require_tex_variant();
    var delimiters_js_1 = require_delimiters();
    var TeXFont = (function(_super) {
      __extends(TeXFont2, _super);
      function TeXFont2(options) {
        var e_1, _a;
        if (options === void 0) {
          options = null;
        }
        var _this = _super.call(this, options) || this;
        var CLASS = _this.constructor;
        try {
          for (var _b = __values(Object.keys(CLASS.variantCacheIds)), _c = _b.next(); !_c.done; _c = _b.next()) {
            var variant = _c.value;
            _this.variant[variant].cacheID = "TEX-" + CLASS.variantCacheIds[variant];
          }
        } catch (e_1_1) {
          e_1 = { error: e_1_1 };
        } finally {
          try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
          } finally {
            if (e_1) throw e_1.error;
          }
        }
        return _this;
      }
      TeXFont2.defaultDelimiters = delimiters_js_1.delimiters;
      TeXFont2.defaultChars = {
        "normal": normal_js_1.normal,
        "bold": bold_js_1.bold,
        "italic": italic_js_1.italic,
        "bold-italic": bold_italic_js_1.boldItalic,
        "double-struck": double_struck_js_1.doubleStruck,
        "fraktur": fraktur_js_1.fraktur,
        "bold-fraktur": fraktur_bold_js_1.frakturBold,
        "script": script_js_1.script,
        "bold-script": script_bold_js_1.scriptBold,
        "sans-serif": sans_serif_js_1.sansSerif,
        "bold-sans-serif": sans_serif_bold_js_1.sansSerifBold,
        "sans-serif-italic": sans_serif_italic_js_1.sansSerifItalic,
        "sans-serif-bold-italic": sans_serif_bold_italic_js_1.sansSerifBoldItalic,
        "monospace": monospace_js_1.monospace,
        "-smallop": smallop_js_1.smallop,
        "-largeop": largeop_js_1.largeop,
        "-size3": tex_size3_js_1.texSize3,
        "-size4": tex_size4_js_1.texSize4,
        "-tex-calligraphic": tex_calligraphic_js_1.texCalligraphic,
        "-tex-bold-calligraphic": tex_calligraphic_bold_js_1.texCalligraphicBold,
        "-tex-mathit": tex_mathit_js_1.texMathit,
        "-tex-oldstyle": tex_oldstyle_js_1.texOldstyle,
        "-tex-bold-oldstyle": tex_oldstyle_bold_js_1.texOldstyleBold,
        "-tex-variant": tex_variant_js_1.texVariant
      };
      TeXFont2.variantCacheIds = {
        "normal": "N",
        "bold": "B",
        "italic": "I",
        "bold-italic": "BI",
        "double-struck": "D",
        "fraktur": "F",
        "bold-fraktur": "BF",
        "script": "S",
        "bold-script": "BS",
        "sans-serif": "SS",
        "bold-sans-serif": "BSS",
        "sans-serif-italic": "SSI",
        "sans-serif-bold-italic": "SSBI",
        "monospace": "M",
        "-smallop": "SO",
        "-largeop": "LO",
        "-size3": "S3",
        "-size4": "S4",
        "-tex-calligraphic": "C",
        "-tex-bold-calligraphic": "BC",
        "-tex-mathit": "MI",
        "-tex-oldstyle": "OS",
        "-tex-bold-oldstyle": "BOS",
        "-tex-variant": "V"
      };
      return TeXFont2;
    })((0, tex_js_1.CommonTeXFontMixin)(FontData_js_1.SVGFontData));
    exports.TeXFont = TeXFont;
  }
});

// node_modules/mathjax-full/js/output/svg/FontCache.js
var require_FontCache = __commonJS({
  "node_modules/mathjax-full/js/output/svg/FontCache.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.FontCache = void 0;
    var FontCache = (function() {
      function FontCache2(jax) {
        this.cache = /* @__PURE__ */ new Map();
        this.defs = null;
        this.localID = "";
        this.nextID = 0;
        this.jax = jax;
      }
      FontCache2.prototype.cachePath = function(variant, C, path) {
        var id = "MJX-" + this.localID + (this.jax.font.getVariant(variant).cacheID || "") + "-" + C;
        if (!this.cache.has(id)) {
          this.cache.set(id, path);
          this.jax.adaptor.append(this.defs, this.jax.svg("path", { id, d: path }));
        }
        return id;
      };
      FontCache2.prototype.clearLocalID = function() {
        this.localID = "";
      };
      FontCache2.prototype.useLocalID = function(id) {
        if (id === void 0) {
          id = null;
        }
        this.localID = (id == null ? ++this.nextID : id) + (id === "" ? "" : "-");
      };
      FontCache2.prototype.clearCache = function() {
        this.cache = /* @__PURE__ */ new Map();
        this.defs = this.jax.svg("defs");
      };
      FontCache2.prototype.getCache = function() {
        return this.defs;
      };
      return FontCache2;
    })();
    exports.FontCache = FontCache;
  }
});

// node_modules/mathjax-full/js/output/svg.js
var require_svg = __commonJS({
  "node_modules/mathjax-full/js/output/svg.js"(exports) {
    "use strict";
    var __extends = exports && exports.__extends || /* @__PURE__ */ (function() {
      var extendStatics = function(d, b) {
        extendStatics = Object.setPrototypeOf;
        return extendStatics(d, b);
      };
      return function(d, b) {
        if (typeof b !== "function" && b !== null)
          throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() {
          this.constructor = d;
        }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
      };
    })();
    var __assign = exports && exports.__assign || function() {
      __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
          s = arguments[i];
          for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
            t[p] = s[p];
        }
        return t;
      };
      return __assign.apply(this, arguments);
    };
    var __read = exports && exports.__read || function(o, n) {
      var m = typeof Symbol === "function" && o[Symbol.iterator];
      if (!m) return o;
      var i = m.call(o), r, ar = [], e;
      try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
      } catch (error) {
        e = { error };
      } finally {
        try {
          if (r && !r.done && (m = i["return"])) m.call(i);
        } finally {
          if (e) throw e.error;
        }
      }
      return ar;
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SVG = exports.XLINKNS = exports.SVGNS = void 0;
    var OutputJax_js_1 = require_OutputJax2();
    var WrapperFactory_js_1 = require_WrapperFactory3();
    var tex_js_1 = require_tex2();
    var FontCache_js_1 = require_FontCache();
    var string_js_1 = require_string();
    var lengths_js_1 = require_lengths();
    exports.SVGNS = "http://www.w3.org/2000/svg";
    exports.XLINKNS = "http://www.w3.org/1999/xlink";
    var SVG = (function(_super) {
      __extends(SVG2, _super);
      function SVG2(options) {
        if (options === void 0) {
          options = null;
        }
        var _this = _super.call(this, options, WrapperFactory_js_1.SVGWrapperFactory, tex_js_1.TeXFont) || this;
        _this.minwidth = 0;
        _this.shift = 0;
        _this.container = null;
        _this.svgStyles = null;
        _this.fontCache = new FontCache_js_1.FontCache(_this);
        return _this;
      }
      SVG2.prototype.initialize = function() {
        if (this.options.fontCache === "global") {
          this.fontCache.clearCache();
        }
      };
      SVG2.prototype.clearFontCache = function() {
        this.fontCache.clearCache();
      };
      SVG2.prototype.reset = function() {
        this.clearFontCache();
      };
      SVG2.prototype.setScale = function(node) {
        if (this.options.scale !== 1) {
          this.adaptor.setStyle(node, "fontSize", (0, lengths_js_1.percent)(this.options.scale));
        }
      };
      SVG2.prototype.escaped = function(math, html) {
        this.setDocument(html);
        return this.html("span", {}, [this.text(math.math)]);
      };
      SVG2.prototype.styleSheet = function(html) {
        if (this.svgStyles) {
          return this.svgStyles;
        }
        var sheet = this.svgStyles = _super.prototype.styleSheet.call(this, html);
        this.adaptor.setAttribute(sheet, "id", SVG2.STYLESHEETID);
        return sheet;
      };
      SVG2.prototype.pageElements = function(html) {
        if (this.options.fontCache === "global" && !this.findCache(html)) {
          return this.svg("svg", { id: SVG2.FONTCACHEID, style: { display: "none" } }, [this.fontCache.getCache()]);
        }
        return null;
      };
      SVG2.prototype.findCache = function(html) {
        var adaptor = this.adaptor;
        var svgs = adaptor.tags(adaptor.body(html.document), "svg");
        for (var i = svgs.length - 1; i >= 0; i--) {
          if (this.adaptor.getAttribute(svgs[i], "id") === SVG2.FONTCACHEID) {
            return true;
          }
        }
        return false;
      };
      SVG2.prototype.processMath = function(math, parent) {
        var container = this.container;
        this.container = parent;
        var wrapper = this.factory.wrap(math);
        var _a = __read(this.createRoot(wrapper), 2), svg = _a[0], g = _a[1];
        this.typesetSVG(wrapper, svg, g);
        this.container = container;
      };
      SVG2.prototype.createRoot = function(wrapper) {
        var _a = wrapper.getOuterBBox(), w = _a.w, h = _a.h, d = _a.d, pwidth = _a.pwidth;
        var px = wrapper.metrics.em / 1e3;
        var W = Math.max(w, px);
        var H = Math.max(h + d, px);
        var g = this.svg("g", {
          stroke: "currentColor",
          fill: "currentColor",
          "stroke-width": 0,
          transform: "scale(1,-1)"
        });
        var adaptor = this.adaptor;
        var svg = adaptor.append(this.container, this.svg("svg", {
          xmlns: exports.SVGNS,
          width: this.ex(W),
          height: this.ex(H),
          role: "img",
          focusable: false,
          style: { "vertical-align": this.ex(-d) },
          viewBox: [0, this.fixed(-h * 1e3, 1), this.fixed(W * 1e3, 1), this.fixed(H * 1e3, 1)].join(" ")
        }, [g]));
        if (W === 1e-3) {
          adaptor.setAttribute(svg, "preserveAspectRatio", "xMidYMid slice");
          if (w < 0) {
            adaptor.setStyle(this.container, "margin-right", this.ex(w));
          }
        }
        if (pwidth) {
          adaptor.setStyle(svg, "min-width", this.ex(W));
          adaptor.setAttribute(svg, "width", pwidth);
          adaptor.removeAttribute(svg, "viewBox");
          var scale = this.fixed(wrapper.metrics.ex / (this.font.params.x_height * 1e3), 6);
          adaptor.setAttribute(g, "transform", "scale(".concat(scale, ",-").concat(scale, ") translate(0, ").concat(this.fixed(-h * 1e3, 1), ")"));
        }
        if (this.options.fontCache !== "none") {
          adaptor.setAttribute(svg, "xmlns:xlink", exports.XLINKNS);
        }
        return [svg, g];
      };
      SVG2.prototype.typesetSVG = function(wrapper, svg, g) {
        var adaptor = this.adaptor;
        this.minwidth = this.shift = 0;
        if (this.options.fontCache === "local") {
          this.fontCache.clearCache();
          this.fontCache.useLocalID(this.options.localID);
          adaptor.insert(this.fontCache.getCache(), g);
        }
        wrapper.toSVG(g);
        this.fontCache.clearLocalID();
        if (this.minwidth) {
          adaptor.setStyle(svg, "minWidth", this.ex(this.minwidth));
          adaptor.setStyle(this.container, "minWidth", this.ex(this.minwidth));
        } else if (this.shift) {
          var align = adaptor.getAttribute(this.container, "justify") || "center";
          this.setIndent(svg, align, this.shift);
        }
      };
      SVG2.prototype.setIndent = function(svg, align, shift) {
        if (align === "center" || align === "left") {
          this.adaptor.setStyle(svg, "margin-left", this.ex(shift));
        }
        if (align === "center" || align === "right") {
          this.adaptor.setStyle(svg, "margin-right", this.ex(-shift));
        }
      };
      SVG2.prototype.ex = function(m) {
        m /= this.font.params.x_height;
        return Math.abs(m) < 1e-3 ? "0" : m.toFixed(3).replace(/\.?0+$/, "") + "ex";
      };
      SVG2.prototype.svg = function(kind, properties, children) {
        if (properties === void 0) {
          properties = {};
        }
        if (children === void 0) {
          children = [];
        }
        return this.html(kind, properties, children, exports.SVGNS);
      };
      SVG2.prototype.unknownText = function(text, variant) {
        var metrics = this.math.metrics;
        var scale = this.font.params.x_height / metrics.ex * metrics.em * 1e3;
        var svg = this.svg("text", {
          "data-variant": variant,
          transform: "scale(1,-1)",
          "font-size": this.fixed(scale, 1) + "px"
        }, [this.text(text)]);
        var adaptor = this.adaptor;
        if (variant !== "-explicitFont") {
          var c = (0, string_js_1.unicodeChars)(text);
          if (c.length !== 1 || c[0] < 119808 || c[0] > 120831) {
            var _a = __read(this.font.getCssFont(variant), 3), family = _a[0], italic = _a[1], bold = _a[2];
            adaptor.setAttribute(svg, "font-family", family);
            if (italic) {
              adaptor.setAttribute(svg, "font-style", "italic");
            }
            if (bold) {
              adaptor.setAttribute(svg, "font-weight", "bold");
            }
          }
        }
        return svg;
      };
      SVG2.prototype.measureTextNode = function(text) {
        var adaptor = this.adaptor;
        text = adaptor.clone(text);
        adaptor.removeAttribute(text, "transform");
        var ex = this.fixed(this.font.params.x_height * 1e3, 1);
        var svg = this.svg("svg", {
          position: "absolute",
          visibility: "hidden",
          width: "1ex",
          height: "1ex",
          viewBox: [0, 0, ex, ex].join(" ")
        }, [text]);
        adaptor.append(adaptor.body(adaptor.document), svg);
        var w = adaptor.nodeSize(text, 1e3, true)[0];
        adaptor.remove(svg);
        return { w, h: 0.75, d: 0.2 };
      };
      SVG2.NAME = "SVG";
      SVG2.OPTIONS = __assign(__assign({}, OutputJax_js_1.CommonOutputJax.OPTIONS), { internalSpeechTitles: true, titleID: 0, fontCache: "local", localID: null });
      SVG2.commonStyles = {
        'mjx-container[jax="SVG"]': {
          direction: "ltr"
        },
        'mjx-container[jax="SVG"] > svg': {
          overflow: "visible",
          "min-height": "1px",
          "min-width": "1px"
        },
        'mjx-container[jax="SVG"] > svg a': {
          fill: "blue",
          stroke: "blue"
        }
      };
      SVG2.FONTCACHEID = "MJX-SVG-global-cache";
      SVG2.STYLESHEETID = "MJX-SVG-styles";
      return SVG2;
    })(OutputJax_js_1.CommonOutputJax);
    exports.SVG = SVG;
  }
});

export {
  require_Styles,
  require_svg
};
