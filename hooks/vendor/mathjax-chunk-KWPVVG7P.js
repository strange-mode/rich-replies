import {
  require_InputJax
} from "./mathjax-chunk-52KJY6TE.js";
import {
  require_Factory,
  require_MathItem
} from "./mathjax-chunk-ST6R4RC5.js";
import {
  require_NodeFactory
} from "./mathjax-chunk-R24SHPCS.js";
import {
  require_BaseItems,
  require_BaseMethods,
  require_Configuration,
  require_MapHandler,
  require_NodeUtil,
  require_ParseMethods,
  require_ParseUtil,
  require_StackItem,
  require_SymbolMap,
  require_Tags,
  require_TexConstants,
  require_TexError,
  require_TexParser
} from "./mathjax-chunk-CWHOID44.js";
import {
  require_OperatorDictionary
} from "./mathjax-chunk-HOE6XVR3.js";
import {
  require_lengths
} from "./mathjax-chunk-TV7P33RK.js";
import {
  require_MmlNode,
  require_string
} from "./mathjax-chunk-C2GA2TUF.js";
import {
  require_Options
} from "./mathjax-chunk-EG5WJGW4.js";
import {
  __commonJS
} from "./mathjax-chunk-SGZTTA2A.js";

// node_modules/mathjax-full/js/input/tex/base/BaseMappings.js
var require_BaseMappings = __commonJS({
  "node_modules/mathjax-full/js/input/tex/base/BaseMappings.js"(exports) {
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
    var sm = __importStar(require_SymbolMap());
    var TexConstants_js_1 = require_TexConstants();
    var BaseMethods_js_1 = __importDefault(require_BaseMethods());
    var ParseMethods_js_1 = __importDefault(require_ParseMethods());
    var ParseUtil_js_1 = __importDefault(require_ParseUtil());
    var MmlNode_js_1 = require_MmlNode();
    var lengths_js_1 = require_lengths();
    new sm.RegExpMap("letter", ParseMethods_js_1.default.variable, /[a-z]/i);
    new sm.RegExpMap("digit", ParseMethods_js_1.default.digit, /[0-9.,]/);
    new sm.RegExpMap("command", ParseMethods_js_1.default.controlSequence, /^\\/);
    new sm.MacroMap("special", {
      "{": "Open",
      "}": "Close",
      "~": "Tilde",
      "^": "Superscript",
      "_": "Subscript",
      " ": "Space",
      "	": "Space",
      "\r": "Space",
      "\n": "Space",
      "'": "Prime",
      "%": "Comment",
      "&": "Entry",
      "#": "Hash",
      " ": "Space",
      "’": "Prime"
    }, BaseMethods_js_1.default);
    new sm.CharacterMap("mathchar0mi", ParseMethods_js_1.default.mathchar0mi, {
      alpha: "α",
      beta: "β",
      gamma: "γ",
      delta: "δ",
      epsilon: "ϵ",
      zeta: "ζ",
      eta: "η",
      theta: "θ",
      iota: "ι",
      kappa: "κ",
      lambda: "λ",
      mu: "μ",
      nu: "ν",
      xi: "ξ",
      omicron: "ο",
      pi: "π",
      rho: "ρ",
      sigma: "σ",
      tau: "τ",
      upsilon: "υ",
      phi: "ϕ",
      chi: "χ",
      psi: "ψ",
      omega: "ω",
      varepsilon: "ε",
      vartheta: "ϑ",
      varpi: "ϖ",
      varrho: "ϱ",
      varsigma: "ς",
      varphi: "φ",
      S: ["§", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }],
      aleph: ["ℵ", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }],
      hbar: ["ℏ", { variantForm: true }],
      imath: "ı",
      jmath: "ȷ",
      ell: "ℓ",
      wp: ["℘", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }],
      Re: ["ℜ", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }],
      Im: ["ℑ", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }],
      partial: ["∂", { mathvariant: TexConstants_js_1.TexConstant.Variant.ITALIC }],
      infty: ["∞", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }],
      prime: ["′", { variantForm: true }],
      emptyset: ["∅", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }],
      nabla: ["∇", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }],
      top: ["⊤", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }],
      bot: ["⊥", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }],
      angle: ["∠", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }],
      triangle: ["△", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }],
      backslash: ["∖", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }],
      forall: ["∀", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }],
      exists: ["∃", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }],
      neg: ["¬", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }],
      lnot: ["¬", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }],
      flat: ["♭", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }],
      natural: ["♮", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }],
      sharp: ["♯", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }],
      clubsuit: ["♣", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }],
      diamondsuit: ["♢", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }],
      heartsuit: ["♡", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }],
      spadesuit: ["♠", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }]
    });
    new sm.CharacterMap("mathchar0mo", ParseMethods_js_1.default.mathchar0mo, {
      surd: "√",
      coprod: ["∐", {
        texClass: MmlNode_js_1.TEXCLASS.OP,
        movesupsub: true
      }],
      bigvee: ["⋁", {
        texClass: MmlNode_js_1.TEXCLASS.OP,
        movesupsub: true
      }],
      bigwedge: ["⋀", {
        texClass: MmlNode_js_1.TEXCLASS.OP,
        movesupsub: true
      }],
      biguplus: ["⨄", {
        texClass: MmlNode_js_1.TEXCLASS.OP,
        movesupsub: true
      }],
      bigcap: ["⋂", {
        texClass: MmlNode_js_1.TEXCLASS.OP,
        movesupsub: true
      }],
      bigcup: ["⋃", {
        texClass: MmlNode_js_1.TEXCLASS.OP,
        movesupsub: true
      }],
      "int": ["∫", { texClass: MmlNode_js_1.TEXCLASS.OP }],
      intop: ["∫", {
        texClass: MmlNode_js_1.TEXCLASS.OP,
        movesupsub: true,
        movablelimits: true
      }],
      iint: ["∬", { texClass: MmlNode_js_1.TEXCLASS.OP }],
      iiint: ["∭", { texClass: MmlNode_js_1.TEXCLASS.OP }],
      prod: ["∏", {
        texClass: MmlNode_js_1.TEXCLASS.OP,
        movesupsub: true
      }],
      sum: ["∑", {
        texClass: MmlNode_js_1.TEXCLASS.OP,
        movesupsub: true
      }],
      bigotimes: ["⨂", {
        texClass: MmlNode_js_1.TEXCLASS.OP,
        movesupsub: true
      }],
      bigoplus: ["⨁", {
        texClass: MmlNode_js_1.TEXCLASS.OP,
        movesupsub: true
      }],
      bigodot: ["⨀", {
        texClass: MmlNode_js_1.TEXCLASS.OP,
        movesupsub: true
      }],
      oint: ["∮", { texClass: MmlNode_js_1.TEXCLASS.OP }],
      bigsqcup: ["⨆", {
        texClass: MmlNode_js_1.TEXCLASS.OP,
        movesupsub: true
      }],
      smallint: ["∫", { largeop: false }],
      triangleleft: "◃",
      triangleright: "▹",
      bigtriangleup: "△",
      bigtriangledown: "▽",
      wedge: "∧",
      land: "∧",
      vee: "∨",
      lor: "∨",
      cap: "∩",
      cup: "∪",
      ddagger: "‡",
      dagger: "†",
      sqcap: "⊓",
      sqcup: "⊔",
      uplus: "⊎",
      amalg: "⨿",
      diamond: "⋄",
      bullet: "∙",
      wr: "≀",
      div: "÷",
      divsymbol: "÷",
      odot: ["⊙", { largeop: false }],
      oslash: ["⊘", { largeop: false }],
      otimes: ["⊗", { largeop: false }],
      ominus: ["⊖", { largeop: false }],
      oplus: ["⊕", { largeop: false }],
      mp: "∓",
      pm: "±",
      circ: "∘",
      bigcirc: "◯",
      setminus: "∖",
      cdot: "⋅",
      ast: "∗",
      times: "×",
      star: "⋆",
      propto: "∝",
      sqsubseteq: "⊑",
      sqsupseteq: "⊒",
      parallel: "∥",
      mid: "∣",
      dashv: "⊣",
      vdash: "⊢",
      leq: "≤",
      le: "≤",
      geq: "≥",
      ge: "≥",
      lt: "<",
      gt: ">",
      succ: "≻",
      prec: "≺",
      approx: "≈",
      succeq: "⪰",
      preceq: "⪯",
      supset: "⊃",
      subset: "⊂",
      supseteq: "⊇",
      subseteq: "⊆",
      "in": "∈",
      ni: "∋",
      notin: "∉",
      owns: "∋",
      gg: "≫",
      ll: "≪",
      sim: "∼",
      simeq: "≃",
      perp: "⊥",
      equiv: "≡",
      asymp: "≍",
      smile: "⌣",
      frown: "⌢",
      ne: "≠",
      neq: "≠",
      cong: "≅",
      doteq: "≐",
      bowtie: "⋈",
      models: "⊨",
      notChar: "⧸",
      Leftrightarrow: "⇔",
      Leftarrow: "⇐",
      Rightarrow: "⇒",
      leftrightarrow: "↔",
      leftarrow: "←",
      gets: "←",
      rightarrow: "→",
      to: ["→", { accent: false }],
      mapsto: "↦",
      leftharpoonup: "↼",
      leftharpoondown: "↽",
      rightharpoonup: "⇀",
      rightharpoondown: "⇁",
      nearrow: "↗",
      searrow: "↘",
      nwarrow: "↖",
      swarrow: "↙",
      rightleftharpoons: "⇌",
      hookrightarrow: "↪",
      hookleftarrow: "↩",
      longleftarrow: "⟵",
      Longleftarrow: "⟸",
      longrightarrow: "⟶",
      Longrightarrow: "⟹",
      Longleftrightarrow: "⟺",
      longleftrightarrow: "⟷",
      longmapsto: "⟼",
      ldots: "…",
      cdots: "⋯",
      vdots: "⋮",
      ddots: "⋱",
      dotsc: "…",
      dotsb: "⋯",
      dotsm: "⋯",
      dotsi: "⋯",
      dotso: "…",
      ldotp: [".", { texClass: MmlNode_js_1.TEXCLASS.PUNCT }],
      cdotp: ["⋅", { texClass: MmlNode_js_1.TEXCLASS.PUNCT }],
      colon: [":", { texClass: MmlNode_js_1.TEXCLASS.PUNCT }]
    });
    new sm.CharacterMap("mathchar7", ParseMethods_js_1.default.mathchar7, {
      Gamma: "Γ",
      Delta: "Δ",
      Theta: "Θ",
      Lambda: "Λ",
      Xi: "Ξ",
      Pi: "Π",
      Sigma: "Σ",
      Upsilon: "Υ",
      Phi: "Φ",
      Psi: "Ψ",
      Omega: "Ω",
      "_": "_",
      "#": "#",
      "$": "$",
      "%": "%",
      "&": "&",
      And: "&"
    });
    new sm.DelimiterMap("delimiter", ParseMethods_js_1.default.delimiter, {
      "(": "(",
      ")": ")",
      "[": "[",
      "]": "]",
      "<": "⟨",
      ">": "⟩",
      "\\lt": "⟨",
      "\\gt": "⟩",
      "/": "/",
      "|": ["|", { texClass: MmlNode_js_1.TEXCLASS.ORD }],
      ".": "",
      "\\\\": "\\",
      "\\lmoustache": "⎰",
      "\\rmoustache": "⎱",
      "\\lgroup": "⟮",
      "\\rgroup": "⟯",
      "\\arrowvert": "⏐",
      "\\Arrowvert": "‖",
      "\\bracevert": "⎪",
      "\\Vert": ["‖", { texClass: MmlNode_js_1.TEXCLASS.ORD }],
      "\\|": ["‖", { texClass: MmlNode_js_1.TEXCLASS.ORD }],
      "\\vert": ["|", { texClass: MmlNode_js_1.TEXCLASS.ORD }],
      "\\uparrow": "↑",
      "\\downarrow": "↓",
      "\\updownarrow": "↕",
      "\\Uparrow": "⇑",
      "\\Downarrow": "⇓",
      "\\Updownarrow": "⇕",
      "\\backslash": "\\",
      "\\rangle": "⟩",
      "\\langle": "⟨",
      "\\rbrace": "}",
      "\\lbrace": "{",
      "\\}": "}",
      "\\{": "{",
      "\\rceil": "⌉",
      "\\lceil": "⌈",
      "\\rfloor": "⌋",
      "\\lfloor": "⌊",
      "\\lbrack": "[",
      "\\rbrack": "]"
    });
    new sm.CommandMap("macros", {
      displaystyle: ["SetStyle", "D", true, 0],
      textstyle: ["SetStyle", "T", false, 0],
      scriptstyle: ["SetStyle", "S", false, 1],
      scriptscriptstyle: ["SetStyle", "SS", false, 2],
      rm: ["SetFont", TexConstants_js_1.TexConstant.Variant.NORMAL],
      mit: ["SetFont", TexConstants_js_1.TexConstant.Variant.ITALIC],
      oldstyle: ["SetFont", TexConstants_js_1.TexConstant.Variant.OLDSTYLE],
      cal: ["SetFont", TexConstants_js_1.TexConstant.Variant.CALLIGRAPHIC],
      it: ["SetFont", TexConstants_js_1.TexConstant.Variant.MATHITALIC],
      bf: ["SetFont", TexConstants_js_1.TexConstant.Variant.BOLD],
      bbFont: ["SetFont", TexConstants_js_1.TexConstant.Variant.DOUBLESTRUCK],
      scr: ["SetFont", TexConstants_js_1.TexConstant.Variant.SCRIPT],
      frak: ["SetFont", TexConstants_js_1.TexConstant.Variant.FRAKTUR],
      sf: ["SetFont", TexConstants_js_1.TexConstant.Variant.SANSSERIF],
      tt: ["SetFont", TexConstants_js_1.TexConstant.Variant.MONOSPACE],
      mathrm: ["MathFont", TexConstants_js_1.TexConstant.Variant.NORMAL],
      mathup: ["MathFont", TexConstants_js_1.TexConstant.Variant.NORMAL],
      mathnormal: ["MathFont", ""],
      mathbf: ["MathFont", TexConstants_js_1.TexConstant.Variant.BOLD],
      mathbfup: ["MathFont", TexConstants_js_1.TexConstant.Variant.BOLD],
      mathit: ["MathFont", TexConstants_js_1.TexConstant.Variant.MATHITALIC],
      mathbfit: ["MathFont", TexConstants_js_1.TexConstant.Variant.BOLDITALIC],
      mathbb: ["MathFont", TexConstants_js_1.TexConstant.Variant.DOUBLESTRUCK],
      Bbb: ["MathFont", TexConstants_js_1.TexConstant.Variant.DOUBLESTRUCK],
      mathfrak: ["MathFont", TexConstants_js_1.TexConstant.Variant.FRAKTUR],
      mathbffrak: ["MathFont", TexConstants_js_1.TexConstant.Variant.BOLDFRAKTUR],
      mathscr: ["MathFont", TexConstants_js_1.TexConstant.Variant.SCRIPT],
      mathbfscr: ["MathFont", TexConstants_js_1.TexConstant.Variant.BOLDSCRIPT],
      mathsf: ["MathFont", TexConstants_js_1.TexConstant.Variant.SANSSERIF],
      mathsfup: ["MathFont", TexConstants_js_1.TexConstant.Variant.SANSSERIF],
      mathbfsf: ["MathFont", TexConstants_js_1.TexConstant.Variant.BOLDSANSSERIF],
      mathbfsfup: ["MathFont", TexConstants_js_1.TexConstant.Variant.BOLDSANSSERIF],
      mathsfit: ["MathFont", TexConstants_js_1.TexConstant.Variant.SANSSERIFITALIC],
      mathbfsfit: ["MathFont", TexConstants_js_1.TexConstant.Variant.SANSSERIFBOLDITALIC],
      mathtt: ["MathFont", TexConstants_js_1.TexConstant.Variant.MONOSPACE],
      mathcal: ["MathFont", TexConstants_js_1.TexConstant.Variant.CALLIGRAPHIC],
      mathbfcal: ["MathFont", TexConstants_js_1.TexConstant.Variant.BOLDCALLIGRAPHIC],
      symrm: ["MathFont", TexConstants_js_1.TexConstant.Variant.NORMAL],
      symup: ["MathFont", TexConstants_js_1.TexConstant.Variant.NORMAL],
      symnormal: ["MathFont", ""],
      symbf: ["MathFont", TexConstants_js_1.TexConstant.Variant.BOLD],
      symbfup: ["MathFont", TexConstants_js_1.TexConstant.Variant.BOLD],
      symit: ["MathFont", TexConstants_js_1.TexConstant.Variant.ITALIC],
      symbfit: ["MathFont", TexConstants_js_1.TexConstant.Variant.BOLDITALIC],
      symbb: ["MathFont", TexConstants_js_1.TexConstant.Variant.DOUBLESTRUCK],
      symfrak: ["MathFont", TexConstants_js_1.TexConstant.Variant.FRAKTUR],
      symbffrak: ["MathFont", TexConstants_js_1.TexConstant.Variant.BOLDFRAKTUR],
      symscr: ["MathFont", TexConstants_js_1.TexConstant.Variant.SCRIPT],
      symbfscr: ["MathFont", TexConstants_js_1.TexConstant.Variant.BOLDSCRIPT],
      symsf: ["MathFont", TexConstants_js_1.TexConstant.Variant.SANSSERIF],
      symsfup: ["MathFont", TexConstants_js_1.TexConstant.Variant.SANSSERIF],
      symbfsf: ["MathFont", TexConstants_js_1.TexConstant.Variant.BOLDSANSSERIF],
      symbfsfup: ["MathFont", TexConstants_js_1.TexConstant.Variant.BOLDSANSSERIF],
      symsfit: ["MathFont", TexConstants_js_1.TexConstant.Variant.SANSSERIFITALIC],
      symbfsfit: ["MathFont", TexConstants_js_1.TexConstant.Variant.SANSSERIFBOLDITALIC],
      symtt: ["MathFont", TexConstants_js_1.TexConstant.Variant.MONOSPACE],
      symcal: ["MathFont", TexConstants_js_1.TexConstant.Variant.CALLIGRAPHIC],
      symbfcal: ["MathFont", TexConstants_js_1.TexConstant.Variant.BOLDCALLIGRAPHIC],
      textrm: ["HBox", null, TexConstants_js_1.TexConstant.Variant.NORMAL],
      textup: ["HBox", null, TexConstants_js_1.TexConstant.Variant.NORMAL],
      textnormal: ["HBox"],
      textit: ["HBox", null, TexConstants_js_1.TexConstant.Variant.ITALIC],
      textbf: ["HBox", null, TexConstants_js_1.TexConstant.Variant.BOLD],
      textsf: ["HBox", null, TexConstants_js_1.TexConstant.Variant.SANSSERIF],
      texttt: ["HBox", null, TexConstants_js_1.TexConstant.Variant.MONOSPACE],
      tiny: ["SetSize", 0.5],
      Tiny: ["SetSize", 0.6],
      scriptsize: ["SetSize", 0.7],
      small: ["SetSize", 0.85],
      normalsize: ["SetSize", 1],
      large: ["SetSize", 1.2],
      Large: ["SetSize", 1.44],
      LARGE: ["SetSize", 1.73],
      huge: ["SetSize", 2.07],
      Huge: ["SetSize", 2.49],
      arcsin: "NamedFn",
      arccos: "NamedFn",
      arctan: "NamedFn",
      arg: "NamedFn",
      cos: "NamedFn",
      cosh: "NamedFn",
      cot: "NamedFn",
      coth: "NamedFn",
      csc: "NamedFn",
      deg: "NamedFn",
      det: "NamedOp",
      dim: "NamedFn",
      exp: "NamedFn",
      gcd: "NamedOp",
      hom: "NamedFn",
      inf: "NamedOp",
      ker: "NamedFn",
      lg: "NamedFn",
      lim: "NamedOp",
      liminf: ["NamedOp", "lim&thinsp;inf"],
      limsup: ["NamedOp", "lim&thinsp;sup"],
      ln: "NamedFn",
      log: "NamedFn",
      max: "NamedOp",
      min: "NamedOp",
      Pr: "NamedOp",
      sec: "NamedFn",
      sin: "NamedFn",
      sinh: "NamedFn",
      sup: "NamedOp",
      tan: "NamedFn",
      tanh: "NamedFn",
      limits: ["Limits", 1],
      nolimits: ["Limits", 0],
      overline: ["UnderOver", "2015"],
      underline: ["UnderOver", "2015"],
      overbrace: ["UnderOver", "23DE", 1],
      underbrace: ["UnderOver", "23DF", 1],
      overparen: ["UnderOver", "23DC"],
      underparen: ["UnderOver", "23DD"],
      overrightarrow: ["UnderOver", "2192"],
      underrightarrow: ["UnderOver", "2192"],
      overleftarrow: ["UnderOver", "2190"],
      underleftarrow: ["UnderOver", "2190"],
      overleftrightarrow: ["UnderOver", "2194"],
      underleftrightarrow: ["UnderOver", "2194"],
      overset: "Overset",
      underset: "Underset",
      overunderset: "Overunderset",
      stackrel: ["Macro", "\\mathrel{\\mathop{#2}\\limits^{#1}}", 2],
      stackbin: ["Macro", "\\mathbin{\\mathop{#2}\\limits^{#1}}", 2],
      over: "Over",
      overwithdelims: "Over",
      atop: "Over",
      atopwithdelims: "Over",
      above: "Over",
      abovewithdelims: "Over",
      brace: ["Over", "{", "}"],
      brack: ["Over", "[", "]"],
      choose: ["Over", "(", ")"],
      frac: "Frac",
      sqrt: "Sqrt",
      root: "Root",
      uproot: ["MoveRoot", "upRoot"],
      leftroot: ["MoveRoot", "leftRoot"],
      left: "LeftRight",
      right: "LeftRight",
      middle: "LeftRight",
      llap: "Lap",
      rlap: "Lap",
      raise: "RaiseLower",
      lower: "RaiseLower",
      moveleft: "MoveLeftRight",
      moveright: "MoveLeftRight",
      ",": ["Spacer", lengths_js_1.MATHSPACE.thinmathspace],
      ":": ["Spacer", lengths_js_1.MATHSPACE.mediummathspace],
      ">": ["Spacer", lengths_js_1.MATHSPACE.mediummathspace],
      ";": ["Spacer", lengths_js_1.MATHSPACE.thickmathspace],
      "!": ["Spacer", lengths_js_1.MATHSPACE.negativethinmathspace],
      enspace: ["Spacer", 0.5],
      quad: ["Spacer", 1],
      qquad: ["Spacer", 2],
      thinspace: ["Spacer", lengths_js_1.MATHSPACE.thinmathspace],
      negthinspace: ["Spacer", lengths_js_1.MATHSPACE.negativethinmathspace],
      hskip: "Hskip",
      hspace: "Hskip",
      kern: "Hskip",
      mskip: "Hskip",
      mspace: "Hskip",
      mkern: "Hskip",
      rule: "rule",
      Rule: ["Rule"],
      Space: ["Rule", "blank"],
      nonscript: "Nonscript",
      big: ["MakeBig", MmlNode_js_1.TEXCLASS.ORD, 0.85],
      Big: ["MakeBig", MmlNode_js_1.TEXCLASS.ORD, 1.15],
      bigg: ["MakeBig", MmlNode_js_1.TEXCLASS.ORD, 1.45],
      Bigg: ["MakeBig", MmlNode_js_1.TEXCLASS.ORD, 1.75],
      bigl: ["MakeBig", MmlNode_js_1.TEXCLASS.OPEN, 0.85],
      Bigl: ["MakeBig", MmlNode_js_1.TEXCLASS.OPEN, 1.15],
      biggl: ["MakeBig", MmlNode_js_1.TEXCLASS.OPEN, 1.45],
      Biggl: ["MakeBig", MmlNode_js_1.TEXCLASS.OPEN, 1.75],
      bigr: ["MakeBig", MmlNode_js_1.TEXCLASS.CLOSE, 0.85],
      Bigr: ["MakeBig", MmlNode_js_1.TEXCLASS.CLOSE, 1.15],
      biggr: ["MakeBig", MmlNode_js_1.TEXCLASS.CLOSE, 1.45],
      Biggr: ["MakeBig", MmlNode_js_1.TEXCLASS.CLOSE, 1.75],
      bigm: ["MakeBig", MmlNode_js_1.TEXCLASS.REL, 0.85],
      Bigm: ["MakeBig", MmlNode_js_1.TEXCLASS.REL, 1.15],
      biggm: ["MakeBig", MmlNode_js_1.TEXCLASS.REL, 1.45],
      Biggm: ["MakeBig", MmlNode_js_1.TEXCLASS.REL, 1.75],
      mathord: ["TeXAtom", MmlNode_js_1.TEXCLASS.ORD],
      mathop: ["TeXAtom", MmlNode_js_1.TEXCLASS.OP],
      mathopen: ["TeXAtom", MmlNode_js_1.TEXCLASS.OPEN],
      mathclose: ["TeXAtom", MmlNode_js_1.TEXCLASS.CLOSE],
      mathbin: ["TeXAtom", MmlNode_js_1.TEXCLASS.BIN],
      mathrel: ["TeXAtom", MmlNode_js_1.TEXCLASS.REL],
      mathpunct: ["TeXAtom", MmlNode_js_1.TEXCLASS.PUNCT],
      mathinner: ["TeXAtom", MmlNode_js_1.TEXCLASS.INNER],
      vcenter: ["TeXAtom", MmlNode_js_1.TEXCLASS.VCENTER],
      buildrel: "BuildRel",
      hbox: ["HBox", 0],
      text: "HBox",
      mbox: ["HBox", 0],
      fbox: "FBox",
      boxed: ["Macro", "\\fbox{$\\displaystyle{#1}$}", 1],
      framebox: "FrameBox",
      strut: "Strut",
      mathstrut: ["Macro", "\\vphantom{(}"],
      phantom: "Phantom",
      vphantom: ["Phantom", 1, 0],
      hphantom: ["Phantom", 0, 1],
      smash: "Smash",
      acute: ["Accent", "00B4"],
      grave: ["Accent", "0060"],
      ddot: ["Accent", "00A8"],
      tilde: ["Accent", "007E"],
      bar: ["Accent", "00AF"],
      breve: ["Accent", "02D8"],
      check: ["Accent", "02C7"],
      hat: ["Accent", "005E"],
      vec: ["Accent", "2192"],
      dot: ["Accent", "02D9"],
      widetilde: ["Accent", "007E", 1],
      widehat: ["Accent", "005E", 1],
      matrix: "Matrix",
      array: "Matrix",
      pmatrix: ["Matrix", "(", ")"],
      cases: [
        "Matrix",
        "{",
        "",
        "left left",
        null,
        ".1em",
        null,
        true
      ],
      eqalign: [
        "Matrix",
        null,
        null,
        "right left",
        (0, lengths_js_1.em)(lengths_js_1.MATHSPACE.thickmathspace),
        ".5em",
        "D"
      ],
      displaylines: ["Matrix", null, null, "center", null, ".5em", "D"],
      cr: "Cr",
      "\\": "CrLaTeX",
      newline: ["CrLaTeX", true],
      hline: ["HLine", "solid"],
      hdashline: ["HLine", "dashed"],
      eqalignno: [
        "Matrix",
        null,
        null,
        "right left",
        (0, lengths_js_1.em)(lengths_js_1.MATHSPACE.thickmathspace),
        ".5em",
        "D",
        null,
        "right"
      ],
      leqalignno: [
        "Matrix",
        null,
        null,
        "right left",
        (0, lengths_js_1.em)(lengths_js_1.MATHSPACE.thickmathspace),
        ".5em",
        "D",
        null,
        "left"
      ],
      hfill: "HFill",
      hfil: "HFill",
      hfilll: "HFill",
      bmod: ["Macro", '\\mmlToken{mo}[lspace="thickmathspace" rspace="thickmathspace"]{mod}'],
      pmod: ["Macro", "\\pod{\\mmlToken{mi}{mod}\\kern 6mu #1}", 1],
      mod: [
        "Macro",
        "\\mathchoice{\\kern18mu}{\\kern12mu}{\\kern12mu}{\\kern12mu}\\mmlToken{mi}{mod}\\,\\,#1",
        1
      ],
      pod: ["Macro", "\\mathchoice{\\kern18mu}{\\kern8mu}{\\kern8mu}{\\kern8mu}(#1)", 1],
      iff: ["Macro", "\\;\\Longleftrightarrow\\;"],
      skew: ["Macro", "{{#2{#3\\mkern#1mu}\\mkern-#1mu}{}}", 3],
      pmb: ["Macro", "\\rlap{#1}\\kern1px{#1}", 1],
      TeX: ["Macro", "T\\kern-.14em\\lower.5ex{E}\\kern-.115em X"],
      LaTeX: ["Macro", "L\\kern-.325em\\raise.21em{\\scriptstyle{A}}\\kern-.17em\\TeX"],
      " ": ["Macro", "\\text{ }"],
      not: "Not",
      dots: "Dots",
      space: "Tilde",
      " ": "Tilde",
      begin: "BeginEnd",
      end: "BeginEnd",
      label: "HandleLabel",
      ref: "HandleRef",
      nonumber: "HandleNoTag",
      mathchoice: "MathChoice",
      mmlToken: "MmlToken"
    }, BaseMethods_js_1.default);
    new sm.EnvironmentMap("environment", ParseMethods_js_1.default.environment, {
      array: ["AlignedArray"],
      equation: ["Equation", null, true],
      eqnarray: [
        "EqnArray",
        null,
        true,
        true,
        "rcl",
        ParseUtil_js_1.default.cols(0, lengths_js_1.MATHSPACE.thickmathspace),
        ".5em"
      ]
    }, BaseMethods_js_1.default);
    new sm.CharacterMap("not_remap", null, {
      "←": "↚",
      "→": "↛",
      "↔": "↮",
      "⇐": "⇍",
      "⇒": "⇏",
      "⇔": "⇎",
      "∈": "∉",
      "∋": "∌",
      "∣": "∤",
      "∥": "∦",
      "∼": "≁",
      "~": "≁",
      "≃": "≄",
      "≅": "≇",
      "≈": "≉",
      "≍": "≭",
      "=": "≠",
      "≡": "≢",
      "<": "≮",
      ">": "≯",
      "≤": "≰",
      "≥": "≱",
      "≲": "≴",
      "≳": "≵",
      "≶": "≸",
      "≷": "≹",
      "≺": "⊀",
      "≻": "⊁",
      "⊂": "⊄",
      "⊃": "⊅",
      "⊆": "⊈",
      "⊇": "⊉",
      "⊢": "⊬",
      "⊨": "⊭",
      "⊩": "⊮",
      "⊫": "⊯",
      "≼": "⋠",
      "≽": "⋡",
      "⊑": "⋢",
      "⊒": "⋣",
      "⊲": "⋪",
      "⊳": "⋫",
      "⊴": "⋬",
      "⊵": "⋭",
      "∃": "∄"
    });
  }
});

