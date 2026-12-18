import {
  require_AmsMethods
} from "./mathjax-chunk-YM7CBITW.js";
import {
  require_BaseItems,
  require_BaseMethods,
  require_Configuration,
  require_NodeUtil,
  require_ParseMethods,
  require_ParseUtil,
  require_Symbol,
  require_SymbolMap,
  require_Tags,
  require_TexConstants,
  require_TexError,
  require_TexParser
} from "./mathjax-chunk-CWHOID44.js";
import {
  require_lengths
} from "./mathjax-chunk-TV7P33RK.js";
import {
  require_MmlNode
} from "./mathjax-chunk-C2GA2TUF.js";
import {
  require_Options
} from "./mathjax-chunk-EG5WJGW4.js";
import {
  __commonJS
} from "./mathjax-chunk-SGZTTA2A.js";

// node_modules/mathjax-full/js/input/tex/ams/AmsItems.js
var require_AmsItems = __commonJS({
  "node_modules/mathjax-full/js/input/tex/ams/AmsItems.js"(exports) {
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
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.FlalignItem = exports.MultlineItem = void 0;
    var BaseItems_js_1 = require_BaseItems();
    var ParseUtil_js_1 = __importDefault(require_ParseUtil());
    var NodeUtil_js_1 = __importDefault(require_NodeUtil());
    var TexError_js_1 = __importDefault(require_TexError());
    var TexConstants_js_1 = require_TexConstants();
    var MultlineItem = (function(_super) {
      __extends(MultlineItem2, _super);
      function MultlineItem2(factory) {
        var args = [];
        for (var _i = 1; _i < arguments.length; _i++) {
          args[_i - 1] = arguments[_i];
        }
        var _this = _super.call(this, factory) || this;
        _this.factory.configuration.tags.start("multline", true, args[0]);
        return _this;
      }
      Object.defineProperty(MultlineItem2.prototype, "kind", {
        get: function() {
          return "multline";
        },
        enumerable: false,
        configurable: true
      });
      MultlineItem2.prototype.EndEntry = function() {
        if (this.table.length) {
          ParseUtil_js_1.default.fixInitialMO(this.factory.configuration, this.nodes);
        }
        var shove = this.getProperty("shove");
        var mtd = this.create("node", "mtd", this.nodes, shove ? { columnalign: shove } : {});
        this.setProperty("shove", null);
        this.row.push(mtd);
        this.Clear();
      };
      MultlineItem2.prototype.EndRow = function() {
        if (this.row.length !== 1) {
          throw new TexError_js_1.default("MultlineRowsOneCol", "The rows within the %1 environment must have exactly one column", "multline");
        }
        var row = this.create("node", "mtr", this.row);
        this.table.push(row);
        this.row = [];
      };
      MultlineItem2.prototype.EndTable = function() {
        _super.prototype.EndTable.call(this);
        if (this.table.length) {
          var m = this.table.length - 1, label = -1;
          if (!NodeUtil_js_1.default.getAttribute(NodeUtil_js_1.default.getChildren(this.table[0])[0], "columnalign")) {
            NodeUtil_js_1.default.setAttribute(NodeUtil_js_1.default.getChildren(this.table[0])[0], "columnalign", TexConstants_js_1.TexConstant.Align.LEFT);
          }
          if (!NodeUtil_js_1.default.getAttribute(NodeUtil_js_1.default.getChildren(this.table[m])[0], "columnalign")) {
            NodeUtil_js_1.default.setAttribute(NodeUtil_js_1.default.getChildren(this.table[m])[0], "columnalign", TexConstants_js_1.TexConstant.Align.RIGHT);
          }
          var tag = this.factory.configuration.tags.getTag();
          if (tag) {
            label = this.arraydef.side === TexConstants_js_1.TexConstant.Align.LEFT ? 0 : this.table.length - 1;
            var mtr = this.table[label];
            var mlabel = this.create("node", "mlabeledtr", [tag].concat(NodeUtil_js_1.default.getChildren(mtr)));
            NodeUtil_js_1.default.copyAttributes(mtr, mlabel);
            this.table[label] = mlabel;
          }
        }
        this.factory.configuration.tags.end();
      };
      return MultlineItem2;
    })(BaseItems_js_1.ArrayItem);
    exports.MultlineItem = MultlineItem;
    var FlalignItem = (function(_super) {
      __extends(FlalignItem2, _super);
      function FlalignItem2(factory, name, numbered, padded, center) {
        var _this = _super.call(this, factory) || this;
        _this.name = name;
        _this.numbered = numbered;
        _this.padded = padded;
        _this.center = center;
        _this.factory.configuration.tags.start(name, numbered, numbered);
        return _this;
      }
      Object.defineProperty(FlalignItem2.prototype, "kind", {
        get: function() {
          return "flalign";
        },
        enumerable: false,
        configurable: true
      });
      FlalignItem2.prototype.EndEntry = function() {
        _super.prototype.EndEntry.call(this);
        var n = this.getProperty("xalignat");
        if (!n)
          return;
        if (this.row.length > n) {
          throw new TexError_js_1.default("XalignOverflow", "Extra %1 in row of %2", "&", this.name);
        }
      };
      FlalignItem2.prototype.EndRow = function() {
        var cell;
        var row = this.row;
        var n = this.getProperty("xalignat");
        while (row.length < n) {
          row.push(this.create("node", "mtd"));
        }
        this.row = [];
        if (this.padded) {
          this.row.push(this.create("node", "mtd"));
        }
        while (cell = row.shift()) {
          this.row.push(cell);
          cell = row.shift();
          if (cell)
            this.row.push(cell);
          if (row.length || this.padded) {
            this.row.push(this.create("node", "mtd"));
          }
        }
        if (this.row.length > this.maxrow) {
          this.maxrow = this.row.length;
        }
        _super.prototype.EndRow.call(this);
        var mtr = this.table[this.table.length - 1];
        if (this.getProperty("zeroWidthLabel") && mtr.isKind("mlabeledtr")) {
          var mtd = NodeUtil_js_1.default.getChildren(mtr)[0];
          var side = this.factory.configuration.options["tagSide"];
          var def = __assign({ width: 0 }, side === "right" ? { lspace: "-1width" } : {});
          var mpadded = this.create("node", "mpadded", NodeUtil_js_1.default.getChildren(mtd), def);
          mtd.setChildren([mpadded]);
        }
      };
      FlalignItem2.prototype.EndTable = function() {
        _super.prototype.EndTable.call(this);
        if (this.center) {
          if (this.maxrow <= 2) {
            var def = this.arraydef;
            delete def.width;
            delete this.global.indentalign;
          }
        }
      };
      return FlalignItem2;
    })(BaseItems_js_1.EqnArrayItem);
    exports.FlalignItem = FlalignItem;
  }
});

