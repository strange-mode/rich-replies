import {
  require_MmlNode,
  require_string
} from "./mathjax-chunk-C2GA2TUF.js";
import {
  __commonJS
} from "./mathjax-chunk-SGZTTA2A.js";

// node_modules/mathjax-full/js/util/PrioritizedList.js
var require_PrioritizedList = __commonJS({
  "node_modules/mathjax-full/js/util/PrioritizedList.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.PrioritizedList = void 0;
    var PrioritizedList = (function() {
      function PrioritizedList2() {
        this.items = [];
        this.items = [];
      }
      PrioritizedList2.prototype[Symbol.iterator] = function() {
        var i = 0;
        var items = this.items;
        return {
          next: function() {
            return { value: items[i++], done: i > items.length };
          }
        };
      };
      PrioritizedList2.prototype.add = function(item, priority) {
        if (priority === void 0) {
          priority = PrioritizedList2.DEFAULTPRIORITY;
        }
        var i = this.items.length;
        do {
          i--;
        } while (i >= 0 && priority < this.items[i].priority);
        this.items.splice(i + 1, 0, { item, priority });
        return item;
      };
      PrioritizedList2.prototype.remove = function(item) {
        var i = this.items.length;
        do {
          i--;
        } while (i >= 0 && this.items[i].item !== item);
        if (i >= 0) {
          this.items.splice(i, 1);
        }
      };
      PrioritizedList2.DEFAULTPRIORITY = 5;
      return PrioritizedList2;
    })();
    exports.PrioritizedList = PrioritizedList;
  }
});