// node_modules/mathjax-full/js/input/tex/base/BaseConfiguration.js
var require_BaseConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/base/BaseConfiguration.js"(exports) {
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
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    var _a;
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.BaseConfiguration = exports.BaseTags = exports.Other = void 0;
    var Configuration_js_1 = require_Configuration();
    var MapHandler_js_1 = require_MapHandler();
    var TexError_js_1 = __importDefault(require_TexError());
    var NodeUtil_js_1 = __importDefault(require_NodeUtil());
    var SymbolMap_js_1 = require_SymbolMap();
    var bitem = __importStar(require_BaseItems());
    var Tags_js_1 = require_Tags();
    require_BaseMappings();
    var OperatorDictionary_js_1 = require_OperatorDictionary();
    new SymbolMap_js_1.CharacterMap("remap", null, {
      "-": "−",
      "*": "∗",
      "`": "‘"
    });
    function Other(parser, char) {
      var font = parser.stack.env["font"];
      var def = font ? { mathvariant: parser.stack.env["font"] } : {};
      var remap = MapHandler_js_1.MapHandler.getMap("remap").lookup(char);
      var range = (0, OperatorDictionary_js_1.getRange)(char);
      var type = range ? range[3] : "mo";
      var mo = parser.create("token", type, def, remap ? remap.char : char);
      range[4] && mo.attributes.set("mathvariant", range[4]);
      if (type === "mo") {
        NodeUtil_js_1.default.setProperty(mo, "fixStretchy", true);
        parser.configuration.addNode("fixStretchy", mo);
      }
      parser.Push(mo);
    }
    exports.Other = Other;
    function csUndefined(_parser, name) {
      throw new TexError_js_1.default("UndefinedControlSequence", "Undefined control sequence %1", "\\" + name);
    }
    function envUndefined(_parser, env) {
      throw new TexError_js_1.default("UnknownEnv", "Unknown environment '%1'", env);
    }
    function filterNonscript(_a2) {
      var e_1, _b;
      var data = _a2.data;
      try {
        for (var _c = __values(data.getList("nonscript")), _d = _c.next(); !_d.done; _d = _c.next()) {
          var mml = _d.value;
          if (mml.attributes.get("scriptlevel") > 0) {
            var parent_1 = mml.parent;
            parent_1.childNodes.splice(parent_1.childIndex(mml), 1);
            data.removeFromList(mml.kind, [mml]);
            if (mml.isKind("mrow")) {
              var mstyle = mml.childNodes[0];
              data.removeFromList("mstyle", [mstyle]);
              data.removeFromList("mspace", mstyle.childNodes[0].childNodes);
            }
          } else if (mml.isKind("mrow")) {
            mml.parent.replaceChild(mml.childNodes[0], mml);
            data.removeFromList("mrow", [mml]);
          }
        }
      } catch (e_1_1) {
        e_1 = { error: e_1_1 };
      } finally {
        try {
          if (_d && !_d.done && (_b = _c.return)) _b.call(_c);
        } finally {
          if (e_1) throw e_1.error;
        }
      }
    }
    var BaseTags = (function(_super) {
      __extends(BaseTags2, _super);
      function BaseTags2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      return BaseTags2;
    })(Tags_js_1.AbstractTags);
    exports.BaseTags = BaseTags;
    exports.BaseConfiguration = Configuration_js_1.Configuration.create("base", {
      handler: {
        character: ["command", "special", "letter", "digit"],
        delimiter: ["delimiter"],
        macro: ["delimiter", "macros", "mathchar0mi", "mathchar0mo", "mathchar7"],
        environment: ["environment"]
      },
      fallback: {
        character: Other,
        macro: csUndefined,
        environment: envUndefined
      },
      items: (_a = {}, _a[bitem.StartItem.prototype.kind] = bitem.StartItem, _a[bitem.StopItem.prototype.kind] = bitem.StopItem, _a[bitem.OpenItem.prototype.kind] = bitem.OpenItem, _a[bitem.CloseItem.prototype.kind] = bitem.CloseItem, _a[bitem.PrimeItem.prototype.kind] = bitem.PrimeItem, _a[bitem.SubsupItem.prototype.kind] = bitem.SubsupItem, _a[bitem.OverItem.prototype.kind] = bitem.OverItem, _a[bitem.LeftItem.prototype.kind] = bitem.LeftItem, _a[bitem.Middle.prototype.kind] = bitem.Middle, _a[bitem.RightItem.prototype.kind] = bitem.RightItem, _a[bitem.BeginItem.prototype.kind] = bitem.BeginItem, _a[bitem.EndItem.prototype.kind] = bitem.EndItem, _a[bitem.StyleItem.prototype.kind] = bitem.StyleItem, _a[bitem.PositionItem.prototype.kind] = bitem.PositionItem, _a[bitem.CellItem.prototype.kind] = bitem.CellItem, _a[bitem.MmlItem.prototype.kind] = bitem.MmlItem, _a[bitem.FnItem.prototype.kind] = bitem.FnItem, _a[bitem.NotItem.prototype.kind] = bitem.NotItem, _a[bitem.NonscriptItem.prototype.kind] = bitem.NonscriptItem, _a[bitem.DotsItem.prototype.kind] = bitem.DotsItem, _a[bitem.ArrayItem.prototype.kind] = bitem.ArrayItem, _a[bitem.EqnArrayItem.prototype.kind] = bitem.EqnArrayItem, _a[bitem.EquationItem.prototype.kind] = bitem.EquationItem, _a),
      options: {
        maxMacros: 1e3,
        baseURL: typeof document === "undefined" || document.getElementsByTagName("base").length === 0 ? "" : String(document.location).replace(/#.*$/, "")
      },
      tags: {
        base: BaseTags
      },
      postprocessors: [[filterNonscript, -4]]
    });
  }
});