// node_modules/mathjax-full/js/input/tex/ams/AmsMappings.js
var require_AmsMappings = __commonJS({
  "node_modules/mathjax-full/js/input/tex/ams/AmsMappings.js"(exports) {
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
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    var AmsMethods_js_1 = require_AmsMethods();
    var sm = __importStar(require_SymbolMap());
    var TexConstants_js_1 = require_TexConstants();
    var ParseMethods_js_1 = __importDefault(require_ParseMethods());
    var ParseUtil_js_1 = __importDefault(require_ParseUtil());
    var MmlNode_js_1 = require_MmlNode();
    var lengths_js_1 = require_lengths();
    new sm.CharacterMap("AMSmath-mathchar0mo", ParseMethods_js_1.default.mathchar0mo, {
      iiiint: ["⨌", { texClass: MmlNode_js_1.TEXCLASS.OP }]
    });
    new sm.RegExpMap("AMSmath-operatorLetter", AmsMethods_js_1.AmsMethods.operatorLetter, /[-*]/i);
    new sm.CommandMap("AMSmath-macros", {
      mathring: ["Accent", "02DA"],
      nobreakspace: "Tilde",
      negmedspace: ["Spacer", lengths_js_1.MATHSPACE.negativemediummathspace],
      negthickspace: ["Spacer", lengths_js_1.MATHSPACE.negativethickmathspace],
      idotsint: ["MultiIntegral", "\\int\\cdots\\int"],
      dddot: ["Accent", "20DB"],
      ddddot: ["Accent", "20DC"],
      sideset: "SideSet",
      boxed: ["Macro", "\\fbox{$\\displaystyle{#1}$}", 1],
      tag: "HandleTag",
      notag: "HandleNoTag",
      eqref: ["HandleRef", true],
      substack: ["Macro", "\\begin{subarray}{c}#1\\end{subarray}", 1],
      injlim: ["NamedOp", "inj&thinsp;lim"],
      projlim: ["NamedOp", "proj&thinsp;lim"],
      varliminf: ["Macro", "\\mathop{\\underline{\\mmlToken{mi}{lim}}}"],
      varlimsup: ["Macro", "\\mathop{\\overline{\\mmlToken{mi}{lim}}}"],
      varinjlim: ["Macro", "\\mathop{\\underrightarrow{\\mmlToken{mi}{lim}}}"],
      varprojlim: ["Macro", "\\mathop{\\underleftarrow{\\mmlToken{mi}{lim}}}"],
      DeclareMathOperator: "HandleDeclareOp",
      operatorname: "HandleOperatorName",
      genfrac: "Genfrac",
      frac: ["Genfrac", "", "", "", ""],
      tfrac: ["Genfrac", "", "", "", "1"],
      dfrac: ["Genfrac", "", "", "", "0"],
      binom: ["Genfrac", "(", ")", "0", ""],
      tbinom: ["Genfrac", "(", ")", "0", "1"],
      dbinom: ["Genfrac", "(", ")", "0", "0"],
      cfrac: "CFrac",
      shoveleft: ["HandleShove", TexConstants_js_1.TexConstant.Align.LEFT],
      shoveright: ["HandleShove", TexConstants_js_1.TexConstant.Align.RIGHT],
      xrightarrow: ["xArrow", 8594, 5, 10],
      xleftarrow: ["xArrow", 8592, 10, 5]
    }, AmsMethods_js_1.AmsMethods);
    new sm.EnvironmentMap("AMSmath-environment", ParseMethods_js_1.default.environment, {
      "equation*": ["Equation", null, false],
      "eqnarray*": [
        "EqnArray",
        null,
        false,
        true,
        "rcl",
        ParseUtil_js_1.default.cols(0, lengths_js_1.MATHSPACE.thickmathspace),
        ".5em"
      ],
      align: ["EqnArray", null, true, true, "rl", ParseUtil_js_1.default.cols(0, 2)],
      "align*": ["EqnArray", null, false, true, "rl", ParseUtil_js_1.default.cols(0, 2)],
      multline: ["Multline", null, true],
      "multline*": ["Multline", null, false],
      split: ["EqnArray", null, false, false, "rl", ParseUtil_js_1.default.cols(0)],
      gather: ["EqnArray", null, true, true, "c"],
      "gather*": ["EqnArray", null, false, true, "c"],
      alignat: ["AlignAt", null, true, true],
      "alignat*": ["AlignAt", null, false, true],
      alignedat: ["AlignAt", null, false, false],
      aligned: ["AmsEqnArray", null, null, null, "rl", ParseUtil_js_1.default.cols(0, 2), ".5em", "D"],
      gathered: ["AmsEqnArray", null, null, null, "c", null, ".5em", "D"],
      xalignat: ["XalignAt", null, true, true],
      "xalignat*": ["XalignAt", null, false, true],
      xxalignat: ["XalignAt", null, false, false],
      flalign: ["FlalignArray", null, true, false, true, "rlc", "auto auto fit"],
      "flalign*": ["FlalignArray", null, false, false, true, "rlc", "auto auto fit"],
      subarray: ["Array", null, null, null, null, ParseUtil_js_1.default.cols(0), "0.1em", "S", 1],
      smallmatrix: [
        "Array",
        null,
        null,
        null,
        "c",
        ParseUtil_js_1.default.cols(1 / 3),
        ".2em",
        "S",
        1
      ],
      matrix: ["Array", null, null, null, "c"],
      pmatrix: ["Array", null, "(", ")", "c"],
      bmatrix: ["Array", null, "[", "]", "c"],
      Bmatrix: ["Array", null, "\\{", "\\}", "c"],
      vmatrix: ["Array", null, "\\vert", "\\vert", "c"],
      Vmatrix: ["Array", null, "\\Vert", "\\Vert", "c"],
      cases: ["Array", null, "\\{", ".", "ll", null, ".2em", "T"]
    }, AmsMethods_js_1.AmsMethods);
    new sm.DelimiterMap("AMSmath-delimiter", ParseMethods_js_1.default.delimiter, {
      "\\lvert": ["|", { texClass: MmlNode_js_1.TEXCLASS.OPEN }],
      "\\rvert": ["|", { texClass: MmlNode_js_1.TEXCLASS.CLOSE }],
      "\\lVert": ["‖", { texClass: MmlNode_js_1.TEXCLASS.OPEN }],
      "\\rVert": ["‖", { texClass: MmlNode_js_1.TEXCLASS.CLOSE }]
    });
    new sm.CharacterMap("AMSsymbols-mathchar0mi", ParseMethods_js_1.default.mathchar0mi, {
      digamma: "ϝ",
      varkappa: "ϰ",
      varGamma: ["Γ", { mathvariant: TexConstants_js_1.TexConstant.Variant.ITALIC }],
      varDelta: ["Δ", { mathvariant: TexConstants_js_1.TexConstant.Variant.ITALIC }],
      varTheta: ["Θ", { mathvariant: TexConstants_js_1.TexConstant.Variant.ITALIC }],
      varLambda: ["Λ", { mathvariant: TexConstants_js_1.TexConstant.Variant.ITALIC }],
      varXi: ["Ξ", { mathvariant: TexConstants_js_1.TexConstant.Variant.ITALIC }],
      varPi: ["Π", { mathvariant: TexConstants_js_1.TexConstant.Variant.ITALIC }],
      varSigma: ["Σ", { mathvariant: TexConstants_js_1.TexConstant.Variant.ITALIC }],
      varUpsilon: ["Υ", { mathvariant: TexConstants_js_1.TexConstant.Variant.ITALIC }],
      varPhi: ["Φ", { mathvariant: TexConstants_js_1.TexConstant.Variant.ITALIC }],
      varPsi: ["Ψ", { mathvariant: TexConstants_js_1.TexConstant.Variant.ITALIC }],
      varOmega: ["Ω", { mathvariant: TexConstants_js_1.TexConstant.Variant.ITALIC }],
      beth: "ℶ",
      gimel: "ℷ",
      daleth: "ℸ",
      backprime: ["‵", { variantForm: true }],
      hslash: "ℏ",
      varnothing: ["∅", { variantForm: true }],
      blacktriangle: "▴",
      triangledown: ["▽", { variantForm: true }],
      blacktriangledown: "▾",
      square: "◻",
      Box: "◻",
      blacksquare: "◼",
      lozenge: "◊",
      Diamond: "◊",
      blacklozenge: "⧫",
      circledS: ["Ⓢ", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }],
      bigstar: "★",
      sphericalangle: "∢",
      measuredangle: "∡",
      nexists: "∄",
      complement: "∁",
      mho: "℧",
      eth: ["ð", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }],
      Finv: "Ⅎ",
      diagup: "╱",
      Game: "⅁",
      diagdown: "╲",
      Bbbk: [
        "k",
        { mathvariant: TexConstants_js_1.TexConstant.Variant.DOUBLESTRUCK }
      ],
      yen: "¥",
      circledR: "®",
      checkmark: "✓",
      maltese: "✠"
    });
    new sm.CharacterMap("AMSsymbols-mathchar0mo", ParseMethods_js_1.default.mathchar0mo, {
      dotplus: "∔",
      ltimes: "⋉",
      smallsetminus: ["∖", { variantForm: true }],
      rtimes: "⋊",
      Cap: "⋒",
      doublecap: "⋒",
      leftthreetimes: "⋋",
      Cup: "⋓",
      doublecup: "⋓",
      rightthreetimes: "⋌",
      barwedge: "⊼",
      curlywedge: "⋏",
      veebar: "⊻",
      curlyvee: "⋎",
      doublebarwedge: "⩞",
      boxminus: "⊟",
      circleddash: "⊝",
      boxtimes: "⊠",
      circledast: "⊛",
      boxdot: "⊡",
      circledcirc: "⊚",
      boxplus: "⊞",
      centerdot: ["⋅", { variantForm: true }],
      divideontimes: "⋇",
      intercal: "⊺",
      leqq: "≦",
      geqq: "≧",
      leqslant: "⩽",
      geqslant: "⩾",
      eqslantless: "⪕",
      eqslantgtr: "⪖",
      lesssim: "≲",
      gtrsim: "≳",
      lessapprox: "⪅",
      gtrapprox: "⪆",
      approxeq: "≊",
      lessdot: "⋖",
      gtrdot: "⋗",
      lll: "⋘",
      llless: "⋘",
      ggg: "⋙",
      gggtr: "⋙",
      lessgtr: "≶",
      gtrless: "≷",
      lesseqgtr: "⋚",
      gtreqless: "⋛",
      lesseqqgtr: "⪋",
      gtreqqless: "⪌",
      doteqdot: "≑",
      Doteq: "≑",
      eqcirc: "≖",
      risingdotseq: "≓",
      circeq: "≗",
      fallingdotseq: "≒",
      triangleq: "≜",
      backsim: "∽",
      thicksim: ["∼", { variantForm: true }],
      backsimeq: "⋍",
      thickapprox: ["≈", { variantForm: true }],
      subseteqq: "⫅",
      supseteqq: "⫆",
      Subset: "⋐",
      Supset: "⋑",
      sqsubset: "⊏",
      sqsupset: "⊐",
      preccurlyeq: "≼",
      succcurlyeq: "≽",
      curlyeqprec: "⋞",
      curlyeqsucc: "⋟",
      precsim: "≾",
      succsim: "≿",
      precapprox: "⪷",
      succapprox: "⪸",
      vartriangleleft: "⊲",
      lhd: "⊲",
      vartriangleright: "⊳",
      rhd: "⊳",
      trianglelefteq: "⊴",
      unlhd: "⊴",
      trianglerighteq: "⊵",
      unrhd: "⊵",
      vDash: ["⊨", { variantForm: true }],
      Vdash: "⊩",
      Vvdash: "⊪",
      smallsmile: ["⌣", { variantForm: true }],
      shortmid: ["∣", { variantForm: true }],
      smallfrown: ["⌢", { variantForm: true }],
      shortparallel: ["∥", { variantForm: true }],
      bumpeq: "≏",
      between: "≬",
      Bumpeq: "≎",
      pitchfork: "⋔",
      varpropto: ["∝", { variantForm: true }],
      backepsilon: "∍",
      blacktriangleleft: "◂",
      blacktriangleright: "▸",
      therefore: "∴",
      because: "∵",
      eqsim: "≂",
      vartriangle: ["△", { variantForm: true }],
      Join: "⋈",
      nless: "≮",
      ngtr: "≯",
      nleq: "≰",
      ngeq: "≱",
      nleqslant: ["⪇", { variantForm: true }],
      ngeqslant: ["⪈", { variantForm: true }],
      nleqq: ["≰", { variantForm: true }],
      ngeqq: ["≱", { variantForm: true }],
      lneq: "⪇",
      gneq: "⪈",
      lneqq: "≨",
      gneqq: "≩",
      lvertneqq: ["≨", { variantForm: true }],
      gvertneqq: ["≩", { variantForm: true }],
      lnsim: "⋦",
      gnsim: "⋧",
      lnapprox: "⪉",
      gnapprox: "⪊",
      nprec: "⊀",
      nsucc: "⊁",
      npreceq: ["⋠", { variantForm: true }],
      nsucceq: ["⋡", { variantForm: true }],
      precneqq: "⪵",
      succneqq: "⪶",
      precnsim: "⋨",
      succnsim: "⋩",
      precnapprox: "⪹",
      succnapprox: "⪺",
      nsim: "≁",
      ncong: "≇",
      nshortmid: ["∤", { variantForm: true }],
      nshortparallel: ["∦", { variantForm: true }],
      nmid: "∤",
      nparallel: "∦",
      nvdash: "⊬",
      nvDash: "⊭",
      nVdash: "⊮",
      nVDash: "⊯",
      ntriangleleft: "⋪",
      ntriangleright: "⋫",
      ntrianglelefteq: "⋬",
      ntrianglerighteq: "⋭",
      nsubseteq: "⊈",
      nsupseteq: "⊉",
      nsubseteqq: ["⊈", { variantForm: true }],
      nsupseteqq: ["⊉", { variantForm: true }],
      subsetneq: "⊊",
      supsetneq: "⊋",
      varsubsetneq: ["⊊", { variantForm: true }],
      varsupsetneq: ["⊋", { variantForm: true }],
      subsetneqq: "⫋",
      supsetneqq: "⫌",
      varsubsetneqq: ["⫋", { variantForm: true }],
      varsupsetneqq: ["⫌", { variantForm: true }],
      leftleftarrows: "⇇",
      rightrightarrows: "⇉",
      leftrightarrows: "⇆",
      rightleftarrows: "⇄",
      Lleftarrow: "⇚",
      Rrightarrow: "⇛",
      twoheadleftarrow: "↞",
      twoheadrightarrow: "↠",
      leftarrowtail: "↢",
      rightarrowtail: "↣",
      looparrowleft: "↫",
      looparrowright: "↬",
      leftrightharpoons: "⇋",
      rightleftharpoons: ["⇌", { variantForm: true }],
      curvearrowleft: "↶",
      curvearrowright: "↷",
      circlearrowleft: "↺",
      circlearrowright: "↻",
      Lsh: "↰",
      Rsh: "↱",
      upuparrows: "⇈",
      downdownarrows: "⇊",
      upharpoonleft: "↿",
      upharpoonright: "↾",
      downharpoonleft: "⇃",
      restriction: "↾",
      multimap: "⊸",
      downharpoonright: "⇂",
      leftrightsquigarrow: "↭",
      rightsquigarrow: "⇝",
      leadsto: "⇝",
      dashrightarrow: "⇢",
      dashleftarrow: "⇠",
      nleftarrow: "↚",
      nrightarrow: "↛",
      nLeftarrow: "⇍",
      nRightarrow: "⇏",
      nleftrightarrow: "↮",
      nLeftrightarrow: "⇎"
    });
    new sm.DelimiterMap("AMSsymbols-delimiter", ParseMethods_js_1.default.delimiter, {
      "\\ulcorner": "⌜",
      "\\urcorner": "⌝",
      "\\llcorner": "⌞",
      "\\lrcorner": "⌟"
    });
    new sm.CommandMap("AMSsymbols-macros", {
      implies: ["Macro", "\\;\\Longrightarrow\\;"],
      impliedby: ["Macro", "\\;\\Longleftarrow\\;"]
    }, AmsMethods_js_1.AmsMethods);
  }
});