// node_modules/mathjax-full/js/core/MmlTree/OperatorDictionary.js
var require_OperatorDictionary = __commonJS({
  "node_modules/mathjax-full/js/core/MmlTree/OperatorDictionary.js"(exports) {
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
    exports.OPTABLE = exports.MMLSPACING = exports.getRange = exports.RANGES = exports.MO = exports.OPDEF = void 0;
    var MmlNode_js_1 = require_MmlNode();
    function OPDEF(lspace, rspace, texClass, properties) {
      if (texClass === void 0) {
        texClass = MmlNode_js_1.TEXCLASS.BIN;
      }
      if (properties === void 0) {
        properties = null;
      }
      return [lspace, rspace, texClass, properties];
    }
    exports.OPDEF = OPDEF;
    exports.MO = {
      ORD: OPDEF(0, 0, MmlNode_js_1.TEXCLASS.ORD),
      ORD11: OPDEF(1, 1, MmlNode_js_1.TEXCLASS.ORD),
      ORD21: OPDEF(2, 1, MmlNode_js_1.TEXCLASS.ORD),
      ORD02: OPDEF(0, 2, MmlNode_js_1.TEXCLASS.ORD),
      ORD55: OPDEF(5, 5, MmlNode_js_1.TEXCLASS.ORD),
      NONE: OPDEF(0, 0, MmlNode_js_1.TEXCLASS.NONE),
      OP: OPDEF(1, 2, MmlNode_js_1.TEXCLASS.OP, { largeop: true, movablelimits: true, symmetric: true }),
      OPFIXED: OPDEF(1, 2, MmlNode_js_1.TEXCLASS.OP, { largeop: true, movablelimits: true }),
      INTEGRAL: OPDEF(0, 1, MmlNode_js_1.TEXCLASS.OP, { largeop: true, symmetric: true }),
      INTEGRAL2: OPDEF(1, 2, MmlNode_js_1.TEXCLASS.OP, { largeop: true, symmetric: true }),
      BIN3: OPDEF(3, 3, MmlNode_js_1.TEXCLASS.BIN),
      BIN4: OPDEF(4, 4, MmlNode_js_1.TEXCLASS.BIN),
      BIN01: OPDEF(0, 1, MmlNode_js_1.TEXCLASS.BIN),
      BIN5: OPDEF(5, 5, MmlNode_js_1.TEXCLASS.BIN),
      TALLBIN: OPDEF(4, 4, MmlNode_js_1.TEXCLASS.BIN, { stretchy: true }),
      BINOP: OPDEF(4, 4, MmlNode_js_1.TEXCLASS.BIN, { largeop: true, movablelimits: true }),
      REL: OPDEF(5, 5, MmlNode_js_1.TEXCLASS.REL),
      REL1: OPDEF(1, 1, MmlNode_js_1.TEXCLASS.REL, { stretchy: true }),
      REL4: OPDEF(4, 4, MmlNode_js_1.TEXCLASS.REL),
      RELSTRETCH: OPDEF(5, 5, MmlNode_js_1.TEXCLASS.REL, { stretchy: true }),
      RELACCENT: OPDEF(5, 5, MmlNode_js_1.TEXCLASS.REL, { accent: true }),
      WIDEREL: OPDEF(5, 5, MmlNode_js_1.TEXCLASS.REL, { accent: true, stretchy: true }),
      OPEN: OPDEF(0, 0, MmlNode_js_1.TEXCLASS.OPEN, { fence: true, stretchy: true, symmetric: true }),
      CLOSE: OPDEF(0, 0, MmlNode_js_1.TEXCLASS.CLOSE, { fence: true, stretchy: true, symmetric: true }),
      INNER: OPDEF(0, 0, MmlNode_js_1.TEXCLASS.INNER),
      PUNCT: OPDEF(0, 3, MmlNode_js_1.TEXCLASS.PUNCT),
      ACCENT: OPDEF(0, 0, MmlNode_js_1.TEXCLASS.ORD, { accent: true }),
      WIDEACCENT: OPDEF(0, 0, MmlNode_js_1.TEXCLASS.ORD, { accent: true, stretchy: true })
    };
    exports.RANGES = [
      [32, 127, MmlNode_js_1.TEXCLASS.REL, "mo"],
      [160, 191, MmlNode_js_1.TEXCLASS.ORD, "mo"],
      [192, 591, MmlNode_js_1.TEXCLASS.ORD, "mi"],
      [688, 879, MmlNode_js_1.TEXCLASS.ORD, "mo"],
      [880, 6688, MmlNode_js_1.TEXCLASS.ORD, "mi"],
      [6832, 6911, MmlNode_js_1.TEXCLASS.ORD, "mo"],
      [6912, 7615, MmlNode_js_1.TEXCLASS.ORD, "mi"],
      [7616, 7679, MmlNode_js_1.TEXCLASS.ORD, "mo"],
      [7680, 8191, MmlNode_js_1.TEXCLASS.ORD, "mi"],
      [8192, 8303, MmlNode_js_1.TEXCLASS.ORD, "mo"],
      [8304, 8351, MmlNode_js_1.TEXCLASS.ORD, "mo"],
      [8448, 8527, MmlNode_js_1.TEXCLASS.ORD, "mi"],
      [8528, 8591, MmlNode_js_1.TEXCLASS.ORD, "mn"],
      [8592, 8703, MmlNode_js_1.TEXCLASS.REL, "mo"],
      [8704, 8959, MmlNode_js_1.TEXCLASS.BIN, "mo"],
      [8960, 9215, MmlNode_js_1.TEXCLASS.ORD, "mo"],
      [9312, 9471, MmlNode_js_1.TEXCLASS.ORD, "mn"],
      [9472, 10223, MmlNode_js_1.TEXCLASS.ORD, "mo"],
      [10224, 10239, MmlNode_js_1.TEXCLASS.REL, "mo"],
      [10240, 10495, MmlNode_js_1.TEXCLASS.ORD, "mtext"],
      [10496, 10623, MmlNode_js_1.TEXCLASS.REL, "mo"],
      [10624, 10751, MmlNode_js_1.TEXCLASS.ORD, "mo"],
      [10752, 11007, MmlNode_js_1.TEXCLASS.BIN, "mo"],
      [11008, 11055, MmlNode_js_1.TEXCLASS.ORD, "mo"],
      [11056, 11087, MmlNode_js_1.TEXCLASS.REL, "mo"],
      [11088, 11263, MmlNode_js_1.TEXCLASS.ORD, "mo"],
      [11264, 11744, MmlNode_js_1.TEXCLASS.ORD, "mi"],
      [11776, 11903, MmlNode_js_1.TEXCLASS.ORD, "mo"],
      [11904, 12255, MmlNode_js_1.TEXCLASS.ORD, "mi", "normal"],
      [12272, 12351, MmlNode_js_1.TEXCLASS.ORD, "mo"],
      [12352, 42143, MmlNode_js_1.TEXCLASS.ORD, "mi", "normal"],
      [42192, 43055, MmlNode_js_1.TEXCLASS.ORD, "mi"],
      [43056, 43071, MmlNode_js_1.TEXCLASS.ORD, "mn"],
      [43072, 55295, MmlNode_js_1.TEXCLASS.ORD, "mi"],
      [63744, 64255, MmlNode_js_1.TEXCLASS.ORD, "mi", "normal"],
      [64256, 65023, MmlNode_js_1.TEXCLASS.ORD, "mi"],
      [65024, 65135, MmlNode_js_1.TEXCLASS.ORD, "mo"],
      [65136, 65791, MmlNode_js_1.TEXCLASS.ORD, "mi"],
      [65792, 65935, MmlNode_js_1.TEXCLASS.ORD, "mn"],
      [65936, 74751, MmlNode_js_1.TEXCLASS.ORD, "mi", "normal"],
      [74752, 74879, MmlNode_js_1.TEXCLASS.ORD, "mn"],
      [74880, 113823, MmlNode_js_1.TEXCLASS.ORD, "mi", "normal"],
      [113824, 119391, MmlNode_js_1.TEXCLASS.ORD, "mo"],
      [119648, 119679, MmlNode_js_1.TEXCLASS.ORD, "mn"],
      [119808, 120781, MmlNode_js_1.TEXCLASS.ORD, "mi"],
      [120782, 120831, MmlNode_js_1.TEXCLASS.ORD, "mn"],
      [122624, 129023, MmlNode_js_1.TEXCLASS.ORD, "mo"],
      [129024, 129279, MmlNode_js_1.TEXCLASS.REL, "mo"],
      [129280, 129535, MmlNode_js_1.TEXCLASS.ORD, "mo"],
      [131072, 195103, MmlNode_js_1.TEXCLASS.ORD, "mi", "normnal"]
    ];
    function getRange(text) {
      var e_1, _a;
      var n = text.codePointAt(0);
      try {
        for (var RANGES_1 = __values(exports.RANGES), RANGES_1_1 = RANGES_1.next(); !RANGES_1_1.done; RANGES_1_1 = RANGES_1.next()) {
          var range = RANGES_1_1.value;
          if (n <= range[1]) {
            if (n >= range[0]) {
              return range;
            }
            break;
          }
        }
      } catch (e_1_1) {
        e_1 = { error: e_1_1 };
      } finally {
        try {
          if (RANGES_1_1 && !RANGES_1_1.done && (_a = RANGES_1.return)) _a.call(RANGES_1);
        } finally {
          if (e_1) throw e_1.error;
        }
      }
      return null;
    }
    exports.getRange = getRange;
    exports.MMLSPACING = [
      [0, 0],
      [1, 2],
      [3, 3],
      [4, 4],
      [0, 0],
      [0, 0],
      [0, 3]
    ];
    exports.OPTABLE = {
      prefix: {
        "(": exports.MO.OPEN,
        "+": exports.MO.BIN01,
        "-": exports.MO.BIN01,
        "[": exports.MO.OPEN,
        "{": exports.MO.OPEN,
        "|": exports.MO.OPEN,
        "||": [0, 0, MmlNode_js_1.TEXCLASS.BIN, { fence: true, stretchy: true, symmetric: true }],
        "|||": [0, 0, MmlNode_js_1.TEXCLASS.ORD, { fence: true, stretchy: true, symmetric: true }],
        "¬": exports.MO.ORD21,
        "±": exports.MO.BIN01,
        "‖": [0, 0, MmlNode_js_1.TEXCLASS.ORD, { fence: true, stretchy: true }],
        "‘": [0, 0, MmlNode_js_1.TEXCLASS.OPEN, { fence: true }],
        "“": [0, 0, MmlNode_js_1.TEXCLASS.OPEN, { fence: true }],
        "ⅅ": exports.MO.ORD21,
        "ⅆ": OPDEF(2, 0, MmlNode_js_1.TEXCLASS.ORD),
        "∀": exports.MO.ORD21,
        "∂": exports.MO.ORD21,
        "∃": exports.MO.ORD21,
        "∄": exports.MO.ORD21,
        "∇": exports.MO.ORD21,
        "∏": exports.MO.OP,
        "∐": exports.MO.OP,
        "∑": exports.MO.OP,
        "−": exports.MO.BIN01,
        "∓": exports.MO.BIN01,
        "√": [1, 1, MmlNode_js_1.TEXCLASS.ORD, { stretchy: true }],
        "∛": exports.MO.ORD11,
        "∜": exports.MO.ORD11,
        "∠": exports.MO.ORD,
        "∡": exports.MO.ORD,
        "∢": exports.MO.ORD,
        "∫": exports.MO.INTEGRAL,
        "∬": exports.MO.INTEGRAL,
        "∭": exports.MO.INTEGRAL,
        "∮": exports.MO.INTEGRAL,
        "∯": exports.MO.INTEGRAL,
        "∰": exports.MO.INTEGRAL,
        "∱": exports.MO.INTEGRAL,
        "∲": exports.MO.INTEGRAL,
        "∳": exports.MO.INTEGRAL,
        "⋀": exports.MO.OP,
        "⋁": exports.MO.OP,
        "⋂": exports.MO.OP,
        "⋃": exports.MO.OP,
        "⌈": exports.MO.OPEN,
        "⌊": exports.MO.OPEN,
        "〈": exports.MO.OPEN,
        "❲": exports.MO.OPEN,
        "⟦": exports.MO.OPEN,
        "⟨": exports.MO.OPEN,
        "⟪": exports.MO.OPEN,
        "⟬": exports.MO.OPEN,
        "⟮": exports.MO.OPEN,
        "⦀": [0, 0, MmlNode_js_1.TEXCLASS.ORD, { fence: true, stretchy: true }],
        "⦃": exports.MO.OPEN,
        "⦅": exports.MO.OPEN,
        "⦇": exports.MO.OPEN,
        "⦉": exports.MO.OPEN,
        "⦋": exports.MO.OPEN,
        "⦍": exports.MO.OPEN,
        "⦏": exports.MO.OPEN,
        "⦑": exports.MO.OPEN,
        "⦓": exports.MO.OPEN,
        "⦕": exports.MO.OPEN,
        "⦗": exports.MO.OPEN,
        "⧼": exports.MO.OPEN,
        "⨀": exports.MO.OP,
        "⨁": exports.MO.OP,
        "⨂": exports.MO.OP,
        "⨃": exports.MO.OP,
        "⨄": exports.MO.OP,
        "⨅": exports.MO.OP,
        "⨆": exports.MO.OP,
        "⨇": exports.MO.OP,
        "⨈": exports.MO.OP,
        "⨉": exports.MO.OP,
        "⨊": exports.MO.OP,
        "⨋": exports.MO.INTEGRAL2,
        "⨌": exports.MO.INTEGRAL,
        "⨍": exports.MO.INTEGRAL2,
        "⨎": exports.MO.INTEGRAL2,
        "⨏": exports.MO.INTEGRAL2,
        "⨐": exports.MO.OP,
        "⨑": exports.MO.OP,
        "⨒": exports.MO.OP,
        "⨓": exports.MO.OP,
        "⨔": exports.MO.OP,
        "⨕": exports.MO.INTEGRAL2,
        "⨖": exports.MO.INTEGRAL2,
        "⨗": exports.MO.INTEGRAL2,
        "⨘": exports.MO.INTEGRAL2,
        "⨙": exports.MO.INTEGRAL2,
        "⨚": exports.MO.INTEGRAL2,
        "⨛": exports.MO.INTEGRAL2,
        "⨜": exports.MO.INTEGRAL2,
        "⫼": exports.MO.OP,
        "⫿": exports.MO.OP
      },
      postfix: {
        "!!": OPDEF(1, 0),
        "!": [1, 0, MmlNode_js_1.TEXCLASS.CLOSE, null],
        '"': exports.MO.ACCENT,
        "&": exports.MO.ORD,
        ")": exports.MO.CLOSE,
        "++": OPDEF(0, 0),
        "--": OPDEF(0, 0),
        "..": OPDEF(0, 0),
        "...": exports.MO.ORD,
        "'": exports.MO.ACCENT,
        "]": exports.MO.CLOSE,
        "^": exports.MO.WIDEACCENT,
        "_": exports.MO.WIDEACCENT,
        "`": exports.MO.ACCENT,
        "|": exports.MO.CLOSE,
        "}": exports.MO.CLOSE,
        "~": exports.MO.WIDEACCENT,
        "||": [0, 0, MmlNode_js_1.TEXCLASS.BIN, { fence: true, stretchy: true, symmetric: true }],
        "|||": [0, 0, MmlNode_js_1.TEXCLASS.ORD, { fence: true, stretchy: true, symmetric: true }],
        "¨": exports.MO.ACCENT,
        "ª": exports.MO.ACCENT,
        "¯": exports.MO.WIDEACCENT,
        "°": exports.MO.ORD,
        "²": exports.MO.ACCENT,
        "³": exports.MO.ACCENT,
        "´": exports.MO.ACCENT,
        "¸": exports.MO.ACCENT,
        "¹": exports.MO.ACCENT,
        "º": exports.MO.ACCENT,
        "ˆ": exports.MO.WIDEACCENT,
        "ˇ": exports.MO.WIDEACCENT,
        "ˉ": exports.MO.WIDEACCENT,
        "ˊ": exports.MO.ACCENT,
        "ˋ": exports.MO.ACCENT,
        "ˍ": exports.MO.WIDEACCENT,
        "˘": exports.MO.ACCENT,
        "˙": exports.MO.ACCENT,
        "˚": exports.MO.ACCENT,
        "˜": exports.MO.WIDEACCENT,
        "˝": exports.MO.ACCENT,
        "˷": exports.MO.WIDEACCENT,
        "̂": exports.MO.WIDEACCENT,
        "̑": exports.MO.ACCENT,
        "϶": exports.MO.REL,
        "‖": [0, 0, MmlNode_js_1.TEXCLASS.ORD, { fence: true, stretchy: true }],
        "’": [0, 0, MmlNode_js_1.TEXCLASS.CLOSE, { fence: true }],
        "‚": exports.MO.ACCENT,
        "‛": exports.MO.ACCENT,
        "”": [0, 0, MmlNode_js_1.TEXCLASS.CLOSE, { fence: true }],
        "„": exports.MO.ACCENT,
        "‟": exports.MO.ACCENT,
        "′": exports.MO.ORD,
        "″": exports.MO.ACCENT,
        "‴": exports.MO.ACCENT,
        "‵": exports.MO.ACCENT,
        "‶": exports.MO.ACCENT,
        "‷": exports.MO.ACCENT,
        "‾": exports.MO.WIDEACCENT,
        "⁗": exports.MO.ACCENT,
        "⃛": exports.MO.ACCENT,
        "⃜": exports.MO.ACCENT,
        "⌉": exports.MO.CLOSE,
        "⌋": exports.MO.CLOSE,
        "〉": exports.MO.CLOSE,
        "⎴": exports.MO.WIDEACCENT,
        "⎵": exports.MO.WIDEACCENT,
        "⏜": exports.MO.WIDEACCENT,
        "⏝": exports.MO.WIDEACCENT,
        "⏞": exports.MO.WIDEACCENT,
        "⏟": exports.MO.WIDEACCENT,
        "⏠": exports.MO.WIDEACCENT,
        "⏡": exports.MO.WIDEACCENT,
        "■": exports.MO.BIN3,
        "□": exports.MO.BIN3,
        "▪": exports.MO.BIN3,
        "▫": exports.MO.BIN3,
        "▭": exports.MO.BIN3,
        "▮": exports.MO.BIN3,
        "▯": exports.MO.BIN3,
        "▰": exports.MO.BIN3,
        "▱": exports.MO.BIN3,
        "▲": exports.MO.BIN4,
        "▴": exports.MO.BIN4,
        "▶": exports.MO.BIN4,
        "▷": exports.MO.BIN4,
        "▸": exports.MO.BIN4,
        "▼": exports.MO.BIN4,
        "▾": exports.MO.BIN4,
        "◀": exports.MO.BIN4,
        "◁": exports.MO.BIN4,
        "◂": exports.MO.BIN4,
        "◄": exports.MO.BIN4,
        "◅": exports.MO.BIN4,
        "◆": exports.MO.BIN4,
        "◇": exports.MO.BIN4,
        "◈": exports.MO.BIN4,
        "◉": exports.MO.BIN4,
        "◌": exports.MO.BIN4,
        "◍": exports.MO.BIN4,
        "◎": exports.MO.BIN4,
        "●": exports.MO.BIN4,
        "◖": exports.MO.BIN4,
        "◗": exports.MO.BIN4,
        "◦": exports.MO.BIN4,
        "♭": exports.MO.ORD02,
        "♮": exports.MO.ORD02,
        "♯": exports.MO.ORD02,
        "❳": exports.MO.CLOSE,
        "⟧": exports.MO.CLOSE,
        "⟩": exports.MO.CLOSE,
        "⟫": exports.MO.CLOSE,
        "⟭": exports.MO.CLOSE,
        "⟯": exports.MO.CLOSE,
        "⦀": [0, 0, MmlNode_js_1.TEXCLASS.ORD, { fence: true, stretchy: true }],
        "⦄": exports.MO.CLOSE,
        "⦆": exports.MO.CLOSE,
        "⦈": exports.MO.CLOSE,
        "⦊": exports.MO.CLOSE,
        "⦌": exports.MO.CLOSE,
        "⦎": exports.MO.CLOSE,
        "⦐": exports.MO.CLOSE,
        "⦒": exports.MO.CLOSE,
        "⦔": exports.MO.CLOSE,
        "⦖": exports.MO.CLOSE,
        "⦘": exports.MO.CLOSE,
        "⧽": exports.MO.CLOSE
      },
      infix: {
        "!=": exports.MO.BIN4,
        "#": exports.MO.ORD,
        "$": exports.MO.ORD,
        "%": [3, 3, MmlNode_js_1.TEXCLASS.ORD, null],
        "&&": exports.MO.BIN4,
        "": exports.MO.ORD,
        "*": exports.MO.BIN3,
        "**": OPDEF(1, 1),
        "*=": exports.MO.BIN4,
        "+": exports.MO.BIN4,
        "+=": exports.MO.BIN4,
        ",": [0, 3, MmlNode_js_1.TEXCLASS.PUNCT, { linebreakstyle: "after", separator: true }],
        "-": exports.MO.BIN4,
        "-=": exports.MO.BIN4,
        "->": exports.MO.BIN5,
        ".": [0, 3, MmlNode_js_1.TEXCLASS.PUNCT, { separator: true }],
        "/": exports.MO.ORD11,
        "//": OPDEF(1, 1),
        "/=": exports.MO.BIN4,
        ":": [1, 2, MmlNode_js_1.TEXCLASS.REL, null],
        ":=": exports.MO.BIN4,
        ";": [0, 3, MmlNode_js_1.TEXCLASS.PUNCT, { linebreakstyle: "after", separator: true }],
        "<": exports.MO.REL,
        "<=": exports.MO.BIN5,
        "<>": OPDEF(1, 1),
        "=": exports.MO.REL,
        "==": exports.MO.BIN4,
        ">": exports.MO.REL,
        ">=": exports.MO.BIN5,
        "?": [1, 1, MmlNode_js_1.TEXCLASS.CLOSE, null],
        "@": exports.MO.ORD11,
        "\\": exports.MO.ORD,
        "^": exports.MO.ORD11,
        "_": exports.MO.ORD11,
        "|": [2, 2, MmlNode_js_1.TEXCLASS.ORD, { fence: true, stretchy: true, symmetric: true }],
        "||": [2, 2, MmlNode_js_1.TEXCLASS.BIN, { fence: true, stretchy: true, symmetric: true }],
        "|||": [2, 2, MmlNode_js_1.TEXCLASS.ORD, { fence: true, stretchy: true, symmetric: true }],
        "±": exports.MO.BIN4,
        "·": exports.MO.BIN4,
        "×": exports.MO.BIN4,
        "÷": exports.MO.BIN4,
        "ʹ": exports.MO.ORD,
        "̀": exports.MO.ACCENT,
        "́": exports.MO.ACCENT,
        "̃": exports.MO.WIDEACCENT,
        "̄": exports.MO.ACCENT,
        "̆": exports.MO.ACCENT,
        "̇": exports.MO.ACCENT,
        "̈": exports.MO.ACCENT,
        "̌": exports.MO.ACCENT,
        "̲": exports.MO.WIDEACCENT,
        "̸": exports.MO.REL4,
        "―": [0, 0, MmlNode_js_1.TEXCLASS.ORD, { stretchy: true }],
        "‗": [0, 0, MmlNode_js_1.TEXCLASS.ORD, { stretchy: true }],
        "†": exports.MO.BIN3,
        "‡": exports.MO.BIN3,
        "•": exports.MO.BIN4,
        "…": exports.MO.INNER,
        "⁃": exports.MO.BIN4,
        "⁄": exports.MO.TALLBIN,
        "\u2061": exports.MO.NONE,
        "\u2062": exports.MO.NONE,
        "\u2063": [0, 0, MmlNode_js_1.TEXCLASS.NONE, { linebreakstyle: "after", separator: true }],
        "\u2064": exports.MO.NONE,
        "⃗": exports.MO.ACCENT,
        "ℑ": exports.MO.ORD,
        "ℓ": exports.MO.ORD,
        "℘": exports.MO.ORD,
        "ℜ": exports.MO.ORD,
        "←": exports.MO.WIDEREL,
        "↑": exports.MO.RELSTRETCH,
        "→": exports.MO.WIDEREL,
        "↓": exports.MO.RELSTRETCH,
        "↔": exports.MO.WIDEREL,
        "↕": exports.MO.RELSTRETCH,
        "↖": exports.MO.RELSTRETCH,
        "↗": exports.MO.RELSTRETCH,
        "↘": exports.MO.RELSTRETCH,
        "↙": exports.MO.RELSTRETCH,
        "↚": exports.MO.RELACCENT,
        "↛": exports.MO.RELACCENT,
        "↜": exports.MO.WIDEREL,
        "↝": exports.MO.WIDEREL,
        "↞": exports.MO.WIDEREL,
        "↟": exports.MO.WIDEREL,
        "↠": exports.MO.WIDEREL,
        "↡": exports.MO.RELSTRETCH,
        "↢": exports.MO.WIDEREL,
        "↣": exports.MO.WIDEREL,
        "↤": exports.MO.WIDEREL,
        "↥": exports.MO.RELSTRETCH,
        "↦": exports.MO.WIDEREL,
        "↧": exports.MO.RELSTRETCH,
        "↨": exports.MO.RELSTRETCH,
        "↩": exports.MO.WIDEREL,
        "↪": exports.MO.WIDEREL,
        "↫": exports.MO.WIDEREL,
        "↬": exports.MO.WIDEREL,
        "↭": exports.MO.WIDEREL,
        "↮": exports.MO.RELACCENT,
        "↯": exports.MO.RELSTRETCH,
        "↰": exports.MO.RELSTRETCH,
        "↱": exports.MO.RELSTRETCH,
        "↲": exports.MO.RELSTRETCH,
        "↳": exports.MO.RELSTRETCH,
        "↴": exports.MO.RELSTRETCH,
        "↵": exports.MO.RELSTRETCH,
        "↶": exports.MO.RELACCENT,
        "↷": exports.MO.RELACCENT,
        "↸": exports.MO.REL,
        "↹": exports.MO.WIDEREL,
        "↺": exports.MO.REL,
        "↻": exports.MO.REL,
        "↼": exports.MO.WIDEREL,
        "↽": exports.MO.WIDEREL,
        "↾": exports.MO.RELSTRETCH,
        "↿": exports.MO.RELSTRETCH,
        "⇀": exports.MO.WIDEREL,
        "⇁": exports.MO.WIDEREL,
        "⇂": exports.MO.RELSTRETCH,
        "⇃": exports.MO.RELSTRETCH,
        "⇄": exports.MO.WIDEREL,
        "⇅": exports.MO.RELSTRETCH,
        "⇆": exports.MO.WIDEREL,
        "⇇": exports.MO.WIDEREL,
        "⇈": exports.MO.RELSTRETCH,
        "⇉": exports.MO.WIDEREL,
        "⇊": exports.MO.RELSTRETCH,
        "⇋": exports.MO.WIDEREL,
        "⇌": exports.MO.WIDEREL,
        "⇍": exports.MO.RELACCENT,
        "⇎": exports.MO.RELACCENT,
        "⇏": exports.MO.RELACCENT,
        "⇐": exports.MO.WIDEREL,
        "⇑": exports.MO.RELSTRETCH,
        "⇒": exports.MO.WIDEREL,
        "⇓": exports.MO.RELSTRETCH,
        "⇔": exports.MO.WIDEREL,
        "⇕": exports.MO.RELSTRETCH,
        "⇖": exports.MO.RELSTRETCH,
        "⇗": exports.MO.RELSTRETCH,
        "⇘": exports.MO.RELSTRETCH,
        "⇙": exports.MO.RELSTRETCH,
        "⇚": exports.MO.WIDEREL,
        "⇛": exports.MO.WIDEREL,
        "⇜": exports.MO.WIDEREL,
        "⇝": exports.MO.WIDEREL,
        "⇞": exports.MO.REL,
        "⇟": exports.MO.REL,
        "⇠": exports.MO.WIDEREL,
        "⇡": exports.MO.RELSTRETCH,
        "⇢": exports.MO.WIDEREL,
        "⇣": exports.MO.RELSTRETCH,
        "⇤": exports.MO.WIDEREL,
        "⇥": exports.MO.WIDEREL,
        "⇦": exports.MO.WIDEREL,
        "⇧": exports.MO.RELSTRETCH,
        "⇨": exports.MO.WIDEREL,
        "⇩": exports.MO.RELSTRETCH,
        "⇪": exports.MO.RELSTRETCH,
        "⇫": exports.MO.RELSTRETCH,
        "⇬": exports.MO.RELSTRETCH,
        "⇭": exports.MO.RELSTRETCH,
        "⇮": exports.MO.RELSTRETCH,
        "⇯": exports.MO.RELSTRETCH,
        "⇰": exports.MO.WIDEREL,
        "⇱": exports.MO.REL,
        "⇲": exports.MO.REL,
        "⇳": exports.MO.RELSTRETCH,
        "⇴": exports.MO.RELACCENT,
        "⇵": exports.MO.RELSTRETCH,
        "⇶": exports.MO.WIDEREL,
        "⇷": exports.MO.RELACCENT,
        "⇸": exports.MO.RELACCENT,
        "⇹": exports.MO.RELACCENT,
        "⇺": exports.MO.RELACCENT,
        "⇻": exports.MO.RELACCENT,
        "⇼": exports.MO.RELACCENT,
        "⇽": exports.MO.WIDEREL,
        "⇾": exports.MO.WIDEREL,
        "⇿": exports.MO.WIDEREL,
        "∁": OPDEF(1, 2, MmlNode_js_1.TEXCLASS.ORD),
        "∅": exports.MO.ORD,
        "∆": exports.MO.BIN3,
        "∈": exports.MO.REL,
        "∉": exports.MO.REL,
        "∊": exports.MO.REL,
        "∋": exports.MO.REL,
        "∌": exports.MO.REL,
        "∍": exports.MO.REL,
        "∎": exports.MO.BIN3,
        "−": exports.MO.BIN4,
        "∓": exports.MO.BIN4,
        "∔": exports.MO.BIN4,
        "∕": exports.MO.TALLBIN,
        "∖": exports.MO.BIN4,
        "∗": exports.MO.BIN4,
        "∘": exports.MO.BIN4,
        "∙": exports.MO.BIN4,
        "∝": exports.MO.REL,
        "∞": exports.MO.ORD,
        "∟": exports.MO.REL,
        "∣": exports.MO.REL,
        "∤": exports.MO.REL,
        "∥": exports.MO.REL,
        "∦": exports.MO.REL,
        "∧": exports.MO.BIN4,
        "∨": exports.MO.BIN4,
        "∩": exports.MO.BIN4,
        "∪": exports.MO.BIN4,
        "∴": exports.MO.REL,
        "∵": exports.MO.REL,
        "∶": exports.MO.REL,
        "∷": exports.MO.REL,
        "∸": exports.MO.BIN4,
        "∹": exports.MO.REL,
        "∺": exports.MO.BIN4,
        "∻": exports.MO.REL,
        "∼": exports.MO.REL,
        "∽": exports.MO.REL,
        "∽̱": exports.MO.BIN3,
        "∾": exports.MO.REL,
        "∿": exports.MO.BIN3,
        "≀": exports.MO.BIN4,
        "≁": exports.MO.REL,
        "≂": exports.MO.REL,
        "≂̸": exports.MO.REL,
        "≃": exports.MO.REL,
        "≄": exports.MO.REL,
        "≅": exports.MO.REL,
        "≆": exports.MO.REL,
        "≇": exports.MO.REL,
        "≈": exports.MO.REL,
        "≉": exports.MO.REL,
        "≊": exports.MO.REL,
        "≋": exports.MO.REL,
        "≌": exports.MO.REL,
        "≍": exports.MO.REL,
        "≎": exports.MO.REL,
        "≎̸": exports.MO.REL,
        "≏": exports.MO.REL,
        "≏̸": exports.MO.REL,
        "≐": exports.MO.REL,
        "≑": exports.MO.REL,
        "≒": exports.MO.REL,
        "≓": exports.MO.REL,
        "≔": exports.MO.REL,
        "≕": exports.MO.REL,
        "≖": exports.MO.REL,
        "≗": exports.MO.REL,
        "≘": exports.MO.REL,
        "≙": exports.MO.REL,
        "≚": exports.MO.REL,
        "≛": exports.MO.REL,
        "≜": exports.MO.REL,
        "≝": exports.MO.REL,
        "≞": exports.MO.REL,
        "≟": exports.MO.REL,
        "≠": exports.MO.REL,
        "≡": exports.MO.REL,
        "≢": exports.MO.REL,
        "≣": exports.MO.REL,
        "≤": exports.MO.REL,
        "≥": exports.MO.REL,
        "≦": exports.MO.REL,
        "≦̸": exports.MO.REL,
        "≧": exports.MO.REL,
        "≨": exports.MO.REL,
        "≩": exports.MO.REL,
        "≪": exports.MO.REL,
        "≪̸": exports.MO.REL,
        "≫": exports.MO.REL,
        "≫̸": exports.MO.REL,
        "≬": exports.MO.REL,
        "≭": exports.MO.REL,
        "≮": exports.MO.REL,
        "≯": exports.MO.REL,
        "≰": exports.MO.REL,
        "≱": exports.MO.REL,
        "≲": exports.MO.REL,
        "≳": exports.MO.REL,
        "≴": exports.MO.REL,
        "≵": exports.MO.REL,
        "≶": exports.MO.REL,
        "≷": exports.MO.REL,
        "≸": exports.MO.REL,
        "≹": exports.MO.REL,
        "≺": exports.MO.REL,
        "≻": exports.MO.REL,
        "≼": exports.MO.REL,
        "≽": exports.MO.REL,
        "≾": exports.MO.REL,
        "≿": exports.MO.REL,
        "≿̸": exports.MO.REL,
        "⊀": exports.MO.REL,
        "⊁": exports.MO.REL,
        "⊂": exports.MO.REL,
        "⊂⃒": exports.MO.REL,
        "⊃": exports.MO.REL,
        "⊃⃒": exports.MO.REL,
        "⊄": exports.MO.REL,
        "⊅": exports.MO.REL,
        "⊆": exports.MO.REL,
        "⊇": exports.MO.REL,
        "⊈": exports.MO.REL,
        "⊉": exports.MO.REL,
        "⊊": exports.MO.REL,
        "⊋": exports.MO.REL,
        "⊌": exports.MO.BIN4,
        "⊍": exports.MO.BIN4,
        "⊎": exports.MO.BIN4,
        "⊏": exports.MO.REL,
        "⊏̸": exports.MO.REL,
        "⊐": exports.MO.REL,
        "⊐̸": exports.MO.REL,
        "⊑": exports.MO.REL,
        "⊒": exports.MO.REL,
        "⊓": exports.MO.BIN4,
        "⊔": exports.MO.BIN4,
        "⊕": exports.MO.BIN4,
        "⊖": exports.MO.BIN4,
        "⊗": exports.MO.BIN4,
        "⊘": exports.MO.BIN4,
        "⊙": exports.MO.BIN4,
        "⊚": exports.MO.BIN4,
        "⊛": exports.MO.BIN4,
        "⊜": exports.MO.BIN4,
        "⊝": exports.MO.BIN4,
        "⊞": exports.MO.BIN4,
        "⊟": exports.MO.BIN4,
        "⊠": exports.MO.BIN4,
        "⊡": exports.MO.BIN4,
        "⊢": exports.MO.REL,
        "⊣": exports.MO.REL,
        "⊤": exports.MO.ORD55,
        "⊥": exports.MO.REL,
        "⊦": exports.MO.REL,
        "⊧": exports.MO.REL,
        "⊨": exports.MO.REL,
        "⊩": exports.MO.REL,
        "⊪": exports.MO.REL,
        "⊫": exports.MO.REL,
        "⊬": exports.MO.REL,
        "⊭": exports.MO.REL,
        "⊮": exports.MO.REL,
        "⊯": exports.MO.REL,
        "⊰": exports.MO.REL,
        "⊱": exports.MO.REL,
        "⊲": exports.MO.REL,
        "⊳": exports.MO.REL,
        "⊴": exports.MO.REL,
        "⊵": exports.MO.REL,
        "⊶": exports.MO.REL,
        "⊷": exports.MO.REL,
        "⊸": exports.MO.REL,
        "⊹": exports.MO.REL,
        "⊺": exports.MO.BIN4,
        "⊻": exports.MO.BIN4,
        "⊼": exports.MO.BIN4,
        "⊽": exports.MO.BIN4,
        "⊾": exports.MO.BIN3,
        "⊿": exports.MO.BIN3,
        "⋄": exports.MO.BIN4,
        "⋅": exports.MO.BIN4,
        "⋆": exports.MO.BIN4,
        "⋇": exports.MO.BIN4,
        "⋈": exports.MO.REL,
        "⋉": exports.MO.BIN4,
        "⋊": exports.MO.BIN4,
        "⋋": exports.MO.BIN4,
        "⋌": exports.MO.BIN4,
        "⋍": exports.MO.REL,
        "⋎": exports.MO.BIN4,
        "⋏": exports.MO.BIN4,
        "⋐": exports.MO.REL,
        "⋑": exports.MO.REL,
        "⋒": exports.MO.BIN4,
        "⋓": exports.MO.BIN4,
        "⋔": exports.MO.REL,
        "⋕": exports.MO.REL,
        "⋖": exports.MO.REL,
        "⋗": exports.MO.REL,
        "⋘": exports.MO.REL,
        "⋙": exports.MO.REL,
        "⋚": exports.MO.REL,
        "⋛": exports.MO.REL,
        "⋜": exports.MO.REL,
        "⋝": exports.MO.REL,
        "⋞": exports.MO.REL,
        "⋟": exports.MO.REL,
        "⋠": exports.MO.REL,
        "⋡": exports.MO.REL,
        "⋢": exports.MO.REL,
        "⋣": exports.MO.REL,
        "⋤": exports.MO.REL,
        "⋥": exports.MO.REL,
        "⋦": exports.MO.REL,
        "⋧": exports.MO.REL,
        "⋨": exports.MO.REL,
        "⋩": exports.MO.REL,
        "⋪": exports.MO.REL,
        "⋫": exports.MO.REL,
        "⋬": exports.MO.REL,
        "⋭": exports.MO.REL,
        "⋮": exports.MO.ORD55,
        "⋯": exports.MO.INNER,
        "⋰": exports.MO.REL,
        "⋱": [5, 5, MmlNode_js_1.TEXCLASS.INNER, null],
        "⋲": exports.MO.REL,
        "⋳": exports.MO.REL,
        "⋴": exports.MO.REL,
        "⋵": exports.MO.REL,
        "⋶": exports.MO.REL,
        "⋷": exports.MO.REL,
        "⋸": exports.MO.REL,
        "⋹": exports.MO.REL,
        "⋺": exports.MO.REL,
        "⋻": exports.MO.REL,
        "⋼": exports.MO.REL,
        "⋽": exports.MO.REL,
        "⋾": exports.MO.REL,
        "⋿": exports.MO.REL,
        "⌅": exports.MO.BIN3,
        "⌆": exports.MO.BIN3,
        "⌢": exports.MO.REL4,
        "⌣": exports.MO.REL4,
        "〈": exports.MO.OPEN,
        "〉": exports.MO.CLOSE,
        "⎪": exports.MO.ORD,
        "⎯": [0, 0, MmlNode_js_1.TEXCLASS.ORD, { stretchy: true }],
        "⎰": exports.MO.OPEN,
        "⎱": exports.MO.CLOSE,
        "─": exports.MO.ORD,
        "△": exports.MO.BIN4,
        "▵": exports.MO.BIN4,
        "▹": exports.MO.BIN4,
        "▽": exports.MO.BIN4,
        "▿": exports.MO.BIN4,
        "◃": exports.MO.BIN4,
        "◯": exports.MO.BIN3,
        "♠": exports.MO.ORD,
        "♡": exports.MO.ORD,
        "♢": exports.MO.ORD,
        "♣": exports.MO.ORD,
        "❘": exports.MO.REL,
        "⟰": exports.MO.RELSTRETCH,
        "⟱": exports.MO.RELSTRETCH,
        "⟵": exports.MO.WIDEREL,
        "⟶": exports.MO.WIDEREL,
        "⟷": exports.MO.WIDEREL,
        "⟸": exports.MO.WIDEREL,
        "⟹": exports.MO.WIDEREL,
        "⟺": exports.MO.WIDEREL,
        "⟻": exports.MO.WIDEREL,
        "⟼": exports.MO.WIDEREL,
        "⟽": exports.MO.WIDEREL,
        "⟾": exports.MO.WIDEREL,
        "⟿": exports.MO.WIDEREL,
        "⤀": exports.MO.RELACCENT,
        "⤁": exports.MO.RELACCENT,
        "⤂": exports.MO.RELACCENT,
        "⤃": exports.MO.RELACCENT,
        "⤄": exports.MO.RELACCENT,
        "⤅": exports.MO.RELACCENT,
        "⤆": exports.MO.RELACCENT,
        "⤇": exports.MO.RELACCENT,
        "⤈": exports.MO.REL,
        "⤉": exports.MO.REL,
        "⤊": exports.MO.RELSTRETCH,
        "⤋": exports.MO.RELSTRETCH,
        "⤌": exports.MO.WIDEREL,
        "⤍": exports.MO.WIDEREL,
        "⤎": exports.MO.WIDEREL,
        "⤏": exports.MO.WIDEREL,
        "⤐": exports.MO.WIDEREL,
        "⤑": exports.MO.RELACCENT,
        "⤒": exports.MO.RELSTRETCH,
        "⤓": exports.MO.RELSTRETCH,
        "⤔": exports.MO.RELACCENT,
        "⤕": exports.MO.RELACCENT,
        "⤖": exports.MO.RELACCENT,
        "⤗": exports.MO.RELACCENT,
        "⤘": exports.MO.RELACCENT,
        "⤙": exports.MO.RELACCENT,
        "⤚": exports.MO.RELACCENT,
        "⤛": exports.MO.RELACCENT,
        "⤜": exports.MO.RELACCENT,
        "⤝": exports.MO.RELACCENT,
        "⤞": exports.MO.RELACCENT,
        "⤟": exports.MO.RELACCENT,
        "⤠": exports.MO.RELACCENT,
        "⤡": exports.MO.RELSTRETCH,
        "⤢": exports.MO.RELSTRETCH,
        "⤣": exports.MO.REL,
        "⤤": exports.MO.REL,
        "⤥": exports.MO.REL,
        "⤦": exports.MO.REL,
        "⤧": exports.MO.REL,
        "⤨": exports.MO.REL,
        "⤩": exports.MO.REL,
        "⤪": exports.MO.REL,
        "⤫": exports.MO.REL,
        "⤬": exports.MO.REL,
        "⤭": exports.MO.REL,
        "⤮": exports.MO.REL,
        "⤯": exports.MO.REL,
        "⤰": exports.MO.REL,
        "⤱": exports.MO.REL,
        "⤲": exports.MO.REL,
        "⤳": exports.MO.RELACCENT,
        "⤴": exports.MO.REL,
        "⤵": exports.MO.REL,
        "⤶": exports.MO.REL,
        "⤷": exports.MO.REL,
        "⤸": exports.MO.REL,
        "⤹": exports.MO.REL,
        "⤺": exports.MO.RELACCENT,
        "⤻": exports.MO.RELACCENT,
        "⤼": exports.MO.RELACCENT,
        "⤽": exports.MO.RELACCENT,
        "⤾": exports.MO.REL,
        "⤿": exports.MO.REL,
        "⥀": exports.MO.REL,
        "⥁": exports.MO.REL,
        "⥂": exports.MO.RELACCENT,
        "⥃": exports.MO.RELACCENT,
        "⥄": exports.MO.RELACCENT,
        "⥅": exports.MO.RELACCENT,
        "⥆": exports.MO.RELACCENT,
        "⥇": exports.MO.RELACCENT,
        "⥈": exports.MO.RELACCENT,
        "⥉": exports.MO.REL,
        "⥊": exports.MO.RELACCENT,
        "⥋": exports.MO.RELACCENT,
        "⥌": exports.MO.REL,
        "⥍": exports.MO.REL,
        "⥎": exports.MO.WIDEREL,
        "⥏": exports.MO.RELSTRETCH,
        "⥐": exports.MO.WIDEREL,
        "⥑": exports.MO.RELSTRETCH,
        "⥒": exports.MO.WIDEREL,
        "⥓": exports.MO.WIDEREL,
        "⥔": exports.MO.RELSTRETCH,
        "⥕": exports.MO.RELSTRETCH,
        "⥖": exports.MO.RELSTRETCH,
        "⥗": exports.MO.RELSTRETCH,
        "⥘": exports.MO.RELSTRETCH,
        "⥙": exports.MO.RELSTRETCH,
        "⥚": exports.MO.WIDEREL,
        "⥛": exports.MO.WIDEREL,
        "⥜": exports.MO.RELSTRETCH,
        "⥝": exports.MO.RELSTRETCH,
        "⥞": exports.MO.WIDEREL,
        "⥟": exports.MO.WIDEREL,
        "⥠": exports.MO.RELSTRETCH,
        "⥡": exports.MO.RELSTRETCH,
        "⥢": exports.MO.RELACCENT,
        "⥣": exports.MO.REL,
        "⥤": exports.MO.RELACCENT,
        "⥥": exports.MO.REL,
        "⥦": exports.MO.RELACCENT,
        "⥧": exports.MO.RELACCENT,
        "⥨": exports.MO.RELACCENT,
        "⥩": exports.MO.RELACCENT,
        "⥪": exports.MO.RELACCENT,
        "⥫": exports.MO.RELACCENT,
        "⥬": exports.MO.RELACCENT,
        "⥭": exports.MO.RELACCENT,
        "⥮": exports.MO.RELSTRETCH,
        "⥯": exports.MO.RELSTRETCH,
        "⥰": exports.MO.RELACCENT,
        "⥱": exports.MO.RELACCENT,
        "⥲": exports.MO.RELACCENT,
        "⥳": exports.MO.RELACCENT,
        "⥴": exports.MO.RELACCENT,
        "⥵": exports.MO.RELACCENT,
        "⥶": exports.MO.RELACCENT,
        "⥷": exports.MO.RELACCENT,
        "⥸": exports.MO.RELACCENT,
        "⥹": exports.MO.RELACCENT,
        "⥺": exports.MO.RELACCENT,
        "⥻": exports.MO.RELACCENT,
        "⥼": exports.MO.RELACCENT,
        "⥽": exports.MO.RELACCENT,
        "⥾": exports.MO.REL,
        "⥿": exports.MO.REL,
        "⦁": exports.MO.BIN3,
        "⦂": exports.MO.BIN3,
        "⦙": exports.MO.BIN3,
        "⦚": exports.MO.BIN3,
        "⦛": exports.MO.BIN3,
        "⦜": exports.MO.BIN3,
        "⦝": exports.MO.BIN3,
        "⦞": exports.MO.BIN3,
        "⦟": exports.MO.BIN3,
        "⦠": exports.MO.BIN3,
        "⦡": exports.MO.BIN3,
        "⦢": exports.MO.BIN3,
        "⦣": exports.MO.BIN3,
        "⦤": exports.MO.BIN3,
        "⦥": exports.MO.BIN3,
        "⦦": exports.MO.BIN3,
        "⦧": exports.MO.BIN3,
        "⦨": exports.MO.BIN3,
        "⦩": exports.MO.BIN3,
        "⦪": exports.MO.BIN3,
        "⦫": exports.MO.BIN3,
        "⦬": exports.MO.BIN3,
        "⦭": exports.MO.BIN3,
        "⦮": exports.MO.BIN3,
        "⦯": exports.MO.BIN3,
        "⦰": exports.MO.BIN3,
        "⦱": exports.MO.BIN3,
        "⦲": exports.MO.BIN3,
        "⦳": exports.MO.BIN3,
        "⦴": exports.MO.BIN3,
        "⦵": exports.MO.BIN3,
        "⦶": exports.MO.BIN4,
        "⦷": exports.MO.BIN4,
        "⦸": exports.MO.BIN4,
        "⦹": exports.MO.BIN4,
        "⦺": exports.MO.BIN4,
        "⦻": exports.MO.BIN4,
        "⦼": exports.MO.BIN4,
        "⦽": exports.MO.BIN4,
        "⦾": exports.MO.BIN4,
        "⦿": exports.MO.BIN4,
        "⧀": exports.MO.REL,
        "⧁": exports.MO.REL,
        "⧂": exports.MO.BIN3,
        "⧃": exports.MO.BIN3,
        "⧄": exports.MO.BIN4,
        "⧅": exports.MO.BIN4,
        "⧆": exports.MO.BIN4,
        "⧇": exports.MO.BIN4,
        "⧈": exports.MO.BIN4,
        "⧉": exports.MO.BIN3,
        "⧊": exports.MO.BIN3,
        "⧋": exports.MO.BIN3,
        "⧌": exports.MO.BIN3,
        "⧍": exports.MO.BIN3,
        "⧎": exports.MO.REL,
        "⧏": exports.MO.REL,
        "⧏̸": exports.MO.REL,
        "⧐": exports.MO.REL,
        "⧐̸": exports.MO.REL,
        "⧑": exports.MO.REL,
        "⧒": exports.MO.REL,
        "⧓": exports.MO.REL,
        "⧔": exports.MO.REL,
        "⧕": exports.MO.REL,
        "⧖": exports.MO.BIN4,
        "⧗": exports.MO.BIN4,
        "⧘": exports.MO.BIN3,
        "⧙": exports.MO.BIN3,
        "⧛": exports.MO.BIN3,
        "⧜": exports.MO.BIN3,
        "⧝": exports.MO.BIN3,
        "⧞": exports.MO.REL,
        "⧟": exports.MO.BIN3,
        "⧠": exports.MO.BIN3,
        "⧡": exports.MO.REL,
        "⧢": exports.MO.BIN4,
        "⧣": exports.MO.REL,
        "⧤": exports.MO.REL,
        "⧥": exports.MO.REL,
        "⧦": exports.MO.REL,
        "⧧": exports.MO.BIN3,
        "⧨": exports.MO.BIN3,
        "⧩": exports.MO.BIN3,
        "⧪": exports.MO.BIN3,
        "⧫": exports.MO.BIN3,
        "⧬": exports.MO.BIN3,
        "⧭": exports.MO.BIN3,
        "⧮": exports.MO.BIN3,
        "⧯": exports.MO.BIN3,
        "⧰": exports.MO.BIN3,
        "⧱": exports.MO.BIN3,
        "⧲": exports.MO.BIN3,
        "⧳": exports.MO.BIN3,
        "⧴": exports.MO.REL,
        "⧵": exports.MO.BIN4,
        "⧶": exports.MO.BIN4,
        "⧷": exports.MO.BIN4,
        "⧸": exports.MO.BIN3,
        "⧹": exports.MO.BIN3,
        "⧺": exports.MO.BIN3,
        "⧻": exports.MO.BIN3,
        "⧾": exports.MO.BIN4,
        "⧿": exports.MO.BIN4,
        "⨝": exports.MO.BIN3,
        "⨞": exports.MO.BIN3,
        "⨟": exports.MO.BIN3,
        "⨠": exports.MO.BIN3,
        "⨡": exports.MO.BIN3,
        "⨢": exports.MO.BIN4,
        "⨣": exports.MO.BIN4,
        "⨤": exports.MO.BIN4,
        "⨥": exports.MO.BIN4,
        "⨦": exports.MO.BIN4,
        "⨧": exports.MO.BIN4,
        "⨨": exports.MO.BIN4,
        "⨩": exports.MO.BIN4,
        "⨪": exports.MO.BIN4,
        "⨫": exports.MO.BIN4,
        "⨬": exports.MO.BIN4,
        "⨭": exports.MO.BIN4,
        "⨮": exports.MO.BIN4,
        "⨯": exports.MO.BIN4,
        "⨰": exports.MO.BIN4,
        "⨱": exports.MO.BIN4,
        "⨲": exports.MO.BIN4,
        "⨳": exports.MO.BIN4,
        "⨴": exports.MO.BIN4,
        "⨵": exports.MO.BIN4,
        "⨶": exports.MO.BIN4,
        "⨷": exports.MO.BIN4,
        "⨸": exports.MO.BIN4,
        "⨹": exports.MO.BIN4,
        "⨺": exports.MO.BIN4,
        "⨻": exports.MO.BIN4,
        "⨼": exports.MO.BIN4,
        "⨽": exports.MO.BIN4,
        "⨾": exports.MO.BIN4,
        "⨿": exports.MO.BIN4,
        "⩀": exports.MO.BIN4,
        "⩁": exports.MO.BIN4,
        "⩂": exports.MO.BIN4,
        "⩃": exports.MO.BIN4,
        "⩄": exports.MO.BIN4,
        "⩅": exports.MO.BIN4,
        "⩆": exports.MO.BIN4,
        "⩇": exports.MO.BIN4,
        "⩈": exports.MO.BIN4,
        "⩉": exports.MO.BIN4,
        "⩊": exports.MO.BIN4,
        "⩋": exports.MO.BIN4,
        "⩌": exports.MO.BIN4,
        "⩍": exports.MO.BIN4,
        "⩎": exports.MO.BIN4,
        "⩏": exports.MO.BIN4,
        "⩐": exports.MO.BIN4,
        "⩑": exports.MO.BIN4,
        "⩒": exports.MO.BIN4,
        "⩓": exports.MO.BIN4,
        "⩔": exports.MO.BIN4,
        "⩕": exports.MO.BIN4,
        "⩖": exports.MO.BIN4,
        "⩗": exports.MO.BIN4,
        "⩘": exports.MO.BIN4,
        "⩙": exports.MO.REL,
        "⩚": exports.MO.BIN4,
        "⩛": exports.MO.BIN4,
        "⩜": exports.MO.BIN4,
        "⩝": exports.MO.BIN4,
        "⩞": exports.MO.BIN4,
        "⩟": exports.MO.BIN4,
        "⩠": exports.MO.BIN4,
        "⩡": exports.MO.BIN4,
        "⩢": exports.MO.BIN4,
        "⩣": exports.MO.BIN4,
        "⩤": exports.MO.BIN4,
        "⩥": exports.MO.BIN4,
        "⩦": exports.MO.REL,
        "⩧": exports.MO.REL,
        "⩨": exports.MO.REL,
        "⩩": exports.MO.REL,
        "⩪": exports.MO.REL,
        "⩫": exports.MO.REL,
        "⩬": exports.MO.REL,
        "⩭": exports.MO.REL,
        "⩮": exports.MO.REL,
        "⩯": exports.MO.REL,
        "⩰": exports.MO.REL,
        "⩱": exports.MO.BIN4,
        "⩲": exports.MO.BIN4,
        "⩳": exports.MO.REL,
        "⩴": exports.MO.REL,
        "⩵": exports.MO.REL,
        "⩶": exports.MO.REL,
        "⩷": exports.MO.REL,
        "⩸": exports.MO.REL,
        "⩹": exports.MO.REL,
        "⩺": exports.MO.REL,
        "⩻": exports.MO.REL,
        "⩼": exports.MO.REL,
        "⩽": exports.MO.REL,
        "⩽̸": exports.MO.REL,
        "⩾": exports.MO.REL,
        "⩾̸": exports.MO.REL,
        "⩿": exports.MO.REL,
        "⪀": exports.MO.REL,
        "⪁": exports.MO.REL,
        "⪂": exports.MO.REL,
        "⪃": exports.MO.REL,
        "⪄": exports.MO.REL,
        "⪅": exports.MO.REL,
        "⪆": exports.MO.REL,
        "⪇": exports.MO.REL,
        "⪈": exports.MO.REL,
        "⪉": exports.MO.REL,
        "⪊": exports.MO.REL,
        "⪋": exports.MO.REL,
        "⪌": exports.MO.REL,
        "⪍": exports.MO.REL,
        "⪎": exports.MO.REL,
        "⪏": exports.MO.REL,
        "⪐": exports.MO.REL,
        "⪑": exports.MO.REL,
        "⪒": exports.MO.REL,
        "⪓": exports.MO.REL,
        "⪔": exports.MO.REL,
        "⪕": exports.MO.REL,
        "⪖": exports.MO.REL,
        "⪗": exports.MO.REL,
        "⪘": exports.MO.REL,
        "⪙": exports.MO.REL,
        "⪚": exports.MO.REL,
        "⪛": exports.MO.REL,
        "⪜": exports.MO.REL,
        "⪝": exports.MO.REL,
        "⪞": exports.MO.REL,
        "⪟": exports.MO.REL,
        "⪠": exports.MO.REL,
        "⪡": exports.MO.REL,
        "⪡̸": exports.MO.REL,
        "⪢": exports.MO.REL,
        "⪢̸": exports.MO.REL,
        "⪣": exports.MO.REL,
        "⪤": exports.MO.REL,
        "⪥": exports.MO.REL,
        "⪦": exports.MO.REL,
        "⪧": exports.MO.REL,
        "⪨": exports.MO.REL,
        "⪩": exports.MO.REL,
        "⪪": exports.MO.REL,
        "⪫": exports.MO.REL,
        "⪬": exports.MO.REL,
        "⪭": exports.MO.REL,
        "⪮": exports.MO.REL,
        "⪯": exports.MO.REL,
        "⪯̸": exports.MO.REL,
        "⪰": exports.MO.REL,
        "⪰̸": exports.MO.REL,
        "⪱": exports.MO.REL,
        "⪲": exports.MO.REL,
        "⪳": exports.MO.REL,
        "⪴": exports.MO.REL,
        "⪵": exports.MO.REL,
        "⪶": exports.MO.REL,
        "⪷": exports.MO.REL,
        "⪸": exports.MO.REL,
        "⪹": exports.MO.REL,
        "⪺": exports.MO.REL,
        "⪻": exports.MO.REL,
        "⪼": exports.MO.REL,
        "⪽": exports.MO.REL,
        "⪾": exports.MO.REL,
        "⪿": exports.MO.REL,
        "⫀": exports.MO.REL,
        "⫁": exports.MO.REL,
        "⫂": exports.MO.REL,
        "⫃": exports.MO.REL,
        "⫄": exports.MO.REL,
        "⫅": exports.MO.REL,
        "⫆": exports.MO.REL,
        "⫇": exports.MO.REL,
        "⫈": exports.MO.REL,
        "⫉": exports.MO.REL,
        "⫊": exports.MO.REL,
        "⫋": exports.MO.REL,
        "⫌": exports.MO.REL,
        "⫍": exports.MO.REL,
        "⫎": exports.MO.REL,
        "⫏": exports.MO.REL,
        "⫐": exports.MO.REL,
        "⫑": exports.MO.REL,
        "⫒": exports.MO.REL,
        "⫓": exports.MO.REL,
        "⫔": exports.MO.REL,
        "⫕": exports.MO.REL,
        "⫖": exports.MO.REL,
        "⫗": exports.MO.REL,
        "⫘": exports.MO.REL,
        "⫙": exports.MO.REL,
        "⫚": exports.MO.REL,
        "⫛": exports.MO.REL,
        "⫝": exports.MO.REL,
        "⫝̸": exports.MO.REL,
        "⫞": exports.MO.REL,
        "⫟": exports.MO.REL,
        "⫠": exports.MO.REL,
        "⫡": exports.MO.REL,
        "⫢": exports.MO.REL,
        "⫣": exports.MO.REL,
        "⫤": exports.MO.REL,
        "⫥": exports.MO.REL,
        "⫦": exports.MO.REL,
        "⫧": exports.MO.REL,
        "⫨": exports.MO.REL,
        "⫩": exports.MO.REL,
        "⫪": exports.MO.REL,
        "⫫": exports.MO.REL,
        "⫬": exports.MO.REL,
        "⫭": exports.MO.REL,
        "⫮": exports.MO.REL,
        "⫯": exports.MO.REL,
        "⫰": exports.MO.REL,
        "⫱": exports.MO.REL,
        "⫲": exports.MO.REL,
        "⫳": exports.MO.REL,
        "⫴": exports.MO.BIN4,
        "⫵": exports.MO.BIN4,
        "⫶": exports.MO.BIN4,
        "⫷": exports.MO.REL,
        "⫸": exports.MO.REL,
        "⫹": exports.MO.REL,
        "⫺": exports.MO.REL,
        "⫻": exports.MO.BIN4,
        "⫽": exports.MO.BIN4,
        "⫾": exports.MO.BIN3,
        "⭅": exports.MO.RELSTRETCH,
        "⭆": exports.MO.RELSTRETCH,
        "〈": exports.MO.OPEN,
        "〉": exports.MO.CLOSE,
        "︷": exports.MO.WIDEACCENT,
        "︸": exports.MO.WIDEACCENT
      }
    };
    exports.OPTABLE.infix["^"] = exports.MO.WIDEREL;
    exports.OPTABLE.infix["_"] = exports.MO.WIDEREL;
    exports.OPTABLE.infix["⫝̸"] = exports.MO.REL;
  }
});