// node_modules/mathjax-full/js/core/FindMath.js
var require_FindMath = __commonJS({
  "node_modules/mathjax-full/js/core/FindMath.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.AbstractFindMath = void 0;
    var Options_js_1 = require_Options();
    var AbstractFindMath = (function() {
      function AbstractFindMath2(options) {
        var CLASS = this.constructor;
        this.options = (0, Options_js_1.userOptions)((0, Options_js_1.defaultOptions)({}, CLASS.OPTIONS), options);
      }
      AbstractFindMath2.OPTIONS = {};
      return AbstractFindMath2;
    })();
    exports.AbstractFindMath = AbstractFindMath;
  }
});

// node_modules/mathjax-full/js/input/tex/FindTeX.js
var require_FindTeX = __commonJS({
  "node_modules/mathjax-full/js/input/tex/FindTeX.js"(exports) {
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
    exports.FindTeX = void 0;
    var FindMath_js_1 = require_FindMath();
    var string_js_1 = require_string();
    var MathItem_js_1 = require_MathItem();
    var FindTeX = (function(_super) {
      __extends(FindTeX2, _super);
      function FindTeX2(options) {
        var _this = _super.call(this, options) || this;
        _this.getPatterns();
        return _this;
      }
      FindTeX2.prototype.getPatterns = function() {
        var _this = this;
        var options = this.options;
        var starts = [], parts = [], subparts = [];
        this.end = {};
        this.env = this.sub = 0;
        var i = 1;
        options["inlineMath"].forEach(function(delims) {
          return _this.addPattern(starts, delims, false);
        });
        options["displayMath"].forEach(function(delims) {
          return _this.addPattern(starts, delims, true);
        });
        if (starts.length) {
          parts.push(starts.sort(string_js_1.sortLength).join("|"));
        }
        if (options["processEnvironments"]) {
          parts.push("\\\\begin\\s*\\{([^}]*)\\}");
          this.env = i;
          i++;
        }
        if (options["processEscapes"]) {
          subparts.push("\\\\([\\\\$])");
        }
        if (options["processRefs"]) {
          subparts.push("(\\\\(?:eq)?ref\\s*\\{[^}]*\\})");
        }
        if (subparts.length) {
          parts.push("(" + subparts.join("|") + ")");
          this.sub = i;
        }
        this.start = new RegExp(parts.join("|"), "g");
        this.hasPatterns = parts.length > 0;
      };
      FindTeX2.prototype.addPattern = function(starts, delims, display) {
        var _a = __read(delims, 2), open = _a[0], close = _a[1];
        starts.push((0, string_js_1.quotePattern)(open));
        this.end[open] = [close, display, this.endPattern(close)];
      };
      FindTeX2.prototype.endPattern = function(end, endp) {
        return new RegExp((endp || (0, string_js_1.quotePattern)(end)) + "|\\\\(?:[a-zA-Z]|.)|[{}]", "g");
      };
      FindTeX2.prototype.findEnd = function(text, n, start, end) {
        var _a = __read(end, 3), close = _a[0], display = _a[1], pattern = _a[2];
        var i = pattern.lastIndex = start.index + start[0].length;
        var match, braces = 0;
        while (match = pattern.exec(text)) {
          if ((match[1] || match[0]) === close && braces === 0) {
            return (0, MathItem_js_1.protoItem)(start[0], text.substr(i, match.index - i), match[0], n, start.index, match.index + match[0].length, display);
          } else if (match[0] === "{") {
            braces++;
          } else if (match[0] === "}" && braces) {
            braces--;
          }
        }
        return null;
      };
      FindTeX2.prototype.findMathInString = function(math, n, text) {
        var start, match;
        this.start.lastIndex = 0;
        while (start = this.start.exec(text)) {
          if (start[this.env] !== void 0 && this.env) {
            var end = "\\\\end\\s*(\\{" + (0, string_js_1.quotePattern)(start[this.env]) + "\\})";
            match = this.findEnd(text, n, start, ["{" + start[this.env] + "}", true, this.endPattern(null, end)]);
            if (match) {
              match.math = match.open + match.math + match.close;
              match.open = match.close = "";
            }
          } else if (start[this.sub] !== void 0 && this.sub) {
            var math_1 = start[this.sub];
            var end = start.index + start[this.sub].length;
            if (math_1.length === 2) {
              match = (0, MathItem_js_1.protoItem)("", math_1.substr(1), "", n, start.index, end);
            } else {
              match = (0, MathItem_js_1.protoItem)("", math_1, "", n, start.index, end, false);
            }
          } else {
            match = this.findEnd(text, n, start, this.end[start[0]]);
          }
          if (match) {
            math.push(match);
            this.start.lastIndex = match.end.n;
          }
        }
      };
      FindTeX2.prototype.findMath = function(strings) {
        var math = [];
        if (this.hasPatterns) {
          for (var i = 0, m = strings.length; i < m; i++) {
            this.findMathInString(math, i, strings[i]);
          }
        }
        return math;
      };
      FindTeX2.OPTIONS = {
        inlineMath: [
          ["\\(", "\\)"]
        ],
        displayMath: [
          ["$$", "$$"],
          ["\\[", "\\]"]
        ],
        processEscapes: true,
        processEnvironments: true,
        processRefs: true
      };
      return FindTeX2;
    })(FindMath_js_1.AbstractFindMath);
    exports.FindTeX = FindTeX;
  }
});