// node_modules/mathjax-full/js/input/tex/ams/AmsConfiguration.js
var require_AmsConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/ams/AmsConfiguration.js"(exports) {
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
    var _a;
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.AmsConfiguration = exports.AmsTags = void 0;
    var Configuration_js_1 = require_Configuration();
    var AmsItems_js_1 = require_AmsItems();
    var Tags_js_1 = require_Tags();
    var AmsMethods_js_1 = require_AmsMethods();
    require_AmsMappings();
    var SymbolMap_js_1 = require_SymbolMap();
    var AmsTags = (function(_super) {
      __extends(AmsTags2, _super);
      function AmsTags2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      return AmsTags2;
    })(Tags_js_1.AbstractTags);
    exports.AmsTags = AmsTags;
    var init = function(config) {
      new SymbolMap_js_1.CommandMap(AmsMethods_js_1.NEW_OPS, {}, {});
      config.append(Configuration_js_1.Configuration.local({
        handler: { macro: [AmsMethods_js_1.NEW_OPS] },
        priority: -1
      }));
    };
    exports.AmsConfiguration = Configuration_js_1.Configuration.create("ams", {
      handler: {
        character: ["AMSmath-operatorLetter"],
        delimiter: ["AMSsymbols-delimiter", "AMSmath-delimiter"],
        macro: [
          "AMSsymbols-mathchar0mi",
          "AMSsymbols-mathchar0mo",
          "AMSsymbols-delimiter",
          "AMSsymbols-macros",
          "AMSmath-mathchar0mo",
          "AMSmath-macros",
          "AMSmath-delimiter"
        ],
        environment: ["AMSmath-environment"]
      },
      items: (_a = {}, _a[AmsItems_js_1.MultlineItem.prototype.kind] = AmsItems_js_1.MultlineItem, _a[AmsItems_js_1.FlalignItem.prototype.kind] = AmsItems_js_1.FlalignItem, _a),
      tags: { "ams": AmsTags },
      init,
      config: function(_config, jax) {
        if (jax.parseOptions.options.multlineWidth) {
          jax.parseOptions.options.ams.multlineWidth = jax.parseOptions.options.multlineWidth;
        }
        delete jax.parseOptions.options.multlineWidth;
      },
      options: {
        multlineWidth: "",
        ams: {
          multlineWidth: "100%",
          multlineIndent: "1em"
        }
      }
    });
  }
});

// node_modules/mathjax-full/js/input/tex/newcommand/NewcommandUtil.js
var require_NewcommandUtil = __commonJS({
  "node_modules/mathjax-full/js/input/tex/newcommand/NewcommandUtil.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    var ParseUtil_js_1 = __importDefault(require_ParseUtil());
    var TexError_js_1 = __importDefault(require_TexError());
    var Symbol_js_1 = require_Symbol();
    var NewcommandUtil;
    (function(NewcommandUtil2) {
      function disassembleSymbol(name, symbol) {
        var newArgs = [name, symbol.char];
        if (symbol.attributes) {
          for (var key in symbol.attributes) {
            newArgs.push(key);
            newArgs.push(symbol.attributes[key]);
          }
        }
        return newArgs;
      }
      NewcommandUtil2.disassembleSymbol = disassembleSymbol;
      function assembleSymbol(args) {
        var name = args[0];
        var char = args[1];
        var attrs = {};
        for (var i = 2; i < args.length; i = i + 2) {
          attrs[args[i]] = args[i + 1];
        }
        return new Symbol_js_1.Symbol(name, char, attrs);
      }
      NewcommandUtil2.assembleSymbol = assembleSymbol;
      function GetCSname(parser, cmd) {
        var c = parser.GetNext();
        if (c !== "\\") {
          throw new TexError_js_1.default("MissingCS", "%1 must be followed by a control sequence", cmd);
        }
        var cs = ParseUtil_js_1.default.trimSpaces(parser.GetArgument(cmd));
        return cs.substr(1);
      }
      NewcommandUtil2.GetCSname = GetCSname;
      function GetCsNameArgument(parser, name) {
        var cs = ParseUtil_js_1.default.trimSpaces(parser.GetArgument(name));
        if (cs.charAt(0) === "\\") {
          cs = cs.substr(1);
        }
        if (!cs.match(/^(.|[a-z]+)$/i)) {
          throw new TexError_js_1.default("IllegalControlSequenceName", "Illegal control sequence name for %1", name);
        }
        return cs;
      }
      NewcommandUtil2.GetCsNameArgument = GetCsNameArgument;
      function GetArgCount(parser, name) {
        var n = parser.GetBrackets(name);
        if (n) {
          n = ParseUtil_js_1.default.trimSpaces(n);
          if (!n.match(/^[0-9]+$/)) {
            throw new TexError_js_1.default("IllegalParamNumber", "Illegal number of parameters specified in %1", name);
          }
        }
        return n;
      }
      NewcommandUtil2.GetArgCount = GetArgCount;
      function GetTemplate(parser, cmd, cs) {
        var c = parser.GetNext();
        var params = [];
        var n = 0;
        var i = parser.i;
        while (parser.i < parser.string.length) {
          c = parser.GetNext();
          if (c === "#") {
            if (i !== parser.i) {
              params[n] = parser.string.substr(i, parser.i - i);
            }
            c = parser.string.charAt(++parser.i);
            if (!c.match(/^[1-9]$/)) {
              throw new TexError_js_1.default("CantUseHash2", "Illegal use of # in template for %1", cs);
            }
            if (parseInt(c) !== ++n) {
              throw new TexError_js_1.default("SequentialParam", "Parameters for %1 must be numbered sequentially", cs);
            }
            i = parser.i + 1;
          } else if (c === "{") {
            if (i !== parser.i) {
              params[n] = parser.string.substr(i, parser.i - i);
            }
            if (params.length > 0) {
              return [n.toString()].concat(params);
            } else {
              return n;
            }
          }
          parser.i++;
        }
        throw new TexError_js_1.default("MissingReplacementString", "Missing replacement string for definition of %1", cmd);
      }
      NewcommandUtil2.GetTemplate = GetTemplate;
      function GetParameter(parser, name, param) {
        if (param == null) {
          return parser.GetArgument(name);
        }
        var i = parser.i;
        var j = 0;
        var hasBraces = 0;
        while (parser.i < parser.string.length) {
          var c = parser.string.charAt(parser.i);
          if (c === "{") {
            if (parser.i === i) {
              hasBraces = 1;
            }
            parser.GetArgument(name);
            j = parser.i - i;
          } else if (MatchParam(parser, param)) {
            if (hasBraces) {
              i++;
              j -= 2;
            }
            return parser.string.substr(i, j);
          } else if (c === "\\") {
            parser.i++;
            j++;
            hasBraces = 0;
            var match = parser.string.substr(parser.i).match(/[a-z]+|./i);
            if (match) {
              parser.i += match[0].length;
              j = parser.i - i;
            }
          } else {
            parser.i++;
            j++;
            hasBraces = 0;
          }
        }
        throw new TexError_js_1.default("RunawayArgument", "Runaway argument for %1?", name);
      }
      NewcommandUtil2.GetParameter = GetParameter;
      function MatchParam(parser, param) {
        if (parser.string.substr(parser.i, param.length) !== param) {
          return 0;
        }
        if (param.match(/\\[a-z]+$/i) && parser.string.charAt(parser.i + param.length).match(/[a-z]/i)) {
          return 0;
        }
        parser.i += param.length;
        return 1;
      }
      NewcommandUtil2.MatchParam = MatchParam;
      function addDelimiter(parser, cs, char, attr) {
        var handlers = parser.configuration.handlers;
        var handler = handlers.retrieve(NewcommandUtil2.NEW_DELIMITER);
        handler.add(cs, new Symbol_js_1.Symbol(cs, char, attr));
      }
      NewcommandUtil2.addDelimiter = addDelimiter;
      function addMacro(parser, cs, func, attr, symbol) {
        if (symbol === void 0) {
          symbol = "";
        }
        var handlers = parser.configuration.handlers;
        var handler = handlers.retrieve(NewcommandUtil2.NEW_COMMAND);
        handler.add(cs, new Symbol_js_1.Macro(symbol ? symbol : cs, func, attr));
      }
      NewcommandUtil2.addMacro = addMacro;
      function addEnvironment(parser, env, func, attr) {
        var handlers = parser.configuration.handlers;
        var handler = handlers.retrieve(NewcommandUtil2.NEW_ENVIRONMENT);
        handler.add(env, new Symbol_js_1.Macro(env, func, attr));
      }
      NewcommandUtil2.addEnvironment = addEnvironment;
      NewcommandUtil2.NEW_DELIMITER = "new-Delimiter";
      NewcommandUtil2.NEW_COMMAND = "new-Command";
      NewcommandUtil2.NEW_ENVIRONMENT = "new-Environment";
    })(NewcommandUtil || (NewcommandUtil = {}));
    exports.default = NewcommandUtil;
  }
});