// node_modules/mathjax-full/js/core/MmlTree/MmlNodes/mo.js
var require_mo = __commonJS({
  "node_modules/mathjax-full/js/core/MmlTree/MmlNodes/mo.js"(exports) {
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
    exports.MmlMo = void 0;
    var MmlNode_js_1 = require_MmlNode();
    var OperatorDictionary_js_1 = require_OperatorDictionary();
    var string_js_1 = require_string();
    var MmlMo = (function(_super) {
      __extends(MmlMo2, _super);
      function MmlMo2() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this._texClass = null;
        _this.lspace = 5 / 18;
        _this.rspace = 5 / 18;
        return _this;
      }
      Object.defineProperty(MmlMo2.prototype, "texClass", {
        get: function() {
          if (this._texClass === null) {
            var mo = this.getText();
            var _a = __read(this.handleExplicitForm(this.getForms()), 3), form1 = _a[0], form2 = _a[1], form3 = _a[2];
            var OPTABLE_1 = this.constructor.OPTABLE;
            var def = OPTABLE_1[form1][mo] || OPTABLE_1[form2][mo] || OPTABLE_1[form3][mo];
            return def ? def[2] : MmlNode_js_1.TEXCLASS.REL;
          }
          return this._texClass;
        },
        set: function(value) {
          this._texClass = value;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(MmlMo2.prototype, "kind", {
        get: function() {
          return "mo";
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(MmlMo2.prototype, "isEmbellished", {
        get: function() {
          return true;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(MmlMo2.prototype, "hasNewLine", {
        get: function() {
          return this.attributes.get("linebreak") === "newline";
        },
        enumerable: false,
        configurable: true
      });
      MmlMo2.prototype.coreParent = function() {
        var embellished = this;
        var parent = this;
        var math = this.factory.getNodeClass("math");
        while (parent && parent.isEmbellished && parent.coreMO() === this && !(parent instanceof math)) {
          embellished = parent;
          parent = parent.parent;
        }
        return embellished;
      };
      MmlMo2.prototype.coreText = function(parent) {
        if (!parent) {
          return "";
        }
        if (parent.isEmbellished) {
          return parent.coreMO().getText();
        }
        while (((parent.isKind("mrow") || parent.isKind("TeXAtom") && parent.texClass !== MmlNode_js_1.TEXCLASS.VCENTER || parent.isKind("mstyle") || parent.isKind("mphantom")) && parent.childNodes.length === 1 || parent.isKind("munderover")) && parent.childNodes[0]) {
          parent = parent.childNodes[0];
        }
        return parent.isToken ? parent.getText() : "";
      };
      MmlMo2.prototype.hasSpacingAttributes = function() {
        return this.attributes.isSet("lspace") || this.attributes.isSet("rspace");
      };
      Object.defineProperty(MmlMo2.prototype, "isAccent", {
        get: function() {
          var accent = false;
          var node = this.coreParent().parent;
          if (node) {
            var key = node.isKind("mover") ? node.childNodes[node.over].coreMO() ? "accent" : "" : node.isKind("munder") ? node.childNodes[node.under].coreMO() ? "accentunder" : "" : node.isKind("munderover") ? this === node.childNodes[node.over].coreMO() ? "accent" : this === node.childNodes[node.under].coreMO() ? "accentunder" : "" : "";
            if (key) {
              var value = node.attributes.getExplicit(key);
              accent = value !== void 0 ? accent : this.attributes.get("accent");
            }
          }
          return accent;
        },
        enumerable: false,
        configurable: true
      });
      MmlMo2.prototype.setTeXclass = function(prev) {
        var _a = this.attributes.getList("form", "fence"), form = _a.form, fence = _a.fence;
        if (this.getProperty("texClass") === void 0 && (this.attributes.isSet("lspace") || this.attributes.isSet("rspace"))) {
          return null;
        }
        if (fence && this.texClass === MmlNode_js_1.TEXCLASS.REL) {
          if (form === "prefix") {
            this.texClass = MmlNode_js_1.TEXCLASS.OPEN;
          }
          if (form === "postfix") {
            this.texClass = MmlNode_js_1.TEXCLASS.CLOSE;
          }
        }
        return this.adjustTeXclass(prev);
      };
      MmlMo2.prototype.adjustTeXclass = function(prev) {
        var texClass = this.texClass;
        var prevClass = this.prevClass;
        if (texClass === MmlNode_js_1.TEXCLASS.NONE) {
          return prev;
        }
        if (prev) {
          if (prev.getProperty("autoOP") && (texClass === MmlNode_js_1.TEXCLASS.BIN || texClass === MmlNode_js_1.TEXCLASS.REL)) {
            prevClass = prev.texClass = MmlNode_js_1.TEXCLASS.ORD;
          }
          prevClass = this.prevClass = prev.texClass || MmlNode_js_1.TEXCLASS.ORD;
          this.prevLevel = this.attributes.getInherited("scriptlevel");
        } else {
          prevClass = this.prevClass = MmlNode_js_1.TEXCLASS.NONE;
        }
        if (texClass === MmlNode_js_1.TEXCLASS.BIN && (prevClass === MmlNode_js_1.TEXCLASS.NONE || prevClass === MmlNode_js_1.TEXCLASS.BIN || prevClass === MmlNode_js_1.TEXCLASS.OP || prevClass === MmlNode_js_1.TEXCLASS.REL || prevClass === MmlNode_js_1.TEXCLASS.OPEN || prevClass === MmlNode_js_1.TEXCLASS.PUNCT)) {
          this.texClass = MmlNode_js_1.TEXCLASS.ORD;
        } else if (prevClass === MmlNode_js_1.TEXCLASS.BIN && (texClass === MmlNode_js_1.TEXCLASS.REL || texClass === MmlNode_js_1.TEXCLASS.CLOSE || texClass === MmlNode_js_1.TEXCLASS.PUNCT)) {
          prev.texClass = this.prevClass = MmlNode_js_1.TEXCLASS.ORD;
        } else if (texClass === MmlNode_js_1.TEXCLASS.BIN) {
          var child = this;
          var parent_1 = this.parent;
          while (parent_1 && parent_1.parent && parent_1.isEmbellished && (parent_1.childNodes.length === 1 || !parent_1.isKind("mrow") && parent_1.core() === child)) {
            child = parent_1;
            parent_1 = parent_1.parent;
          }
          if (parent_1.childNodes[parent_1.childNodes.length - 1] === child) {
            this.texClass = MmlNode_js_1.TEXCLASS.ORD;
          }
        }
        return this;
      };
      MmlMo2.prototype.setInheritedAttributes = function(attributes, display, level, prime) {
        if (attributes === void 0) {
          attributes = {};
        }
        if (display === void 0) {
          display = false;
        }
        if (level === void 0) {
          level = 0;
        }
        if (prime === void 0) {
          prime = false;
        }
        _super.prototype.setInheritedAttributes.call(this, attributes, display, level, prime);
        var mo = this.getText();
        this.checkOperatorTable(mo);
        this.checkPseudoScripts(mo);
        this.checkPrimes(mo);
        this.checkMathAccent(mo);
      };
      MmlMo2.prototype.checkOperatorTable = function(mo) {
        var e_1, _a;
        var _b = __read(this.handleExplicitForm(this.getForms()), 3), form1 = _b[0], form2 = _b[1], form3 = _b[2];
        this.attributes.setInherited("form", form1);
        var OPTABLE = this.constructor.OPTABLE;
        var def = OPTABLE[form1][mo] || OPTABLE[form2][mo] || OPTABLE[form3][mo];
        if (def) {
          if (this.getProperty("texClass") === void 0) {
            this.texClass = def[2];
          }
          try {
            for (var _c = __values(Object.keys(def[3] || {})), _d = _c.next(); !_d.done; _d = _c.next()) {
              var name_1 = _d.value;
              this.attributes.setInherited(name_1, def[3][name_1]);
            }
          } catch (e_1_1) {
            e_1 = { error: e_1_1 };
          } finally {
            try {
              if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
            } finally {
              if (e_1) throw e_1.error;
            }
          }
          this.lspace = (def[0] + 1) / 18;
          this.rspace = (def[1] + 1) / 18;
        } else {
          var range = (0, OperatorDictionary_js_1.getRange)(mo);
          if (range) {
            if (this.getProperty("texClass") === void 0) {
              this.texClass = range[2];
            }
            var spacing = this.constructor.MMLSPACING[range[2]];
            this.lspace = (spacing[0] + 1) / 18;
            this.rspace = (spacing[1] + 1) / 18;
          }
        }
      };
      MmlMo2.prototype.getForms = function() {
        var core = this;
        var parent = this.parent;
        var Parent = this.Parent;
        while (Parent && Parent.isEmbellished) {
          core = parent;
          parent = Parent.parent;
          Parent = Parent.Parent;
        }
        if (parent && parent.isKind("mrow") && parent.nonSpaceLength() !== 1) {
          if (parent.firstNonSpace() === core) {
            return ["prefix", "infix", "postfix"];
          }
          if (parent.lastNonSpace() === core) {
            return ["postfix", "infix", "prefix"];
          }
        }
        return ["infix", "prefix", "postfix"];
      };
      MmlMo2.prototype.handleExplicitForm = function(forms) {
        if (this.attributes.isSet("form")) {
          var form_1 = this.attributes.get("form");
          forms = [form_1].concat(forms.filter(function(name) {
            return name !== form_1;
          }));
        }
        return forms;
      };
      MmlMo2.prototype.checkPseudoScripts = function(mo) {
        var PSEUDOSCRIPTS = this.constructor.pseudoScripts;
        if (!mo.match(PSEUDOSCRIPTS))
          return;
        var parent = this.coreParent().Parent;
        var isPseudo = !parent || !(parent.isKind("msubsup") && !parent.isKind("msub"));
        this.setProperty("pseudoscript", isPseudo);
        if (isPseudo) {
          this.attributes.setInherited("lspace", 0);
          this.attributes.setInherited("rspace", 0);
        }
      };
      MmlMo2.prototype.checkPrimes = function(mo) {
        var PRIMES = this.constructor.primes;
        if (!mo.match(PRIMES))
          return;
        var REMAP = this.constructor.remapPrimes;
        var primes = (0, string_js_1.unicodeString)((0, string_js_1.unicodeChars)(mo).map(function(c) {
          return REMAP[c];
        }));
        this.setProperty("primes", primes);
      };
      MmlMo2.prototype.checkMathAccent = function(mo) {
        var parent = this.Parent;
        if (this.getProperty("mathaccent") !== void 0 || !parent || !parent.isKind("munderover"))
          return;
        var base = parent.childNodes[0];
        if (base.isEmbellished && base.coreMO() === this)
          return;
        var MATHACCENT = this.constructor.mathaccents;
        if (mo.match(MATHACCENT)) {
          this.setProperty("mathaccent", true);
        }
      };
      MmlMo2.defaults = __assign(__assign({}, MmlNode_js_1.AbstractMmlTokenNode.defaults), { form: "infix", fence: false, separator: false, lspace: "thickmathspace", rspace: "thickmathspace", stretchy: false, symmetric: false, maxsize: "infinity", minsize: "0em", largeop: false, movablelimits: false, accent: false, linebreak: "auto", lineleading: "1ex", linebreakstyle: "before", indentalign: "auto", indentshift: "0", indenttarget: "", indentalignfirst: "indentalign", indentshiftfirst: "indentshift", indentalignlast: "indentalign", indentshiftlast: "indentshift" });
      MmlMo2.MMLSPACING = OperatorDictionary_js_1.MMLSPACING;
      MmlMo2.OPTABLE = OperatorDictionary_js_1.OPTABLE;
      MmlMo2.pseudoScripts = new RegExp([
        "^[\"'*`",
        "ª",
        "°",
        "²-´",
        "¹",
        "º",
        "‘-‟",
        "′-‷⁗",
        "⁰ⁱ",
        "⁴-ⁿ",
        "₀-₎",
        "]+$"
      ].join(""));
      MmlMo2.primes = new RegExp([
        "^[\"'`",
        "‘-‟",
        "]+$"
      ].join(""));
      MmlMo2.remapPrimes = {
        34: 8243,
        39: 8242,
        96: 8245,
        8216: 8245,
        8217: 8242,
        8218: 8242,
        8219: 8245,
        8220: 8246,
        8221: 8243,
        8222: 8243,
        8223: 8246
      };
      MmlMo2.mathaccents = new RegExp([
        "^[",
        "´́ˊ",
        "`̀ˋ",
        "¨̈",
        "~̃˜",
        "¯̄ˉ",
        "˘̆",
        "ˇ̌",
        "^̂ˆ",
        "→⃗",
        "˙̇",
        "˚̊",
        "⃛",
        "⃜",
        "]$"
      ].join(""));
      return MmlMo2;
    })(MmlNode_js_1.AbstractMmlTokenNode);
    exports.MmlMo = MmlMo;
  }
});

// node_modules/mathjax-full/js/util/FunctionList.js
var require_FunctionList = __commonJS({
  "node_modules/mathjax-full/js/util/FunctionList.js"(exports) {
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
    exports.FunctionList = void 0;
    var PrioritizedList_js_1 = require_PrioritizedList();
    var FunctionList = (function(_super) {
      __extends(FunctionList2, _super);
      function FunctionList2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      FunctionList2.prototype.execute = function() {
        var e_1, _a;
        var data = [];
        for (var _i = 0; _i < arguments.length; _i++) {
          data[_i] = arguments[_i];
        }
        try {
          for (var _b = __values(this), _c = _b.next(); !_c.done; _c = _b.next()) {
            var item = _c.value;
            var result = item.item.apply(item, __spreadArray([], __read(data), false));
            if (result === false) {
              return false;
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
        return true;
      };
      FunctionList2.prototype.asyncExecute = function() {
        var data = [];
        for (var _i = 0; _i < arguments.length; _i++) {
          data[_i] = arguments[_i];
        }
        var i = -1;
        var items = this.items;
        return new Promise(function(ok, fail) {
          (function execute() {
            var _a;
            while (++i < items.length) {
              var result = (_a = items[i]).item.apply(_a, __spreadArray([], __read(data), false));
              if (result instanceof Promise) {
                result.then(execute).catch(function(err) {
                  return fail(err);
                });
                return;
              }
              if (result === false) {
                ok(false);
                return;
              }
            }
            ok(true);
          })();
        });
      };
      return FunctionList2;
    })(PrioritizedList_js_1.PrioritizedList);
    exports.FunctionList = FunctionList;
  }
});

export {
  require_PrioritizedList,
  require_FunctionList,
  require_OperatorDictionary,
  require_mo
};