// node_modules/mathjax-full/js/input/tex/FilterUtil.js
var require_FilterUtil = __commonJS({
  "node_modules/mathjax-full/js/input/tex/FilterUtil.js"(exports) {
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
    Object.defineProperty(exports, "__esModule", { value: true });
    var MmlNode_js_1 = require_MmlNode();
    var NodeUtil_js_1 = __importDefault(require_NodeUtil());
    var FilterUtil;
    (function(FilterUtil2) {
      FilterUtil2.cleanStretchy = function(arg) {
        var e_1, _a;
        var options = arg.data;
        try {
          for (var _b = __values(options.getList("fixStretchy")), _c = _b.next(); !_c.done; _c = _b.next()) {
            var mo = _c.value;
            if (NodeUtil_js_1.default.getProperty(mo, "fixStretchy")) {
              var symbol = NodeUtil_js_1.default.getForm(mo);
              if (symbol && symbol[3] && symbol[3]["stretchy"]) {
                NodeUtil_js_1.default.setAttribute(mo, "stretchy", false);
              }
              var parent_1 = mo.parent;
              if (!NodeUtil_js_1.default.getTexClass(mo) && (!symbol || !symbol[2])) {
                var texAtom = options.nodeFactory.create("node", "TeXAtom", [mo]);
                parent_1.replaceChild(texAtom, mo);
                texAtom.inheritAttributesFrom(mo);
              }
              NodeUtil_js_1.default.removeProperties(mo, "fixStretchy");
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
      FilterUtil2.cleanAttributes = function(arg) {
        var node = arg.data.root;
        node.walkTree(function(mml, _d) {
          var e_2, _a;
          var attribs = mml.attributes;
          if (!attribs) {
            return;
          }
          var keep = new Set((attribs.get("mjx-keep-attrs") || "").split(/ /));
          delete attribs.getAllAttributes()["mjx-keep-attrs"];
          try {
            for (var _b = __values(attribs.getExplicitNames()), _c = _b.next(); !_c.done; _c = _b.next()) {
              var key = _c.value;
              if (!keep.has(key) && attribs.attributes[key] === mml.attributes.getInherited(key)) {
                delete attribs.attributes[key];
              }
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
        }, {});
      };
      FilterUtil2.combineRelations = function(arg) {
        var e_3, _a, e_4, _b;
        var remove = [];
        try {
          for (var _c = __values(arg.data.getList("mo")), _e = _c.next(); !_e.done; _e = _c.next()) {
            var mo = _e.value;
            if (mo.getProperty("relationsCombined") || !mo.parent || mo.parent && !NodeUtil_js_1.default.isType(mo.parent, "mrow") || NodeUtil_js_1.default.getTexClass(mo) !== MmlNode_js_1.TEXCLASS.REL) {
              continue;
            }
            var mml = mo.parent;
            var m2 = void 0;
            var children = mml.childNodes;
            var next = children.indexOf(mo) + 1;
            var variantForm = NodeUtil_js_1.default.getProperty(mo, "variantForm");
            while (next < children.length && (m2 = children[next]) && NodeUtil_js_1.default.isType(m2, "mo") && NodeUtil_js_1.default.getTexClass(m2) === MmlNode_js_1.TEXCLASS.REL) {
              if (variantForm === NodeUtil_js_1.default.getProperty(m2, "variantForm") && _compareExplicit(mo, m2)) {
                NodeUtil_js_1.default.appendChildren(mo, NodeUtil_js_1.default.getChildren(m2));
                _copyExplicit(["stretchy", "rspace"], mo, m2);
                try {
                  for (var _f = (e_4 = void 0, __values(m2.getPropertyNames())), _g = _f.next(); !_g.done; _g = _f.next()) {
                    var name_1 = _g.value;
                    mo.setProperty(name_1, m2.getProperty(name_1));
                  }
                } catch (e_4_1) {
                  e_4 = { error: e_4_1 };
                } finally {
                  try {
                    if (_g && !_g.done && (_b = _f.return)) _b.call(_f);
                  } finally {
                    if (e_4) throw e_4.error;
                  }
                }
                children.splice(next, 1);
                remove.push(m2);
                m2.parent = null;
                m2.setProperty("relationsCombined", true);
              } else {
                if (mo.attributes.getExplicit("rspace") == null) {
                  NodeUtil_js_1.default.setAttribute(mo, "rspace", "0pt");
                }
                if (m2.attributes.getExplicit("lspace") == null) {
                  NodeUtil_js_1.default.setAttribute(m2, "lspace", "0pt");
                }
                break;
              }
            }
            mo.attributes.setInherited("form", mo.getForms()[0]);
          }
        } catch (e_3_1) {
          e_3 = { error: e_3_1 };
        } finally {
          try {
            if (_e && !_e.done && (_a = _c.return)) _a.call(_c);
          } finally {
            if (e_3) throw e_3.error;
          }
        }
        arg.data.removeFromList("mo", remove);
      };
      var _copyExplicit = function(attrs, node1, node2) {
        var attr1 = node1.attributes;
        var attr2 = node2.attributes;
        attrs.forEach(function(x) {
          var attr = attr2.getExplicit(x);
          if (attr != null) {
            attr1.set(x, attr);
          }
        });
      };
      var _compareExplicit = function(node1, node2) {
        var e_5, _a;
        var filter = function(attr, space) {
          var exp = attr.getExplicitNames();
          return exp.filter(function(x) {
            return x !== space && (x !== "stretchy" || attr.getExplicit("stretchy"));
          });
        };
        var attr1 = node1.attributes;
        var attr2 = node2.attributes;
        var exp1 = filter(attr1, "lspace");
        var exp2 = filter(attr2, "rspace");
        if (exp1.length !== exp2.length) {
          return false;
        }
        try {
          for (var exp1_1 = __values(exp1), exp1_1_1 = exp1_1.next(); !exp1_1_1.done; exp1_1_1 = exp1_1.next()) {
            var name_2 = exp1_1_1.value;
            if (attr1.getExplicit(name_2) !== attr2.getExplicit(name_2)) {
              return false;
            }
          }
        } catch (e_5_1) {
          e_5 = { error: e_5_1 };
        } finally {
          try {
            if (exp1_1_1 && !exp1_1_1.done && (_a = exp1_1.return)) _a.call(exp1_1);
          } finally {
            if (e_5) throw e_5.error;
          }
        }
        return true;
      };
      var _cleanSubSup = function(options, low, up) {
        var e_6, _a;
        var remove = [];
        try {
          for (var _b = __values(options.getList("m" + low + up)), _c = _b.next(); !_c.done; _c = _b.next()) {
            var mml = _c.value;
            var children = mml.childNodes;
            if (children[mml[low]] && children[mml[up]]) {
              continue;
            }
            var parent_2 = mml.parent;
            var newNode = children[mml[low]] ? options.nodeFactory.create("node", "m" + low, [children[mml.base], children[mml[low]]]) : options.nodeFactory.create("node", "m" + up, [children[mml.base], children[mml[up]]]);
            NodeUtil_js_1.default.copyAttributes(mml, newNode);
            if (parent_2) {
              parent_2.replaceChild(newNode, mml);
            } else {
              options.root = newNode;
            }
            remove.push(mml);
          }
        } catch (e_6_1) {
          e_6 = { error: e_6_1 };
        } finally {
          try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
          } finally {
            if (e_6) throw e_6.error;
          }
        }
        options.removeFromList("m" + low + up, remove);
      };
      FilterUtil2.cleanSubSup = function(arg) {
        var options = arg.data;
        if (options.error) {
          return;
        }
        _cleanSubSup(options, "sub", "sup");
        _cleanSubSup(options, "under", "over");
      };
      var _moveLimits = function(options, underover, subsup) {
        var e_7, _a;
        var remove = [];
        try {
          for (var _b = __values(options.getList(underover)), _c = _b.next(); !_c.done; _c = _b.next()) {
            var mml = _c.value;
            if (mml.attributes.get("displaystyle")) {
              continue;
            }
            var base = mml.childNodes[mml.base];
            var mo = base.coreMO();
            if (base.getProperty("movablelimits") && !mo.attributes.getExplicit("movablelimits")) {
              var node = options.nodeFactory.create("node", subsup, mml.childNodes);
              NodeUtil_js_1.default.copyAttributes(mml, node);
              if (mml.parent) {
                mml.parent.replaceChild(node, mml);
              } else {
                options.root = node;
              }
              remove.push(mml);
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
        options.removeFromList(underover, remove);
      };
      FilterUtil2.moveLimits = function(arg) {
        var options = arg.data;
        _moveLimits(options, "munderover", "msubsup");
        _moveLimits(options, "munder", "msub");
        _moveLimits(options, "mover", "msup");
      };
      FilterUtil2.setInherited = function(arg) {
        arg.data.root.setInheritedAttributes({}, arg.math["display"], 0, false);
      };
    })(FilterUtil || (FilterUtil = {}));
    exports.default = FilterUtil;
  }
});

// node_modules/mathjax-full/js/input/tex/StackItemFactory.js
var require_StackItemFactory = __commonJS({
  "node_modules/mathjax-full/js/input/tex/StackItemFactory.js"(exports) {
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
    var StackItem_js_1 = require_StackItem();
    var Factory_js_1 = require_Factory();
    var DummyItem = (function(_super) {
      __extends(DummyItem2, _super);
      function DummyItem2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      return DummyItem2;
    })(StackItem_js_1.BaseItem);
    var StackItemFactory = (function(_super) {
      __extends(StackItemFactory2, _super);
      function StackItemFactory2() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.defaultKind = "dummy";
        _this.configuration = null;
        return _this;
      }
      StackItemFactory2.DefaultStackItems = (_a = {}, _a[DummyItem.prototype.kind] = DummyItem, _a);
      return StackItemFactory2;
    })(Factory_js_1.AbstractFactory);
    exports.default = StackItemFactory;
  }
});

// node_modules/mathjax-full/js/input/tex/ParseOptions.js
var require_ParseOptions = __commonJS({
  "node_modules/mathjax-full/js/input/tex/ParseOptions.js"(exports) {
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
    var __spreadArray = exports && exports.__spreadArray || function(to, from, pack) {
      if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
          if (!ar) ar = Array.prototype.slice.call(from, 0, i);
          ar[i] = from[i];
        }
      }
      return to.concat(ar || Array.prototype.slice.call(from));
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
    var StackItemFactory_js_1 = __importDefault(require_StackItemFactory());
    var NodeFactory_js_1 = require_NodeFactory();
    var NodeUtil_js_1 = __importDefault(require_NodeUtil());
    var Options_js_1 = require_Options();
    var ParseOptions = (function() {
      function ParseOptions2(configuration, options) {
        if (options === void 0) {
          options = [];
        }
        this.options = {};
        this.packageData = /* @__PURE__ */ new Map();
        this.parsers = [];
        this.root = null;
        this.nodeLists = {};
        this.error = false;
        this.handlers = configuration.handlers;
        this.nodeFactory = new NodeFactory_js_1.NodeFactory();
        this.nodeFactory.configuration = this;
        this.nodeFactory.setCreators(configuration.nodes);
        this.itemFactory = new StackItemFactory_js_1.default(configuration.items);
        this.itemFactory.configuration = this;
        Options_js_1.defaultOptions.apply(void 0, __spreadArray([this.options], __read(options), false));
        (0, Options_js_1.defaultOptions)(this.options, configuration.options);
      }
      ParseOptions2.prototype.pushParser = function(parser) {
        this.parsers.unshift(parser);
      };
      ParseOptions2.prototype.popParser = function() {
        this.parsers.shift();
      };
      Object.defineProperty(ParseOptions2.prototype, "parser", {
        get: function() {
          return this.parsers[0];
        },
        enumerable: false,
        configurable: true
      });
      ParseOptions2.prototype.clear = function() {
        this.parsers = [];
        this.root = null;
        this.nodeLists = {};
        this.error = false;
        this.tags.resetTag();
      };
      ParseOptions2.prototype.addNode = function(property, node) {
        var list = this.nodeLists[property];
        if (!list) {
          list = this.nodeLists[property] = [];
        }
        list.push(node);
        if (node.kind !== property) {
          var inlists = NodeUtil_js_1.default.getProperty(node, "in-lists") || "";
          var lists = (inlists ? inlists.split(/,/) : []).concat(property).join(",");
          NodeUtil_js_1.default.setProperty(node, "in-lists", lists);
        }
      };
      ParseOptions2.prototype.getList = function(property) {
        var e_1, _a;
        var list = this.nodeLists[property] || [];
        var result = [];
        try {
          for (var list_1 = __values(list), list_1_1 = list_1.next(); !list_1_1.done; list_1_1 = list_1.next()) {
            var node = list_1_1.value;
            if (this.inTree(node)) {
              result.push(node);
            }
          }
        } catch (e_1_1) {
          e_1 = { error: e_1_1 };
        } finally {
          try {
            if (list_1_1 && !list_1_1.done && (_a = list_1.return)) _a.call(list_1);
          } finally {
            if (e_1) throw e_1.error;
          }
        }
        this.nodeLists[property] = result;
        return result;
      };
      ParseOptions2.prototype.removeFromList = function(property, nodes) {
        var e_2, _a;
        var list = this.nodeLists[property] || [];
        try {
          for (var nodes_1 = __values(nodes), nodes_1_1 = nodes_1.next(); !nodes_1_1.done; nodes_1_1 = nodes_1.next()) {
            var node = nodes_1_1.value;
            var i = list.indexOf(node);
            if (i >= 0) {
              list.splice(i, 1);
            }
          }
        } catch (e_2_1) {
          e_2 = { error: e_2_1 };
        } finally {
          try {
            if (nodes_1_1 && !nodes_1_1.done && (_a = nodes_1.return)) _a.call(nodes_1);
          } finally {
            if (e_2) throw e_2.error;
          }
        }
      };
      ParseOptions2.prototype.inTree = function(node) {
        while (node && node !== this.root) {
          node = node.parent;
        }
        return !!node;
      };
      return ParseOptions2;
    })();
    exports.default = ParseOptions;
  }
});

// node_modules/mathjax-full/js/input/tex.js
var require_tex = __commonJS({
  "node_modules/mathjax-full/js/input/tex.js"(exports) {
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
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.TeX = void 0;
    var InputJax_js_1 = require_InputJax();
    var Options_js_1 = require_Options();
    var FindTeX_js_1 = require_FindTeX();
    var FilterUtil_js_1 = __importDefault(require_FilterUtil());
    var NodeUtil_js_1 = __importDefault(require_NodeUtil());
    var TexParser_js_1 = __importDefault(require_TexParser());
    var TexError_js_1 = __importDefault(require_TexError());
    var ParseOptions_js_1 = __importDefault(require_ParseOptions());
    var Tags_js_1 = require_Tags();
    var Configuration_js_1 = require_Configuration();
    require_BaseConfiguration();
    var TeX = (function(_super) {
      __extends(TeX2, _super);
      function TeX2(options) {
        if (options === void 0) {
          options = {};
        }
        var _this = this;
        var _a = __read((0, Options_js_1.separateOptions)(options, TeX2.OPTIONS, FindTeX_js_1.FindTeX.OPTIONS), 3), rest = _a[0], tex = _a[1], find = _a[2];
        _this = _super.call(this, tex) || this;
        _this.findTeX = _this.options["FindTeX"] || new FindTeX_js_1.FindTeX(find);
        var packages = _this.options.packages;
        var configuration = _this.configuration = TeX2.configure(packages);
        var parseOptions = _this._parseOptions = new ParseOptions_js_1.default(configuration, [_this.options, Tags_js_1.TagsFactory.OPTIONS]);
        (0, Options_js_1.userOptions)(parseOptions.options, rest);
        configuration.config(_this);
        TeX2.tags(parseOptions, configuration);
        _this.postFilters.add(FilterUtil_js_1.default.cleanSubSup, -6);
        _this.postFilters.add(FilterUtil_js_1.default.setInherited, -5);
        _this.postFilters.add(FilterUtil_js_1.default.moveLimits, -4);
        _this.postFilters.add(FilterUtil_js_1.default.cleanStretchy, -3);
        _this.postFilters.add(FilterUtil_js_1.default.cleanAttributes, -2);
        _this.postFilters.add(FilterUtil_js_1.default.combineRelations, -1);
        return _this;
      }
      TeX2.configure = function(packages) {
        var configuration = new Configuration_js_1.ParserConfiguration(packages, ["tex"]);
        configuration.init();
        return configuration;
      };
      TeX2.tags = function(options, configuration) {
        Tags_js_1.TagsFactory.addTags(configuration.tags);
        Tags_js_1.TagsFactory.setDefault(options.options.tags);
        options.tags = Tags_js_1.TagsFactory.getDefault();
        options.tags.configuration = options;
      };
      TeX2.prototype.setMmlFactory = function(mmlFactory) {
        _super.prototype.setMmlFactory.call(this, mmlFactory);
        this._parseOptions.nodeFactory.setMmlFactory(mmlFactory);
      };
      Object.defineProperty(TeX2.prototype, "parseOptions", {
        get: function() {
          return this._parseOptions;
        },
        enumerable: false,
        configurable: true
      });
      TeX2.prototype.reset = function(tag) {
        if (tag === void 0) {
          tag = 0;
        }
        this.parseOptions.tags.reset(tag);
      };
      TeX2.prototype.compile = function(math, document2) {
        this.parseOptions.clear();
        this.executeFilters(this.preFilters, math, document2, this.parseOptions);
        var display = math.display;
        this.latex = math.math;
        var node;
        this.parseOptions.tags.startEquation(math);
        var globalEnv;
        try {
          var parser = new TexParser_js_1.default(this.latex, { display, isInner: false }, this.parseOptions);
          node = parser.mml();
          globalEnv = parser.stack.global;
        } catch (err) {
          if (!(err instanceof TexError_js_1.default)) {
            throw err;
          }
          this.parseOptions.error = true;
          node = this.options.formatError(this, err);
        }
        node = this.parseOptions.nodeFactory.create("node", "math", [node]);
        if (globalEnv === null || globalEnv === void 0 ? void 0 : globalEnv.indentalign) {
          NodeUtil_js_1.default.setAttribute(node, "indentalign", globalEnv.indentalign);
        }
        if (display) {
          NodeUtil_js_1.default.setAttribute(node, "display", "block");
        }
        this.parseOptions.tags.finishEquation(math);
        this.parseOptions.root = node;
        this.executeFilters(this.postFilters, math, document2, this.parseOptions);
        this.mathNode = this.parseOptions.root;
        return this.mathNode;
      };
      TeX2.prototype.findMath = function(strings) {
        return this.findTeX.findMath(strings);
      };
      TeX2.prototype.formatError = function(err) {
        var message = err.message.replace(/\n.*/, "");
        return this.parseOptions.nodeFactory.create("error", message, err.id, this.latex);
      };
      TeX2.NAME = "TeX";
      TeX2.OPTIONS = __assign(__assign({}, InputJax_js_1.AbstractInputJax.OPTIONS), { FindTeX: null, packages: ["base"], digits: /^(?:[0-9]+(?:\{,\}[0-9]{3})*(?:\.[0-9]*)?|\.[0-9]+)/, maxBuffer: 5 * 1024, formatError: function(jax, err) {
        return jax.formatError(err);
      } });
      return TeX2;
    })(InputJax_js_1.AbstractInputJax);
    exports.TeX = TeX;
  }
});

export {
  require_ParseOptions,
  require_BaseConfiguration,
  require_tex
};