// node_modules/mathjax-full/js/input/tex/newcommand/NewcommandMethods.js
var require_NewcommandMethods = __commonJS({
  "node_modules/mathjax-full/js/input/tex/newcommand/NewcommandMethods.js"(exports) {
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
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    var TexError_js_1 = __importDefault(require_TexError());
    var sm = __importStar(require_SymbolMap());
    var BaseMethods_js_1 = __importDefault(require_BaseMethods());
    var ParseUtil_js_1 = __importDefault(require_ParseUtil());
    var NewcommandUtil_js_1 = __importDefault(require_NewcommandUtil());
    var NewcommandMethods = {};
    NewcommandMethods.NewCommand = function(parser, name) {
      var cs = NewcommandUtil_js_1.default.GetCsNameArgument(parser, name);
      var n = NewcommandUtil_js_1.default.GetArgCount(parser, name);
      var opt = parser.GetBrackets(name);
      var def = parser.GetArgument(name);
      NewcommandUtil_js_1.default.addMacro(parser, cs, NewcommandMethods.Macro, [def, n, opt]);
    };
    NewcommandMethods.NewEnvironment = function(parser, name) {
      var env = ParseUtil_js_1.default.trimSpaces(parser.GetArgument(name));
      var n = NewcommandUtil_js_1.default.GetArgCount(parser, name);
      var opt = parser.GetBrackets(name);
      var bdef = parser.GetArgument(name);
      var edef = parser.GetArgument(name);
      NewcommandUtil_js_1.default.addEnvironment(parser, env, NewcommandMethods.BeginEnv, [true, bdef, edef, n, opt]);
    };
    NewcommandMethods.MacroDef = function(parser, name) {
      var cs = NewcommandUtil_js_1.default.GetCSname(parser, name);
      var params = NewcommandUtil_js_1.default.GetTemplate(parser, name, "\\" + cs);
      var def = parser.GetArgument(name);
      !(params instanceof Array) ? NewcommandUtil_js_1.default.addMacro(parser, cs, NewcommandMethods.Macro, [def, params]) : NewcommandUtil_js_1.default.addMacro(parser, cs, NewcommandMethods.MacroWithTemplate, [def].concat(params));
    };
    NewcommandMethods.Let = function(parser, name) {
      var cs = NewcommandUtil_js_1.default.GetCSname(parser, name);
      var c = parser.GetNext();
      if (c === "=") {
        parser.i++;
        c = parser.GetNext();
      }
      var handlers = parser.configuration.handlers;
      if (c === "\\") {
        name = NewcommandUtil_js_1.default.GetCSname(parser, name);
        var macro_1 = handlers.get("delimiter").lookup("\\" + name);
        if (macro_1) {
          NewcommandUtil_js_1.default.addDelimiter(parser, "\\" + cs, macro_1.char, macro_1.attributes);
          return;
        }
        var map_1 = handlers.get("macro").applicable(name);
        if (!map_1) {
          return;
        }
        if (map_1 instanceof sm.MacroMap) {
          var macro_2 = map_1.lookup(name);
          NewcommandUtil_js_1.default.addMacro(parser, cs, macro_2.func, macro_2.args, macro_2.symbol);
          return;
        }
        macro_1 = map_1.lookup(name);
        var newArgs = NewcommandUtil_js_1.default.disassembleSymbol(cs, macro_1);
        var method = function(p, _cs) {
          var rest = [];
          for (var _i = 2; _i < arguments.length; _i++) {
            rest[_i - 2] = arguments[_i];
          }
          var symb = NewcommandUtil_js_1.default.assembleSymbol(rest);
          return map_1.parser(p, symb);
        };
        NewcommandUtil_js_1.default.addMacro(parser, cs, method, newArgs);
        return;
      }
      parser.i++;
      var macro = handlers.get("delimiter").lookup(c);
      if (macro) {
        NewcommandUtil_js_1.default.addDelimiter(parser, "\\" + cs, macro.char, macro.attributes);
        return;
      }
      NewcommandUtil_js_1.default.addMacro(parser, cs, NewcommandMethods.Macro, [c]);
    };
    NewcommandMethods.MacroWithTemplate = function(parser, name, text, n) {
      var params = [];
      for (var _i = 4; _i < arguments.length; _i++) {
        params[_i - 4] = arguments[_i];
      }
      var argCount = parseInt(n, 10);
      if (argCount) {
        var args = [];
        parser.GetNext();
        if (params[0] && !NewcommandUtil_js_1.default.MatchParam(parser, params[0])) {
          throw new TexError_js_1.default("MismatchUseDef", "Use of %1 doesn't match its definition", name);
        }
        for (var i = 0; i < argCount; i++) {
          args.push(NewcommandUtil_js_1.default.GetParameter(parser, name, params[i + 1]));
        }
        text = ParseUtil_js_1.default.substituteArgs(parser, args, text);
      }
      parser.string = ParseUtil_js_1.default.addArgs(parser, text, parser.string.slice(parser.i));
      parser.i = 0;
      ParseUtil_js_1.default.checkMaxMacros(parser);
    };
    NewcommandMethods.BeginEnv = function(parser, begin, bdef, edef, n, def) {
      if (begin.getProperty("end") && parser.stack.env["closing"] === begin.getName()) {
        delete parser.stack.env["closing"];
        var rest = parser.string.slice(parser.i);
        parser.string = edef;
        parser.i = 0;
        parser.Parse();
        parser.string = rest;
        parser.i = 0;
        return parser.itemFactory.create("end").setProperty("name", begin.getName());
      }
      if (n) {
        var args = [];
        if (def != null) {
          var optional = parser.GetBrackets("\\begin{" + begin.getName() + "}");
          args.push(optional == null ? def : optional);
        }
        for (var i = args.length; i < n; i++) {
          args.push(parser.GetArgument("\\begin{" + begin.getName() + "}"));
        }
        bdef = ParseUtil_js_1.default.substituteArgs(parser, args, bdef);
        edef = ParseUtil_js_1.default.substituteArgs(parser, [], edef);
      }
      parser.string = ParseUtil_js_1.default.addArgs(parser, bdef, parser.string.slice(parser.i));
      parser.i = 0;
      return parser.itemFactory.create("beginEnv").setProperty("name", begin.getName());
    };
    NewcommandMethods.Macro = BaseMethods_js_1.default.Macro;
    exports.default = NewcommandMethods;
  }
});

// node_modules/mathjax-full/js/input/tex/mathtools/MathtoolsUtil.js
var require_MathtoolsUtil = __commonJS({
  "node_modules/mathjax-full/js/input/tex/mathtools/MathtoolsUtil.js"(exports) {
    "use strict";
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
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.MathtoolsUtil = void 0;
    var BaseItems_js_1 = require_BaseItems();
    var ParseUtil_js_1 = __importDefault(require_ParseUtil());
    var TexParser_js_1 = __importDefault(require_TexParser());
    var TexError_js_1 = __importDefault(require_TexError());
    var Symbol_js_1 = require_Symbol();
    var Options_js_1 = require_Options();
    var MathtoolsMethods_js_1 = require_MathtoolsMethods();
    var MathtoolsConfiguration_js_1 = require_MathtoolsConfiguration();
    exports.MathtoolsUtil = {
      setDisplayLevel: function(mml, style) {
        if (!style)
          return;
        var _a = __read((0, Options_js_1.lookup)(style, {
          "\\displaystyle": [true, 0],
          "\\textstyle": [false, 0],
          "\\scriptstyle": [false, 1],
          "\\scriptscriptstyle": [false, 2]
        }, [null, null]), 2), display = _a[0], script = _a[1];
        if (display !== null) {
          mml.attributes.set("displaystyle", display);
          mml.attributes.set("scriptlevel", script);
        }
      },
      checkAlignment: function(parser, name) {
        var top = parser.stack.Top();
        if (top.kind !== BaseItems_js_1.EqnArrayItem.prototype.kind) {
          throw new TexError_js_1.default("NotInAlignment", "%1 can only be used in aligment environments", name);
        }
        return top;
      },
      addPairedDelims: function(config, cs, args) {
        var delims = config.handlers.retrieve(MathtoolsConfiguration_js_1.PAIREDDELIMS);
        delims.add(cs, new Symbol_js_1.Macro(cs, MathtoolsMethods_js_1.MathtoolsMethods.PairedDelimiters, args));
      },
      spreadLines: function(mtable, spread) {
        if (!mtable.isKind("mtable"))
          return;
        var rowspacing = mtable.attributes.get("rowspacing");
        if (rowspacing) {
          var add_1 = ParseUtil_js_1.default.dimen2em(spread);
          rowspacing = rowspacing.split(/ /).map(function(s) {
            return ParseUtil_js_1.default.Em(Math.max(0, ParseUtil_js_1.default.dimen2em(s) + add_1));
          }).join(" ");
        } else {
          rowspacing = spread;
        }
        mtable.attributes.set("rowspacing", rowspacing);
      },
      plusOrMinus: function(name, n) {
        n = n.trim();
        if (!n.match(/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/)) {
          throw new TexError_js_1.default("NotANumber", "Argument to %1 is not a number", name);
        }
        return n.match(/^[-+]/) ? n : "+" + n;
      },
      getScript: function(parser, name, pos) {
        var arg = ParseUtil_js_1.default.trimSpaces(parser.GetArgument(name));
        if (arg === "") {
          return parser.create("node", "none");
        }
        var format = parser.options.mathtools["prescript-".concat(pos, "-format")];
        format && (arg = "".concat(format, "{").concat(arg, "}"));
        return new TexParser_js_1.default(arg, parser.stack.env, parser.configuration).mml();
      }
    };
  }
});

// node_modules/mathjax-full/js/input/tex/mathtools/MathtoolsMethods.js
var require_MathtoolsMethods = __commonJS({
  "node_modules/mathjax-full/js/input/tex/mathtools/MathtoolsMethods.js"(exports) {
    "use strict";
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
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.MathtoolsMethods = void 0;
    var ParseUtil_js_1 = __importDefault(require_ParseUtil());
    var AmsMethods_js_1 = require_AmsMethods();
    var BaseMethods_js_1 = __importDefault(require_BaseMethods());
    var TexParser_js_1 = __importDefault(require_TexParser());
    var TexError_js_1 = __importDefault(require_TexError());
    var NodeUtil_js_1 = __importDefault(require_NodeUtil());
    var MmlNode_js_1 = require_MmlNode();
    var lengths_js_1 = require_lengths();
    var Options_js_1 = require_Options();
    var NewcommandUtil_js_1 = __importDefault(require_NewcommandUtil());
    var NewcommandMethods_js_1 = __importDefault(require_NewcommandMethods());
    var MathtoolsUtil_js_1 = require_MathtoolsUtil();
    exports.MathtoolsMethods = {
      MtMatrix: function(parser, begin, open, close) {
        var align = parser.GetBrackets("\\begin{".concat(begin.getName(), "}"), "c");
        return exports.MathtoolsMethods.Array(parser, begin, open, close, align);
      },
      MtSmallMatrix: function(parser, begin, open, close, align) {
        if (!align) {
          align = parser.GetBrackets("\\begin{".concat(begin.getName(), "}"), parser.options.mathtools["smallmatrix-align"]);
        }
        return exports.MathtoolsMethods.Array(parser, begin, open, close, align, ParseUtil_js_1.default.Em(1 / 3), ".2em", "S", 1);
      },
      MtMultlined: function(parser, begin) {
        var _a;
        var name = "\\begin{".concat(begin.getName(), "}");
        var pos = parser.GetBrackets(name, parser.options.mathtools["multlined-pos"] || "c");
        var width = pos ? parser.GetBrackets(name, "") : "";
        if (pos && !pos.match(/^[cbt]$/)) {
          _a = __read([pos, width], 2), width = _a[0], pos = _a[1];
        }
        parser.Push(begin);
        var item = parser.itemFactory.create("multlined", parser, begin);
        item.arraydef = {
          displaystyle: true,
          rowspacing: ".5em",
          width: width || "auto",
          columnwidth: "100%"
        };
        return ParseUtil_js_1.default.setArrayAlign(item, pos || "c");
      },
      HandleShove: function(parser, name, shove) {
        var top = parser.stack.Top();
        if (top.kind !== "multline" && top.kind !== "multlined") {
          throw new TexError_js_1.default("CommandInMultlined", "%1 can only appear within the multline or multlined environments", name);
        }
        if (top.Size()) {
          throw new TexError_js_1.default("CommandAtTheBeginingOfLine", "%1 must come at the beginning of the line", name);
        }
        top.setProperty("shove", shove);
        var shift = parser.GetBrackets(name);
        var mml = parser.ParseArg(name);
        if (shift) {
          var mrow = parser.create("node", "mrow", []);
          var mspace = parser.create("node", "mspace", [], { width: shift });
          if (shove === "left") {
            mrow.appendChild(mspace);
            mrow.appendChild(mml);
          } else {
            mrow.appendChild(mml);
            mrow.appendChild(mspace);
          }
          mml = mrow;
        }
        parser.Push(mml);
      },
      SpreadLines: function(parser, begin) {
        var e_1, _a;
        if (parser.stack.env.closing === begin.getName()) {
          delete parser.stack.env.closing;
          var top_1 = parser.stack.Pop();
          var mml = top_1.toMml();
          var spread = top_1.getProperty("spread");
          if (mml.isInferred) {
            try {
              for (var _b = __values(NodeUtil_js_1.default.getChildren(mml)), _c = _b.next(); !_c.done; _c = _b.next()) {
                var child = _c.value;
                MathtoolsUtil_js_1.MathtoolsUtil.spreadLines(child, spread);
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
          } else {
            MathtoolsUtil_js_1.MathtoolsUtil.spreadLines(mml, spread);
          }
          parser.Push(mml);
        } else {
          var spread = parser.GetDimen("\\begin{".concat(begin.getName(), "}"));
          begin.setProperty("spread", spread);
          parser.Push(begin);
        }
      },
      Cases: function(parser, begin, open, close, style) {
        var array = parser.itemFactory.create("array").setProperty("casesEnv", begin.getName());
        array.arraydef = {
          rowspacing: ".2em",
          columnspacing: "1em",
          columnalign: "left"
        };
        if (style === "D") {
          array.arraydef.displaystyle = true;
        }
        array.setProperties({ open, close });
        parser.Push(begin);
        return array;
      },
      MathLap: function(parser, name, pos, cramped) {
        var style = parser.GetBrackets(name, "").trim();
        var mml = parser.create("node", "mstyle", [
          parser.create("node", "mpadded", [parser.ParseArg(name)], __assign({ width: 0 }, pos === "r" ? {} : { lspace: pos === "l" ? "-1width" : "-.5width" }))
        ], { "data-cramped": cramped });
        MathtoolsUtil_js_1.MathtoolsUtil.setDisplayLevel(mml, style);
        parser.Push(parser.create("node", "TeXAtom", [mml]));
      },
      Cramped: function(parser, name) {
        var style = parser.GetBrackets(name, "").trim();
        var arg = parser.ParseArg(name);
        var mml = parser.create("node", "mstyle", [arg], { "data-cramped": true });
        MathtoolsUtil_js_1.MathtoolsUtil.setDisplayLevel(mml, style);
        parser.Push(mml);
      },
      MtLap: function(parser, name, pos) {
        var content = ParseUtil_js_1.default.internalMath(parser, parser.GetArgument(name), 0);
        var mml = parser.create("node", "mpadded", content, { width: 0 });
        if (pos !== "r") {
          NodeUtil_js_1.default.setAttribute(mml, "lspace", pos === "l" ? "-1width" : "-.5width");
        }
        parser.Push(mml);
      },
      MathMakeBox: function(parser, name) {
        var width = parser.GetBrackets(name);
        var pos = parser.GetBrackets(name, "c");
        var mml = parser.create("node", "mpadded", [parser.ParseArg(name)]);
        if (width) {
          NodeUtil_js_1.default.setAttribute(mml, "width", width);
        }
        var align = (0, Options_js_1.lookup)(pos, { c: "center", r: "right" }, "");
        if (align) {
          NodeUtil_js_1.default.setAttribute(mml, "data-align", align);
        }
        parser.Push(mml);
      },
      MathMBox: function(parser, name) {
        parser.Push(parser.create("node", "mrow", [parser.ParseArg(name)]));
      },
      UnderOverBracket: function(parser, name) {
        var thickness = (0, lengths_js_1.length2em)(parser.GetBrackets(name, ".1em"), 0.1);
        var height = parser.GetBrackets(name, ".2em");
        var arg = parser.GetArgument(name);
        var _a = __read(name.charAt(1) === "o" ? ["over", "accent", "bottom"] : ["under", "accentunder", "top"], 3), pos = _a[0], accent = _a[1], border = _a[2];
        var t = (0, lengths_js_1.em)(thickness);
        var base = new TexParser_js_1.default(arg, parser.stack.env, parser.configuration).mml();
        var copy = new TexParser_js_1.default(arg, parser.stack.env, parser.configuration).mml();
        var script = parser.create("node", "mpadded", [
          parser.create("node", "mphantom", [copy])
        ], {
          style: "border: ".concat(t, " solid; border-").concat(border, ": none"),
          height,
          depth: 0
        });
        var node = ParseUtil_js_1.default.underOver(parser, base, script, pos, true);
        var munderover = NodeUtil_js_1.default.getChildAt(NodeUtil_js_1.default.getChildAt(node, 0), 0);
        NodeUtil_js_1.default.setAttribute(munderover, accent, true);
        parser.Push(node);
      },
      Aboxed: function(parser, name) {
        var top = MathtoolsUtil_js_1.MathtoolsUtil.checkAlignment(parser, name);
        if (top.row.length % 2 === 1) {
          top.row.push(parser.create("node", "mtd", []));
        }
        var arg = parser.GetArgument(name);
        var rest = parser.string.substr(parser.i);
        parser.string = arg + "&&\\endAboxed";
        parser.i = 0;
        var left = parser.GetUpTo(name, "&");
        var right = parser.GetUpTo(name, "&");
        parser.GetUpTo(name, "\\endAboxed");
        var tex = ParseUtil_js_1.default.substituteArgs(parser, [left, right], "\\rlap{\\boxed{#1{}#2}}\\kern.267em\\phantom{#1}&\\phantom{{}#2}\\kern.267em");
        parser.string = tex + rest;
        parser.i = 0;
      },
      ArrowBetweenLines: function(parser, name) {
        var top = MathtoolsUtil_js_1.MathtoolsUtil.checkAlignment(parser, name);
        if (top.Size() || top.row.length) {
          throw new TexError_js_1.default("BetweenLines", "%1 must be on a row by itself", name);
        }
        var star = parser.GetStar();
        var symbol = parser.GetBrackets(name, "\\Updownarrow");
        if (star) {
          top.EndEntry();
          top.EndEntry();
        }
        var tex = star ? "\\quad" + symbol : symbol + "\\quad";
        var mml = new TexParser_js_1.default(tex, parser.stack.env, parser.configuration).mml();
        parser.Push(mml);
        top.EndEntry();
        top.EndRow();
      },
      VDotsWithin: function(parser, name) {
        var top = parser.stack.Top();
        var isFlush = top.getProperty("flushspaceabove") === top.table.length;
        var arg = "\\mmlToken{mi}{}" + parser.GetArgument(name) + "\\mmlToken{mi}{}";
        var base = new TexParser_js_1.default(arg, parser.stack.env, parser.configuration).mml();
        var mml = parser.create("node", "mpadded", [
          parser.create("node", "mpadded", [
            parser.create("node", "mo", [
              parser.create("text", "⋮")
            ])
          ], __assign({ width: 0, lspace: "-.5width" }, isFlush ? { height: "-.6em", voffset: "-.18em" } : {})),
          parser.create("node", "mphantom", [base])
        ], {
          lspace: ".5width"
        });
        parser.Push(mml);
      },
      ShortVDotsWithin: function(parser, _name) {
        var top = parser.stack.Top();
        var star = parser.GetStar();
        exports.MathtoolsMethods.FlushSpaceAbove(parser, "\\MTFlushSpaceAbove");
        !star && top.EndEntry();
        exports.MathtoolsMethods.VDotsWithin(parser, "\\vdotswithin");
        star && top.EndEntry();
        exports.MathtoolsMethods.FlushSpaceBelow(parser, "\\MTFlushSpaceBelow");
      },
      FlushSpaceAbove: function(parser, name) {
        var top = MathtoolsUtil_js_1.MathtoolsUtil.checkAlignment(parser, name);
        top.setProperty("flushspaceabove", top.table.length);
        top.addRowSpacing("-" + parser.options.mathtools["shortvdotsadjustabove"]);
      },
      FlushSpaceBelow: function(parser, name) {
        var top = MathtoolsUtil_js_1.MathtoolsUtil.checkAlignment(parser, name);
        top.Size() && top.EndEntry();
        top.EndRow();
        top.addRowSpacing("-" + parser.options.mathtools["shortvdotsadjustbelow"]);
      },
      PairedDelimiters: function(parser, name, open, close, body, n, pre, post) {
        if (body === void 0) {
          body = "#1";
        }
        if (n === void 0) {
          n = 1;
        }
        if (pre === void 0) {
          pre = "";
        }
        if (post === void 0) {
          post = "";
        }
        var star = parser.GetStar();
        var size = star ? "" : parser.GetBrackets(name);
        var _a = __read(star ? ["\\left", "\\right"] : size ? [size + "l", size + "r"] : ["", ""], 2), left = _a[0], right = _a[1];
        var delim = star ? "\\middle" : size || "";
        if (n) {
          var args = [];
          for (var i = args.length; i < n; i++) {
            args.push(parser.GetArgument(name));
          }
          pre = ParseUtil_js_1.default.substituteArgs(parser, args, pre);
          body = ParseUtil_js_1.default.substituteArgs(parser, args, body);
          post = ParseUtil_js_1.default.substituteArgs(parser, args, post);
        }
        body = body.replace(/\\delimsize/g, delim);
        parser.string = [pre, left, open, body, right, close, post, parser.string.substr(parser.i)].reduce(function(s, part) {
          return ParseUtil_js_1.default.addArgs(parser, s, part);
        }, "");
        parser.i = 0;
        ParseUtil_js_1.default.checkMaxMacros(parser);
      },
      DeclarePairedDelimiter: function(parser, name) {
        var cs = NewcommandUtil_js_1.default.GetCsNameArgument(parser, name);
        var open = parser.GetArgument(name);
        var close = parser.GetArgument(name);
        MathtoolsUtil_js_1.MathtoolsUtil.addPairedDelims(parser.configuration, cs, [open, close]);
      },
      DeclarePairedDelimiterX: function(parser, name) {
        var cs = NewcommandUtil_js_1.default.GetCsNameArgument(parser, name);
        var n = NewcommandUtil_js_1.default.GetArgCount(parser, name);
        var open = parser.GetArgument(name);
        var close = parser.GetArgument(name);
        var body = parser.GetArgument(name);
        MathtoolsUtil_js_1.MathtoolsUtil.addPairedDelims(parser.configuration, cs, [open, close, body, n]);
      },
      DeclarePairedDelimiterXPP: function(parser, name) {
        var cs = NewcommandUtil_js_1.default.GetCsNameArgument(parser, name);
        var n = NewcommandUtil_js_1.default.GetArgCount(parser, name);
        var pre = parser.GetArgument(name);
        var open = parser.GetArgument(name);
        var close = parser.GetArgument(name);
        var post = parser.GetArgument(name);
        var body = parser.GetArgument(name);
        MathtoolsUtil_js_1.MathtoolsUtil.addPairedDelims(parser.configuration, cs, [open, close, body, n, pre, post]);
      },
      CenterColon: function(parser, _name, center, force, thin) {
        if (force === void 0) {
          force = false;
        }
        if (thin === void 0) {
          thin = false;
        }
        var options = parser.options.mathtools;
        var mml = parser.create("token", "mo", {}, ":");
        if (center && (options["centercolon"] || force)) {
          var dy = options["centercolon-offset"];
          mml = parser.create("node", "mpadded", [mml], __assign({ voffset: dy, height: "+".concat(dy), depth: "-".concat(dy) }, thin ? { width: options["thincolon-dw"], lspace: options["thincolon-dx"] } : {}));
        }
        parser.Push(mml);
      },
      Relation: function(parser, _name, tex, unicode) {
        var options = parser.options.mathtools;
        if (options["use-unicode"] && unicode) {
          parser.Push(parser.create("token", "mo", { texClass: MmlNode_js_1.TEXCLASS.REL }, unicode));
        } else {
          tex = "\\mathrel{" + tex.replace(/:/g, "\\MTThinColon").replace(/-/g, "\\mathrel{-}") + "}";
          parser.string = ParseUtil_js_1.default.addArgs(parser, tex, parser.string.substr(parser.i));
          parser.i = 0;
        }
      },
      NArrow: function(parser, _name, c, dy) {
        parser.Push(parser.create("node", "TeXAtom", [
          parser.create("token", "mtext", {}, c),
          parser.create("node", "mpadded", [
            parser.create("node", "mpadded", [
              parser.create("node", "menclose", [
                parser.create("node", "mspace", [], { height: ".2em", depth: 0, width: ".4em" })
              ], { notation: "updiagonalstrike", "data-thickness": ".05em", "data-padding": 0 })
            ], { width: 0, lspace: "-.5width", voffset: dy }),
            parser.create("node", "mphantom", [
              parser.create("token", "mtext", {}, c)
            ])
          ], { width: 0, lspace: "-.5width" })
        ], { texClass: MmlNode_js_1.TEXCLASS.REL }));
      },
      SplitFrac: function(parser, name, display) {
        var num = parser.ParseArg(name);
        var den = parser.ParseArg(name);
        parser.Push(parser.create("node", "mstyle", [
          parser.create("node", "mfrac", [
            parser.create("node", "mstyle", [
              num,
              parser.create("token", "mi"),
              parser.create("token", "mspace", { width: "1em" })
            ], { scriptlevel: 0 }),
            parser.create("node", "mstyle", [
              parser.create("token", "mspace", { width: "1em" }),
              parser.create("token", "mi"),
              den
            ], { scriptlevel: 0 })
          ], { linethickness: 0, numalign: "left", denomalign: "right" })
        ], { displaystyle: display, scriptlevel: 0 }));
      },
      XMathStrut: function(parser, name) {
        var dd = parser.GetBrackets(name);
        var dh = parser.GetArgument(name);
        dh = MathtoolsUtil_js_1.MathtoolsUtil.plusOrMinus(name, dh);
        dd = MathtoolsUtil_js_1.MathtoolsUtil.plusOrMinus(name, dd || dh);
        parser.Push(parser.create("node", "TeXAtom", [
          parser.create("node", "mpadded", [
            parser.create("node", "mphantom", [
              parser.create("token", "mo", { stretchy: false }, "(")
            ])
          ], { width: 0, height: dh + "height", depth: dd + "depth" })
        ], { texClass: MmlNode_js_1.TEXCLASS.ORD }));
      },
      Prescript: function(parser, name) {
        var sup = MathtoolsUtil_js_1.MathtoolsUtil.getScript(parser, name, "sup");
        var sub = MathtoolsUtil_js_1.MathtoolsUtil.getScript(parser, name, "sub");
        var base = MathtoolsUtil_js_1.MathtoolsUtil.getScript(parser, name, "arg");
        if (NodeUtil_js_1.default.isType(sup, "none") && NodeUtil_js_1.default.isType(sub, "none")) {
          parser.Push(base);
          return;
        }
        var mml = parser.create("node", "mmultiscripts", [base]);
        NodeUtil_js_1.default.getChildren(mml).push(null, null);
        NodeUtil_js_1.default.appendChildren(mml, [parser.create("node", "mprescripts"), sub, sup]);
        mml.setProperty("fixPrescript", true);
        parser.Push(mml);
      },
      NewTagForm: function(parser, name, renew) {
        if (renew === void 0) {
          renew = false;
        }
        var tags = parser.tags;
        if (!("mtFormats" in tags)) {
          throw new TexError_js_1.default("TagsNotMT", "%1 can only be used with ams or mathtools tags", name);
        }
        var id = parser.GetArgument(name).trim();
        if (!id) {
          throw new TexError_js_1.default("InvalidTagFormID", "Tag form name can't be empty");
        }
        var format = parser.GetBrackets(name, "");
        var left = parser.GetArgument(name);
        var right = parser.GetArgument(name);
        if (!renew && tags.mtFormats.has(id)) {
          throw new TexError_js_1.default("DuplicateTagForm", "Duplicate tag form: %1", id);
        }
        tags.mtFormats.set(id, [left, right, format]);
      },
      UseTagForm: function(parser, name) {
        var tags = parser.tags;
        if (!("mtFormats" in tags)) {
          throw new TexError_js_1.default("TagsNotMT", "%1 can only be used with ams or mathtools tags", name);
        }
        var id = parser.GetArgument(name).trim();
        if (!id) {
          tags.mtCurrent = null;
          return;
        }
        if (!tags.mtFormats.has(id)) {
          throw new TexError_js_1.default("UndefinedTagForm", "Undefined tag form: %1", id);
        }
        tags.mtCurrent = tags.mtFormats.get(id);
      },
      SetOptions: function(parser, name) {
        var e_2, _a;
        var options = parser.options.mathtools;
        if (!options["allow-mathtoolsset"]) {
          throw new TexError_js_1.default("ForbiddenMathtoolsSet", "%1 is disabled", name);
        }
        var allowed = {};
        Object.keys(options).forEach(function(id2) {
          if (id2 !== "pariedDelimiters" && id2 !== "tagforms" && id2 !== "allow-mathtoolsset") {
            allowed[id2] = 1;
          }
        });
        var args = parser.GetArgument(name);
        var keys = ParseUtil_js_1.default.keyvalOptions(args, allowed, true);
        try {
          for (var _b = __values(Object.keys(keys)), _c = _b.next(); !_c.done; _c = _b.next()) {
            var id = _c.value;
            options[id] = keys[id];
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
      },
      Array: BaseMethods_js_1.default.Array,
      Macro: BaseMethods_js_1.default.Macro,
      xArrow: AmsMethods_js_1.AmsMethods.xArrow,
      HandleRef: AmsMethods_js_1.AmsMethods.HandleRef,
      AmsEqnArray: AmsMethods_js_1.AmsMethods.AmsEqnArray,
      MacroWithTemplate: NewcommandMethods_js_1.default.MacroWithTemplate
    };
  }
});

// node_modules/mathjax-full/js/input/tex/mathtools/MathtoolsMappings.js
var require_MathtoolsMappings = __commonJS({
  "node_modules/mathjax-full/js/input/tex/mathtools/MathtoolsMappings.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    var ParseMethods_js_1 = __importDefault(require_ParseMethods());
    var SymbolMap_js_1 = require_SymbolMap();
    var TexConstants_js_1 = require_TexConstants();
    var MathtoolsMethods_js_1 = require_MathtoolsMethods();
    new SymbolMap_js_1.CommandMap("mathtools-macros", {
      shoveleft: ["HandleShove", TexConstants_js_1.TexConstant.Align.LEFT],
      shoveright: ["HandleShove", TexConstants_js_1.TexConstant.Align.RIGHT],
      xleftrightarrow: ["xArrow", 8596, 10, 10],
      xLeftarrow: ["xArrow", 8656, 12, 7],
      xRightarrow: ["xArrow", 8658, 7, 12],
      xLeftrightarrow: ["xArrow", 8660, 12, 12],
      xhookleftarrow: ["xArrow", 8617, 10, 5],
      xhookrightarrow: ["xArrow", 8618, 5, 10],
      xmapsto: ["xArrow", 8614, 10, 10],
      xrightharpoondown: ["xArrow", 8641, 5, 10],
      xleftharpoondown: ["xArrow", 8637, 10, 5],
      xrightleftharpoons: ["xArrow", 8652, 10, 10],
      xrightharpoonup: ["xArrow", 8640, 5, 10],
      xleftharpoonup: ["xArrow", 8636, 10, 5],
      xleftrightharpoons: ["xArrow", 8651, 10, 10],
      mathllap: ["MathLap", "l", false],
      mathrlap: ["MathLap", "r", false],
      mathclap: ["MathLap", "c", false],
      clap: ["MtLap", "c"],
      textllap: ["MtLap", "l"],
      textrlap: ["MtLap", "r"],
      textclap: ["MtLap", "c"],
      cramped: "Cramped",
      crampedllap: ["MathLap", "l", true],
      crampedrlap: ["MathLap", "r", true],
      crampedclap: ["MathLap", "c", true],
      crampedsubstack: ["Macro", "\\begin{crampedsubarray}{c}#1\\end{crampedsubarray}", 1],
      mathmbox: "MathMBox",
      mathmakebox: "MathMakeBox",
      overbracket: "UnderOverBracket",
      underbracket: "UnderOverBracket",
      refeq: "HandleRef",
      MoveEqLeft: ["Macro", "\\hspace{#1em}&\\hspace{-#1em}", 1, "2"],
      Aboxed: "Aboxed",
      ArrowBetweenLines: "ArrowBetweenLines",
      vdotswithin: "VDotsWithin",
      shortvdotswithin: "ShortVDotsWithin",
      MTFlushSpaceAbove: "FlushSpaceAbove",
      MTFlushSpaceBelow: "FlushSpaceBelow",
      DeclarePairedDelimiter: "DeclarePairedDelimiter",
      DeclarePairedDelimiterX: "DeclarePairedDelimiterX",
      DeclarePairedDelimiterXPP: "DeclarePairedDelimiterXPP",
      DeclarePairedDelimiters: "DeclarePairedDelimiter",
      DeclarePairedDelimitersX: "DeclarePairedDelimiterX",
      DeclarePairedDelimitersXPP: "DeclarePairedDelimiterXPP",
      centercolon: ["CenterColon", true, true],
      ordinarycolon: ["CenterColon", false],
      MTThinColon: ["CenterColon", true, true, true],
      coloneqq: ["Relation", ":=", "≔"],
      Coloneqq: ["Relation", "::=", "⩴"],
      coloneq: ["Relation", ":-"],
      Coloneq: ["Relation", "::-"],
      eqqcolon: ["Relation", "=:", "≕"],
      Eqqcolon: ["Relation", "=::"],
      eqcolon: ["Relation", "-:", "∹"],
      Eqcolon: ["Relation", "-::"],
      colonapprox: ["Relation", ":\\approx"],
      Colonapprox: ["Relation", "::\\approx"],
      colonsim: ["Relation", ":\\sim"],
      Colonsim: ["Relation", "::\\sim"],
      dblcolon: ["Relation", "::", "∷"],
      nuparrow: ["NArrow", "↑", ".06em"],
      ndownarrow: ["NArrow", "↓", ".25em"],
      bigtimes: ["Macro", "\\mathop{\\Large\\kern-.1em\\boldsymbol{\\times}\\kern-.1em}"],
      splitfrac: ["SplitFrac", false],
      splitdfrac: ["SplitFrac", true],
      xmathstrut: "XMathStrut",
      prescript: "Prescript",
      newtagform: ["NewTagForm", false],
      renewtagform: ["NewTagForm", true],
      usetagform: "UseTagForm",
      adjustlimits: [
        "MacroWithTemplate",
        "\\mathop{{#1}\\vphantom{{#3}}}_{{#2}\\vphantom{{#4}}}\\mathop{{#3}\\vphantom{{#1}}}_{{#4}\\vphantom{{#2}}}",
        4,
        ,
        "_",
        ,
        "_"
      ],
      mathtoolsset: "SetOptions"
    }, MathtoolsMethods_js_1.MathtoolsMethods);
    new SymbolMap_js_1.EnvironmentMap("mathtools-environments", ParseMethods_js_1.default.environment, {
      dcases: ["Array", null, "\\{", "", "ll", null, ".2em", "D"],
      rcases: ["Array", null, "", "\\}", "ll", null, ".2em"],
      drcases: ["Array", null, "", "\\}", "ll", null, ".2em", "D"],
      "dcases*": ["Cases", null, "{", "", "D"],
      "rcases*": ["Cases", null, "", "}"],
      "drcases*": ["Cases", null, "", "}", "D"],
      "cases*": ["Cases", null, "{", ""],
      "matrix*": ["MtMatrix", null, null, null],
      "pmatrix*": ["MtMatrix", null, "(", ")"],
      "bmatrix*": ["MtMatrix", null, "[", "]"],
      "Bmatrix*": ["MtMatrix", null, "\\{", "\\}"],
      "vmatrix*": ["MtMatrix", null, "\\vert", "\\vert"],
      "Vmatrix*": ["MtMatrix", null, "\\Vert", "\\Vert"],
      "smallmatrix*": ["MtSmallMatrix", null, null, null],
      psmallmatrix: ["MtSmallMatrix", null, "(", ")", "c"],
      "psmallmatrix*": ["MtSmallMatrix", null, "(", ")"],
      bsmallmatrix: ["MtSmallMatrix", null, "[", "]", "c"],
      "bsmallmatrix*": ["MtSmallMatrix", null, "[", "]"],
      Bsmallmatrix: ["MtSmallMatrix", null, "\\{", "\\}", "c"],
      "Bsmallmatrix*": ["MtSmallMatrix", null, "\\{", "\\}"],
      vsmallmatrix: ["MtSmallMatrix", null, "\\vert", "\\vert", "c"],
      "vsmallmatrix*": ["MtSmallMatrix", null, "\\vert", "\\vert"],
      Vsmallmatrix: ["MtSmallMatrix", null, "\\Vert", "\\Vert", "c"],
      "Vsmallmatrix*": ["MtSmallMatrix", null, "\\Vert", "\\Vert"],
      crampedsubarray: ["Array", null, null, null, null, "0em", "0.1em", "S'", 1],
      multlined: "MtMultlined",
      spreadlines: ["SpreadLines", true],
      lgathered: ["AmsEqnArray", null, null, null, "l", null, ".5em", "D"],
      rgathered: ["AmsEqnArray", null, null, null, "r", null, ".5em", "D"]
    }, MathtoolsMethods_js_1.MathtoolsMethods);
    new SymbolMap_js_1.DelimiterMap("mathtools-delimiters", ParseMethods_js_1.default.delimiter, {
      "\\lparen": "(",
      "\\rparen": ")"
    });
    new SymbolMap_js_1.CommandMap("mathtools-characters", {
      ":": ["CenterColon", true]
    }, MathtoolsMethods_js_1.MathtoolsMethods);
  }
});

// node_modules/mathjax-full/js/input/tex/mathtools/MathtoolsTags.js
var require_MathtoolsTags = __commonJS({
  "node_modules/mathjax-full/js/input/tex/mathtools/MathtoolsTags.js"(exports) {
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
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.MathtoolsTagFormat = void 0;
    var TexError_js_1 = __importDefault(require_TexError());
    var Tags_js_1 = require_Tags();
    var tagID = 0;
    function MathtoolsTagFormat(config, jax) {
      var tags = jax.parseOptions.options.tags;
      if (tags !== "base" && config.tags.hasOwnProperty(tags)) {
        Tags_js_1.TagsFactory.add(tags, config.tags[tags]);
      }
      var TagClass = Tags_js_1.TagsFactory.create(jax.parseOptions.options.tags).constructor;
      var TagFormat = (function(_super) {
        __extends(TagFormat2, _super);
        function TagFormat2() {
          var e_1, _a;
          var _this = _super.call(this) || this;
          _this.mtFormats = /* @__PURE__ */ new Map();
          _this.mtCurrent = null;
          var forms = jax.parseOptions.options.mathtools.tagforms;
          try {
            for (var _b = __values(Object.keys(forms)), _c = _b.next(); !_c.done; _c = _b.next()) {
              var form = _c.value;
              if (!Array.isArray(forms[form]) || forms[form].length !== 3) {
                throw new TexError_js_1.default("InvalidTagFormDef", 'The tag form definition for "%1" should be an array fo three strings', form);
              }
              _this.mtFormats.set(form, forms[form]);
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
        TagFormat2.prototype.formatTag = function(tag) {
          if (this.mtCurrent) {
            var _a = __read(this.mtCurrent, 3), left = _a[0], right = _a[1], format = _a[2];
            return format ? "".concat(left).concat(format, "{").concat(tag, "}").concat(right) : "".concat(left).concat(tag).concat(right);
          }
          return _super.prototype.formatTag.call(this, tag);
        };
        return TagFormat2;
      })(TagClass);
      tagID++;
      var tagName = "MathtoolsTags-" + tagID;
      Tags_js_1.TagsFactory.add(tagName, TagFormat);
      jax.parseOptions.options.tags = tagName;
    }
    exports.MathtoolsTagFormat = MathtoolsTagFormat;
  }
});

// node_modules/mathjax-full/js/input/tex/mathtools/MathtoolsItems.js
var require_MathtoolsItems = __commonJS({
  "node_modules/mathjax-full/js/input/tex/mathtools/MathtoolsItems.js"(exports) {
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
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.MultlinedItem = void 0;
    var AmsItems_js_1 = require_AmsItems();
    var NodeUtil_js_1 = __importDefault(require_NodeUtil());
    var TexConstants_js_1 = require_TexConstants();
    var MultlinedItem = (function(_super) {
      __extends(MultlinedItem2, _super);
      function MultlinedItem2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      Object.defineProperty(MultlinedItem2.prototype, "kind", {
        get: function() {
          return "multlined";
        },
        enumerable: false,
        configurable: true
      });
      MultlinedItem2.prototype.EndTable = function() {
        if (this.Size() || this.row.length) {
          this.EndEntry();
          this.EndRow();
        }
        if (this.table.length > 1) {
          var options = this.factory.configuration.options.mathtools;
          var gap = options.multlinegap;
          var firstskip = options["firstline-afterskip"] || gap;
          var lastskip = options["lastline-preskip"] || gap;
          var first = NodeUtil_js_1.default.getChildren(this.table[0])[0];
          if (NodeUtil_js_1.default.getAttribute(first, "columnalign") !== TexConstants_js_1.TexConstant.Align.RIGHT) {
            first.appendChild(this.create("node", "mspace", [], { width: firstskip }));
          }
          var last = NodeUtil_js_1.default.getChildren(this.table[this.table.length - 1])[0];
          if (NodeUtil_js_1.default.getAttribute(last, "columnalign") !== TexConstants_js_1.TexConstant.Align.LEFT) {
            var top_1 = NodeUtil_js_1.default.getChildren(last)[0];
            top_1.childNodes.unshift(null);
            var space = this.create("node", "mspace", [], { width: lastskip });
            NodeUtil_js_1.default.setChild(top_1, 0, space);
          }
        }
        _super.prototype.EndTable.call(this);
      };
      return MultlinedItem2;
    })(AmsItems_js_1.MultlineItem);
    exports.MultlinedItem = MultlinedItem;
  }
});

// node_modules/mathjax-full/js/input/tex/mathtools/MathtoolsConfiguration.js
var require_MathtoolsConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/mathtools/MathtoolsConfiguration.js"(exports) {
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
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    var _a;
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.MathtoolsConfiguration = exports.fixPrescripts = exports.PAIREDDELIMS = void 0;
    var Configuration_js_1 = require_Configuration();
    var SymbolMap_js_1 = require_SymbolMap();
    var NodeUtil_js_1 = __importDefault(require_NodeUtil());
    var Options_js_1 = require_Options();
    require_MathtoolsMappings();
    var MathtoolsUtil_js_1 = require_MathtoolsUtil();
    var MathtoolsTags_js_1 = require_MathtoolsTags();
    var MathtoolsItems_js_1 = require_MathtoolsItems();
    exports.PAIREDDELIMS = "mathtools-paired-delims";
    function initMathtools(config) {
      new SymbolMap_js_1.CommandMap(exports.PAIREDDELIMS, {}, {});
      config.append(Configuration_js_1.Configuration.local({ handler: { macro: [exports.PAIREDDELIMS] }, priority: -5 }));
    }
    function configMathtools(config, jax) {
      var e_1, _a2;
      var parser = jax.parseOptions;
      var pairedDelims = parser.options.mathtools.pairedDelimiters;
      try {
        for (var _b = __values(Object.keys(pairedDelims)), _c = _b.next(); !_c.done; _c = _b.next()) {
          var cs = _c.value;
          MathtoolsUtil_js_1.MathtoolsUtil.addPairedDelims(parser, cs, pairedDelims[cs]);
        }
      } catch (e_1_1) {
        e_1 = { error: e_1_1 };
      } finally {
        try {
          if (_c && !_c.done && (_a2 = _b.return)) _a2.call(_b);
        } finally {
          if (e_1) throw e_1.error;
        }
      }
      (0, MathtoolsTags_js_1.MathtoolsTagFormat)(config, jax);
    }
    function fixPrescripts(_a2) {
      var e_2, _b, e_3, _c, e_4, _d;
      var data = _a2.data;
      try {
        for (var _e = __values(data.getList("mmultiscripts")), _f = _e.next(); !_f.done; _f = _e.next()) {
          var node = _f.value;
          if (!node.getProperty("fixPrescript"))
            continue;
          var childNodes = NodeUtil_js_1.default.getChildren(node);
          var n = 0;
          try {
            for (var _g = (e_3 = void 0, __values([1, 2])), _h = _g.next(); !_h.done; _h = _g.next()) {
              var i = _h.value;
              if (!childNodes[i]) {
                NodeUtil_js_1.default.setChild(node, i, data.nodeFactory.create("node", "none"));
                n++;
              }
            }
          } catch (e_3_1) {
            e_3 = { error: e_3_1 };
          } finally {
            try {
              if (_h && !_h.done && (_c = _g.return)) _c.call(_g);
            } finally {
              if (e_3) throw e_3.error;
            }
          }
          try {
            for (var _j = (e_4 = void 0, __values([4, 5])), _k = _j.next(); !_k.done; _k = _j.next()) {
              var i = _k.value;
              if (NodeUtil_js_1.default.isType(childNodes[i], "mrow") && NodeUtil_js_1.default.getChildren(childNodes[i]).length === 0) {
                NodeUtil_js_1.default.setChild(node, i, data.nodeFactory.create("node", "none"));
              }
            }
          } catch (e_4_1) {
            e_4 = { error: e_4_1 };
          } finally {
            try {
              if (_k && !_k.done && (_d = _j.return)) _d.call(_j);
            } finally {
              if (e_4) throw e_4.error;
            }
          }
          if (n === 2) {
            childNodes.splice(1, 2);
          }
        }
      } catch (e_2_1) {
        e_2 = { error: e_2_1 };
      } finally {
        try {
          if (_f && !_f.done && (_b = _e.return)) _b.call(_e);
        } finally {
          if (e_2) throw e_2.error;
        }
      }
    }
    exports.fixPrescripts = fixPrescripts;
    exports.MathtoolsConfiguration = Configuration_js_1.Configuration.create("mathtools", {
      handler: {
        macro: ["mathtools-macros", "mathtools-delimiters"],
        environment: ["mathtools-environments"],
        delimiter: ["mathtools-delimiters"],
        character: ["mathtools-characters"]
      },
      items: (_a = {}, _a[MathtoolsItems_js_1.MultlinedItem.prototype.kind] = MathtoolsItems_js_1.MultlinedItem, _a),
      init: initMathtools,
      config: configMathtools,
      postprocessors: [[fixPrescripts, -6]],
      options: {
        mathtools: {
          "multlinegap": "1em",
          "multlined-pos": "c",
          "firstline-afterskip": "",
          "lastline-preskip": "",
          "smallmatrix-align": "c",
          "shortvdotsadjustabove": ".2em",
          "shortvdotsadjustbelow": ".2em",
          "centercolon": false,
          "centercolon-offset": ".04em",
          "thincolon-dx": "-.04em",
          "thincolon-dw": "-.08em",
          "use-unicode": false,
          "prescript-sub-format": "",
          "prescript-sup-format": "",
          "prescript-arg-format": "",
          "allow-mathtoolsset": true,
          pairedDelimiters: (0, Options_js_1.expandable)({}),
          tagforms: (0, Options_js_1.expandable)({})
        }
      }
    });
  }
});

export {
  require_AmsConfiguration,
  require_NewcommandUtil,
  require_NewcommandMethods,
  require_MathtoolsConfiguration
};
