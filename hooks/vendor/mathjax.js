import {
  require_MathDocument,
  require_MathList
} from "./mathjax-chunk-ISKNTLIK.js";
import {
  require_Styles,
  require_svg
} from "./mathjax-chunk-ULWOMUHY.js";
import "./mathjax-chunk-6PXFWRJE.js";
import "./mathjax-chunk-N3GFIOA6.js";
import "./mathjax-chunk-PQW773Y6.js";
import "./mathjax-chunk-5CI4R4M4.js";
import {
  require_AmsConfiguration,
  require_MathtoolsConfiguration,
  require_NewcommandMethods,
  require_NewcommandUtil
} from "./mathjax-chunk-V3CEJNXM.js";
import {
  require_BaseConfiguration,
  require_ParseOptions,
  require_tex
} from "./mathjax-chunk-KWPVVG7P.js";
import "./mathjax-chunk-52KJY6TE.js";
import {
  require_MathItem
} from "./mathjax-chunk-ST6R4RC5.js";
import {
  require_MhchemConfiguration,
  require_PhysicsConfiguration
} from "./mathjax-chunk-LG2TUUPK.js";
import {
  require_AmsMethods
} from "./mathjax-chunk-YM7CBITW.js";
import {
  require_NodeFactory
} from "./mathjax-chunk-R24SHPCS.js";
import {
  require_BaseItems,
  require_BaseMethods,
  require_Configuration,
  require_Entities,
  require_NodeUtil,
  require_ParseMethods,
  require_ParseUtil,
  require_Retries,
  require_Stack,
  require_StackItem,
  require_Symbol,
  require_SymbolMap,
  require_Tags,
  require_TexConstants,
  require_TexError,
  require_TexParser,
  require_mathjax
} from "./mathjax-chunk-CWHOID44.js";
import "./mathjax-chunk-HOE6XVR3.js";
import {
  require_lengths
} from "./mathjax-chunk-TV7P33RK.js";
import {
  require_MmlNode
} from "./mathjax-chunk-C2GA2TUF.js";
import "./mathjax-chunk-YIU4KQSM.js";
import "./mathjax-chunk-DD5KB55M.js";
import "./mathjax-chunk-N5D5SALR.js";
import "./mathjax-chunk-IZFDLNQF.js";
import {
  require_Options
} from "./mathjax-chunk-EG5WJGW4.js";
import "./mathjax-chunk-IUZGAJNP.js";
import "./mathjax-chunk-6JRDCPID.js";
import "./mathjax-chunk-SYRN35JR.js";
import "./mathjax-chunk-4WQBILGT.js";
import "./mathjax-chunk-7KPSXYZE.js";
import {
  __commonJS,
  __toESM
} from "./mathjax-chunk-SGZTTA2A.js";

// node_modules/mathjax-full/js/core/DOMAdaptor.js
var require_DOMAdaptor = __commonJS({
  "node_modules/mathjax-full/js/core/DOMAdaptor.js"(exports) {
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
    exports.AbstractDOMAdaptor = void 0;
    var AbstractDOMAdaptor = (function() {
      function AbstractDOMAdaptor2(document) {
        if (document === void 0) {
          document = null;
        }
        this.document = document;
      }
      AbstractDOMAdaptor2.prototype.node = function(kind, def, children, ns) {
        var e_1, _a;
        if (def === void 0) {
          def = {};
        }
        if (children === void 0) {
          children = [];
        }
        var node = this.create(kind, ns);
        this.setAttributes(node, def);
        try {
          for (var children_1 = __values(children), children_1_1 = children_1.next(); !children_1_1.done; children_1_1 = children_1.next()) {
            var child = children_1_1.value;
            this.append(node, child);
          }
        } catch (e_1_1) {
          e_1 = { error: e_1_1 };
        } finally {
          try {
            if (children_1_1 && !children_1_1.done && (_a = children_1.return)) _a.call(children_1);
          } finally {
            if (e_1) throw e_1.error;
          }
        }
        return node;
      };
      AbstractDOMAdaptor2.prototype.setAttributes = function(node, def) {
        var e_2, _a, e_3, _b, e_4, _c;
        if (def.style && typeof def.style !== "string") {
          try {
            for (var _d = __values(Object.keys(def.style)), _e = _d.next(); !_e.done; _e = _d.next()) {
              var key = _e.value;
              this.setStyle(node, key.replace(/-([a-z])/g, function(_m, c) {
                return c.toUpperCase();
              }), def.style[key]);
            }
          } catch (e_2_1) {
            e_2 = { error: e_2_1 };
          } finally {
            try {
              if (_e && !_e.done && (_a = _d.return)) _a.call(_d);
            } finally {
              if (e_2) throw e_2.error;
            }
          }
        }
        if (def.properties) {
          try {
            for (var _f = __values(Object.keys(def.properties)), _g = _f.next(); !_g.done; _g = _f.next()) {
              var key = _g.value;
              node[key] = def.properties[key];
            }
          } catch (e_3_1) {
            e_3 = { error: e_3_1 };
          } finally {
            try {
              if (_g && !_g.done && (_b = _f.return)) _b.call(_f);
            } finally {
              if (e_3) throw e_3.error;
            }
          }
        }
        try {
          for (var _h = __values(Object.keys(def)), _j = _h.next(); !_j.done; _j = _h.next()) {
            var key = _j.value;
            if ((key !== "style" || typeof def.style === "string") && key !== "properties") {
              this.setAttribute(node, key, def[key]);
            }
          }
        } catch (e_4_1) {
          e_4 = { error: e_4_1 };
        } finally {
          try {
            if (_j && !_j.done && (_c = _h.return)) _c.call(_h);
          } finally {
            if (e_4) throw e_4.error;
          }
        }
      };
      AbstractDOMAdaptor2.prototype.replace = function(nnode, onode) {
        this.insert(nnode, onode);
        this.remove(onode);
        return onode;
      };
      AbstractDOMAdaptor2.prototype.childNode = function(node, i) {
        return this.childNodes(node)[i];
      };
      AbstractDOMAdaptor2.prototype.allClasses = function(node) {
        var classes = this.getAttribute(node, "class");
        return !classes ? [] : classes.replace(/  +/g, " ").replace(/^ /, "").replace(/ $/, "").split(/ /);
      };
      return AbstractDOMAdaptor2;
    })();
    exports.AbstractDOMAdaptor = AbstractDOMAdaptor;
  }
});

// node_modules/mathjax-full/js/adaptors/NodeMixin.js
var require_NodeMixin = __commonJS({
  "node_modules/mathjax-full/js/adaptors/NodeMixin.js"(exports) {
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
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.NodeMixin = exports.NodeMixinOptions = void 0;
    var Options_js_1 = require_Options();
    exports.NodeMixinOptions = {
      badCSS: true,
      badSizes: true
    };
    function NodeMixin(Base, options) {
      var _a;
      if (options === void 0) {
        options = {};
      }
      options = (0, Options_js_1.userOptions)((0, Options_js_1.defaultOptions)({}, exports.NodeMixinOptions), options);
      return _a = (function(_super) {
        __extends(NodeAdaptor, _super);
        function NodeAdaptor() {
          var args = [];
          for (var _i = 0; _i < arguments.length; _i++) {
            args[_i] = arguments[_i];
          }
          var _this = _super.call(this, args[0]) || this;
          var CLASS = _this.constructor;
          _this.options = (0, Options_js_1.userOptions)((0, Options_js_1.defaultOptions)({}, CLASS.OPTIONS), args[1]);
          return _this;
        }
        NodeAdaptor.prototype.fontSize = function(node) {
          return options.badCSS ? this.options.fontSize : _super.prototype.fontSize.call(this, node);
        };
        NodeAdaptor.prototype.fontFamily = function(node) {
          return options.badCSS ? this.options.fontFamily : _super.prototype.fontFamily.call(this, node);
        };
        NodeAdaptor.prototype.nodeSize = function(node, em, local) {
          if (em === void 0) {
            em = 1;
          }
          if (local === void 0) {
            local = null;
          }
          if (!options.badSizes) {
            return _super.prototype.nodeSize.call(this, node, em, local);
          }
          var text = this.textContent(node);
          var non = Array.from(text.replace(NodeAdaptor.cjkPattern, "")).length;
          var CJK = Array.from(text).length - non;
          return [
            CJK * this.options.cjkCharWidth + non * this.options.unknownCharWidth,
            this.options.unknownCharHeight
          ];
        };
        NodeAdaptor.prototype.nodeBBox = function(node) {
          return options.badSizes ? { left: 0, right: 0, top: 0, bottom: 0 } : _super.prototype.nodeBBox.call(this, node);
        };
        return NodeAdaptor;
      })(Base), _a.OPTIONS = __assign(__assign({}, options.badCSS ? {
        fontSize: 16,
        fontFamily: "Times"
      } : {}), options.badSizes ? {
        cjkCharWidth: 1,
        unknownCharWidth: 0.6,
        unknownCharHeight: 0.8
      } : {}), _a.cjkPattern = new RegExp([
        "[",
        "ᄀ-ᅟ",
        "〈〉",
        "⺀-〾",
        "぀-㉇",
        "㉐-䶿",
        "一-꓆",
        "ꥠ-ꥼ",
        "가-힣",
        "豈-﫿",
        "︐-︙",
        "︰-﹫",
        "！-｠￠-￦",
        "𛀀-𛀁",
        "🈀-🉑",
        "𠀀-𿿽",
        "]"
      ].join(""), "gu"), _a;
    }
    exports.NodeMixin = NodeMixin;
  }
});

// node_modules/mathjax-full/js/adaptors/lite/Element.js
var require_Element = __commonJS({
  "node_modules/mathjax-full/js/adaptors/lite/Element.js"(exports) {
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
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.LiteElement = void 0;
    var LiteElement = /* @__PURE__ */ (function() {
      function LiteElement2(kind, attributes, children) {
        var e_1, _a;
        if (attributes === void 0) {
          attributes = {};
        }
        if (children === void 0) {
          children = [];
        }
        this.kind = kind;
        this.attributes = __assign({}, attributes);
        this.children = __spreadArray([], __read(children), false);
        try {
          for (var _b = __values(this.children), _c = _b.next(); !_c.done; _c = _b.next()) {
            var child = _c.value;
            child.parent = this;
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
        this.styles = null;
      }
      return LiteElement2;
    })();
    exports.LiteElement = LiteElement;
  }
});

// node_modules/mathjax-full/js/adaptors/lite/Document.js
var require_Document = __commonJS({
  "node_modules/mathjax-full/js/adaptors/lite/Document.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.LiteDocument = void 0;
    var Element_js_1 = require_Element();
    var LiteDocument = (function() {
      function LiteDocument2() {
        this.root = new Element_js_1.LiteElement("html", {}, [
          this.head = new Element_js_1.LiteElement("head"),
          this.body = new Element_js_1.LiteElement("body")
        ]);
        this.type = "";
      }
      Object.defineProperty(LiteDocument2.prototype, "kind", {
        get: function() {
          return "#document";
        },
        enumerable: false,
        configurable: true
      });
      return LiteDocument2;
    })();
    exports.LiteDocument = LiteDocument;
  }
});

// node_modules/mathjax-full/js/adaptors/lite/Text.js
var require_Text = __commonJS({
  "node_modules/mathjax-full/js/adaptors/lite/Text.js"(exports) {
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
    exports.LiteComment = exports.LiteText = void 0;
    var LiteText = (function() {
      function LiteText2(text) {
        if (text === void 0) {
          text = "";
        }
        this.value = text;
      }
      Object.defineProperty(LiteText2.prototype, "kind", {
        get: function() {
          return "#text";
        },
        enumerable: false,
        configurable: true
      });
      return LiteText2;
    })();
    exports.LiteText = LiteText;
    var LiteComment = (function(_super) {
      __extends(LiteComment2, _super);
      function LiteComment2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      Object.defineProperty(LiteComment2.prototype, "kind", {
        get: function() {
          return "#comment";
        },
        enumerable: false,
        configurable: true
      });
      return LiteComment2;
    })(LiteText);
    exports.LiteComment = LiteComment;
  }
});

// node_modules/mathjax-full/js/adaptors/lite/List.js
var require_List = __commonJS({
  "node_modules/mathjax-full/js/adaptors/lite/List.js"(exports) {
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
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.LiteList = void 0;
    var LiteList = (function() {
      function LiteList2(children) {
        this.nodes = [];
        this.nodes = __spreadArray([], __read(children), false);
      }
      LiteList2.prototype.append = function(node) {
        this.nodes.push(node);
      };
      LiteList2.prototype[Symbol.iterator] = function() {
        var i = 0;
        return {
          next: function() {
            return i === this.nodes.length ? { value: null, done: true } : { value: this.nodes[i++], done: false };
          }
        };
      };
      return LiteList2;
    })();
    exports.LiteList = LiteList;
  }
});

// node_modules/mathjax-full/js/adaptors/lite/Parser.js
var require_Parser = __commonJS({
  "node_modules/mathjax-full/js/adaptors/lite/Parser.js"(exports) {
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
    exports.LiteParser = exports.PATTERNS = void 0;
    var Entities = __importStar(require_Entities());
    var Element_js_1 = require_Element();
    var Text_js_1 = require_Text();
    var PATTERNS;
    (function(PATTERNS2) {
      PATTERNS2.TAGNAME = "[a-z][^\\s\\n>]*";
      PATTERNS2.ATTNAME = "[a-z][^\\s\\n>=]*";
      PATTERNS2.VALUE = `(?:'[^']*'|"[^"]*"|[^\\s\\n]+)`;
      PATTERNS2.VALUESPLIT = `(?:'([^']*)'|"([^"]*)"|([^\\s\\n]+))`;
      PATTERNS2.SPACE = "(?:\\s|\\n)+";
      PATTERNS2.OPTIONALSPACE = "(?:\\s|\\n)*";
      PATTERNS2.ATTRIBUTE = PATTERNS2.ATTNAME + "(?:" + PATTERNS2.OPTIONALSPACE + "=" + PATTERNS2.OPTIONALSPACE + PATTERNS2.VALUE + ")?";
      PATTERNS2.ATTRIBUTESPLIT = "(" + PATTERNS2.ATTNAME + ")(?:" + PATTERNS2.OPTIONALSPACE + "=" + PATTERNS2.OPTIONALSPACE + PATTERNS2.VALUESPLIT + ")?";
      PATTERNS2.TAG = "(<(?:" + PATTERNS2.TAGNAME + "(?:" + PATTERNS2.SPACE + PATTERNS2.ATTRIBUTE + ")*" + PATTERNS2.OPTIONALSPACE + "/?|/" + PATTERNS2.TAGNAME + "|!--[^]*?--|![^]*?)(?:>|$))";
      PATTERNS2.tag = new RegExp(PATTERNS2.TAG, "i");
      PATTERNS2.attr = new RegExp(PATTERNS2.ATTRIBUTE, "i");
      PATTERNS2.attrsplit = new RegExp(PATTERNS2.ATTRIBUTESPLIT, "i");
    })(PATTERNS = exports.PATTERNS || (exports.PATTERNS = {}));
    var LiteParser = (function() {
      function LiteParser2() {
      }
      LiteParser2.prototype.parseFromString = function(text, _format, adaptor2) {
        if (_format === void 0) {
          _format = "text/html";
        }
        if (adaptor2 === void 0) {
          adaptor2 = null;
        }
        var root = adaptor2.createDocument();
        var node = adaptor2.body(root);
        var parts = text.replace(/<\?.*?\?>/g, "").split(PATTERNS.tag);
        while (parts.length) {
          var text_1 = parts.shift();
          var tag = parts.shift();
          if (text_1) {
            this.addText(adaptor2, node, text_1);
          }
          if (tag && tag.charAt(tag.length - 1) === ">") {
            if (tag.charAt(1) === "!") {
              this.addComment(adaptor2, node, tag);
            } else if (tag.charAt(1) === "/") {
              node = this.closeTag(adaptor2, node, tag);
            } else {
              node = this.openTag(adaptor2, node, tag, parts);
            }
          }
        }
        this.checkDocument(adaptor2, root);
        return root;
      };
      LiteParser2.prototype.addText = function(adaptor2, node, text) {
        text = Entities.translate(text);
        return adaptor2.append(node, adaptor2.text(text));
      };
      LiteParser2.prototype.addComment = function(adaptor2, node, comment) {
        return adaptor2.append(node, new Text_js_1.LiteComment(comment));
      };
      LiteParser2.prototype.closeTag = function(adaptor2, node, tag) {
        var kind = tag.slice(2, tag.length - 1).toLowerCase();
        while (adaptor2.parent(node) && adaptor2.kind(node) !== kind) {
          node = adaptor2.parent(node);
        }
        return adaptor2.parent(node);
      };
      LiteParser2.prototype.openTag = function(adaptor2, node, tag, parts) {
        var PCDATA = this.constructor.PCDATA;
        var SELF_CLOSING = this.constructor.SELF_CLOSING;
        var kind = tag.match(/<(.*?)[\s\n>\/]/)[1].toLowerCase();
        var child = adaptor2.node(kind);
        var attributes = tag.replace(/^<.*?[\s\n>]/, "").split(PATTERNS.attrsplit);
        if (attributes.pop().match(/>$/) || attributes.length < 5) {
          this.addAttributes(adaptor2, child, attributes);
          adaptor2.append(node, child);
          if (!SELF_CLOSING[kind] && !tag.match(/\/>$/)) {
            if (PCDATA[kind]) {
              this.handlePCDATA(adaptor2, child, kind, parts);
            } else {
              node = child;
            }
          }
        }
        return node;
      };
      LiteParser2.prototype.addAttributes = function(adaptor2, node, attributes) {
        var CDATA_ATTR = this.constructor.CDATA_ATTR;
        while (attributes.length) {
          var _a = __read(attributes.splice(0, 5), 5), name_1 = _a[1], v1 = _a[2], v2 = _a[3], v3 = _a[4];
          var value = v1 || v2 || v3 || "";
          if (!CDATA_ATTR[name_1]) {
            value = Entities.translate(value);
          }
          adaptor2.setAttribute(node, name_1, value);
        }
      };
      LiteParser2.prototype.handlePCDATA = function(adaptor2, node, kind, parts) {
        var pcdata = [];
        var etag = "</" + kind + ">";
        var ptag = "";
        while (parts.length && ptag !== etag) {
          pcdata.push(ptag);
          pcdata.push(parts.shift());
          ptag = parts.shift();
        }
        adaptor2.append(node, adaptor2.text(pcdata.join("")));
      };
      LiteParser2.prototype.checkDocument = function(adaptor2, root) {
        var e_1, _a, e_2, _b;
        var node = this.getOnlyChild(adaptor2, adaptor2.body(root));
        if (!node)
          return;
        try {
          for (var _c = __values(adaptor2.childNodes(adaptor2.body(root))), _d = _c.next(); !_d.done; _d = _c.next()) {
            var child = _d.value;
            if (child === node) {
              break;
            }
            if (child instanceof Text_js_1.LiteComment && child.value.match(/^<!DOCTYPE/)) {
              root.type = child.value;
            }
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
        switch (adaptor2.kind(node)) {
          case "html":
            try {
              for (var _e = __values(node.children), _f = _e.next(); !_f.done; _f = _e.next()) {
                var child = _f.value;
                switch (adaptor2.kind(child)) {
                  case "head":
                    root.head = child;
                    break;
                  case "body":
                    root.body = child;
                    break;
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
            root.root = node;
            adaptor2.remove(node);
            if (adaptor2.parent(root.body) !== node) {
              adaptor2.append(node, root.body);
            }
            if (adaptor2.parent(root.head) !== node) {
              adaptor2.insert(root.head, root.body);
            }
            break;
          case "head":
            root.head = adaptor2.replace(node, root.head);
            break;
          case "body":
            root.body = adaptor2.replace(node, root.body);
            break;
        }
      };
      LiteParser2.prototype.getOnlyChild = function(adaptor2, body) {
        var e_3, _a;
        var node = null;
        try {
          for (var _b = __values(adaptor2.childNodes(body)), _c = _b.next(); !_c.done; _c = _b.next()) {
            var child = _c.value;
            if (child instanceof Element_js_1.LiteElement) {
              if (node)
                return null;
              node = child;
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
        return node;
      };
      LiteParser2.prototype.serialize = function(adaptor2, node, xml) {
        var _this = this;
        if (xml === void 0) {
          xml = false;
        }
        var SELF_CLOSING = this.constructor.SELF_CLOSING;
        var CDATA = this.constructor.CDATA_ATTR;
        var tag = adaptor2.kind(node);
        var attributes = adaptor2.allAttributes(node).map(function(x) {
          return x.name + '="' + (CDATA[x.name] ? x.value : _this.protectAttribute(x.value)) + '"';
        }).join(" ");
        var content = this.serializeInner(adaptor2, node, xml);
        var html = "<" + tag + (attributes ? " " + attributes : "") + ((!xml || content) && !SELF_CLOSING[tag] ? ">".concat(content, "</").concat(tag, ">") : xml ? "/>" : ">");
        return html;
      };
      LiteParser2.prototype.serializeInner = function(adaptor2, node, xml) {
        var _this = this;
        if (xml === void 0) {
          xml = false;
        }
        var PCDATA = this.constructor.PCDATA;
        if (PCDATA.hasOwnProperty(node.kind)) {
          return adaptor2.childNodes(node).map(function(x) {
            return adaptor2.value(x);
          }).join("");
        }
        return adaptor2.childNodes(node).map(function(x) {
          var kind = adaptor2.kind(x);
          return kind === "#text" ? _this.protectHTML(adaptor2.value(x)) : kind === "#comment" ? x.value : _this.serialize(adaptor2, x, xml);
        }).join("");
      };
      LiteParser2.prototype.protectAttribute = function(text) {
        if (typeof text !== "string") {
          text = String(text);
        }
        return text.replace(/"/g, "&quot;");
      };
      LiteParser2.prototype.protectHTML = function(text) {
        return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      };
      LiteParser2.SELF_CLOSING = {
        area: true,
        base: true,
        br: true,
        col: true,
        command: true,
        embed: true,
        hr: true,
        img: true,
        input: true,
        keygen: true,
        link: true,
        menuitem: true,
        meta: true,
        param: true,
        source: true,
        track: true,
        wbr: true
      };
      LiteParser2.PCDATA = {
        option: true,
        textarea: true,
        fieldset: true,
        title: true,
        style: true,
        script: true
      };
      LiteParser2.CDATA_ATTR = {
        style: true,
        datafld: true,
        datasrc: true,
        href: true,
        src: true,
        longdesc: true,
        usemap: true,
        cite: true,
        datetime: true,
        action: true,
        axis: true,
        profile: true,
        content: true,
        scheme: true
      };
      return LiteParser2;
    })();
    exports.LiteParser = LiteParser;
  }
});

// node_modules/mathjax-full/js/adaptors/lite/Window.js
var require_Window = __commonJS({
  "node_modules/mathjax-full/js/adaptors/lite/Window.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.LiteWindow = void 0;
    var Element_js_1 = require_Element();
    var Document_js_1 = require_Document();
    var List_js_1 = require_List();
    var Parser_js_1 = require_Parser();
    var LiteWindow = /* @__PURE__ */ (function() {
      function LiteWindow2() {
        this.DOMParser = Parser_js_1.LiteParser;
        this.NodeList = List_js_1.LiteList;
        this.HTMLCollection = List_js_1.LiteList;
        this.HTMLElement = Element_js_1.LiteElement;
        this.DocumentFragment = List_js_1.LiteList;
        this.Document = Document_js_1.LiteDocument;
        this.document = new Document_js_1.LiteDocument();
      }
      return LiteWindow2;
    })();
    exports.LiteWindow = LiteWindow;
  }
});

// node_modules/mathjax-full/js/adaptors/liteAdaptor.js
var require_liteAdaptor = __commonJS({
  "node_modules/mathjax-full/js/adaptors/liteAdaptor.js"(exports) {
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
    exports.liteAdaptor = exports.LiteAdaptor = exports.LiteBase = void 0;
    var DOMAdaptor_js_1 = require_DOMAdaptor();
    var NodeMixin_js_1 = require_NodeMixin();
    var Document_js_1 = require_Document();
    var Element_js_1 = require_Element();
    var Text_js_1 = require_Text();
    var Window_js_1 = require_Window();
    var Parser_js_1 = require_Parser();
    var Styles_js_1 = require_Styles();
    var LiteBase = (function(_super) {
      __extends(LiteBase2, _super);
      function LiteBase2() {
        var _this = _super.call(this) || this;
        _this.parser = new Parser_js_1.LiteParser();
        _this.window = new Window_js_1.LiteWindow();
        return _this;
      }
      LiteBase2.prototype.parse = function(text, format) {
        return this.parser.parseFromString(text, format, this);
      };
      LiteBase2.prototype.create = function(kind, _ns) {
        if (_ns === void 0) {
          _ns = null;
        }
        return new Element_js_1.LiteElement(kind);
      };
      LiteBase2.prototype.text = function(text) {
        return new Text_js_1.LiteText(text);
      };
      LiteBase2.prototype.comment = function(text) {
        return new Text_js_1.LiteComment(text);
      };
      LiteBase2.prototype.createDocument = function() {
        return new Document_js_1.LiteDocument();
      };
      LiteBase2.prototype.head = function(doc) {
        return doc.head;
      };
      LiteBase2.prototype.body = function(doc) {
        return doc.body;
      };
      LiteBase2.prototype.root = function(doc) {
        return doc.root;
      };
      LiteBase2.prototype.doctype = function(doc) {
        return doc.type;
      };
      LiteBase2.prototype.tags = function(node, name, ns) {
        if (ns === void 0) {
          ns = null;
        }
        var stack = [];
        var tags = [];
        if (ns) {
          return tags;
        }
        var n = node;
        while (n) {
          var kind = n.kind;
          if (kind !== "#text" && kind !== "#comment") {
            n = n;
            if (kind === name) {
              tags.push(n);
            }
            if (n.children.length) {
              stack = n.children.concat(stack);
            }
          }
          n = stack.shift();
        }
        return tags;
      };
      LiteBase2.prototype.elementById = function(node, id) {
        var stack = [];
        var n = node;
        while (n) {
          if (n.kind !== "#text" && n.kind !== "#comment") {
            n = n;
            if (n.attributes["id"] === id) {
              return n;
            }
            if (n.children.length) {
              stack = n.children.concat(stack);
            }
          }
          n = stack.shift();
        }
        return null;
      };
      LiteBase2.prototype.elementsByClass = function(node, name) {
        var stack = [];
        var tags = [];
        var n = node;
        while (n) {
          if (n.kind !== "#text" && n.kind !== "#comment") {
            n = n;
            var classes = (n.attributes["class"] || "").trim().split(/ +/);
            if (classes.includes(name)) {
              tags.push(n);
            }
            if (n.children.length) {
              stack = n.children.concat(stack);
            }
          }
          n = stack.shift();
        }
        return tags;
      };
      LiteBase2.prototype.getElements = function(nodes, document) {
        var e_1, _a;
        var containers = [];
        var body = this.body(document);
        try {
          for (var nodes_1 = __values(nodes), nodes_1_1 = nodes_1.next(); !nodes_1_1.done; nodes_1_1 = nodes_1.next()) {
            var node = nodes_1_1.value;
            if (typeof node === "string") {
              if (node.charAt(0) === "#") {
                var n = this.elementById(body, node.slice(1));
                if (n) {
                  containers.push(n);
                }
              } else if (node.charAt(0) === ".") {
                containers = containers.concat(this.elementsByClass(body, node.slice(1)));
              } else if (node.match(/^[-a-z][-a-z0-9]*$/i)) {
                containers = containers.concat(this.tags(body, node));
              }
            } else if (Array.isArray(node)) {
              containers = containers.concat(node);
            } else if (node instanceof this.window.NodeList || node instanceof this.window.HTMLCollection) {
              containers = containers.concat(node.nodes);
            } else {
              containers.push(node);
            }
          }
        } catch (e_1_1) {
          e_1 = { error: e_1_1 };
        } finally {
          try {
            if (nodes_1_1 && !nodes_1_1.done && (_a = nodes_1.return)) _a.call(nodes_1);
          } finally {
            if (e_1) throw e_1.error;
          }
        }
        return containers;
      };
      LiteBase2.prototype.contains = function(container, node) {
        while (node && node !== container) {
          node = this.parent(node);
        }
        return !!node;
      };
      LiteBase2.prototype.parent = function(node) {
        return node.parent;
      };
      LiteBase2.prototype.childIndex = function(node) {
        return node.parent ? node.parent.children.findIndex(function(n) {
          return n === node;
        }) : -1;
      };
      LiteBase2.prototype.append = function(node, child) {
        if (child.parent) {
          this.remove(child);
        }
        node.children.push(child);
        child.parent = node;
        return child;
      };
      LiteBase2.prototype.insert = function(nchild, ochild) {
        if (nchild.parent) {
          this.remove(nchild);
        }
        if (ochild && ochild.parent) {
          var i = this.childIndex(ochild);
          ochild.parent.children.splice(i, 0, nchild);
          nchild.parent = ochild.parent;
        }
      };
      LiteBase2.prototype.remove = function(child) {
        var i = this.childIndex(child);
        if (i >= 0) {
          child.parent.children.splice(i, 1);
        }
        child.parent = null;
        return child;
      };
      LiteBase2.prototype.replace = function(nnode, onode) {
        var i = this.childIndex(onode);
        if (i >= 0) {
          onode.parent.children[i] = nnode;
          nnode.parent = onode.parent;
          onode.parent = null;
        }
        return onode;
      };
      LiteBase2.prototype.clone = function(node) {
        var _this = this;
        var nnode = new Element_js_1.LiteElement(node.kind);
        nnode.attributes = __assign({}, node.attributes);
        nnode.children = node.children.map(function(n) {
          if (n.kind === "#text") {
            return new Text_js_1.LiteText(n.value);
          } else if (n.kind === "#comment") {
            return new Text_js_1.LiteComment(n.value);
          } else {
            var m = _this.clone(n);
            m.parent = nnode;
            return m;
          }
        });
        return nnode;
      };
      LiteBase2.prototype.split = function(node, n) {
        var text = new Text_js_1.LiteText(node.value.slice(n));
        node.value = node.value.slice(0, n);
        node.parent.children.splice(this.childIndex(node) + 1, 0, text);
        text.parent = node.parent;
        return text;
      };
      LiteBase2.prototype.next = function(node) {
        var parent = node.parent;
        if (!parent)
          return null;
        var i = this.childIndex(node) + 1;
        return i >= 0 && i < parent.children.length ? parent.children[i] : null;
      };
      LiteBase2.prototype.previous = function(node) {
        var parent = node.parent;
        if (!parent)
          return null;
        var i = this.childIndex(node) - 1;
        return i >= 0 ? parent.children[i] : null;
      };
      LiteBase2.prototype.firstChild = function(node) {
        return node.children[0];
      };
      LiteBase2.prototype.lastChild = function(node) {
        return node.children[node.children.length - 1];
      };
      LiteBase2.prototype.childNodes = function(node) {
        return __spreadArray([], __read(node.children), false);
      };
      LiteBase2.prototype.childNode = function(node, i) {
        return node.children[i];
      };
      LiteBase2.prototype.kind = function(node) {
        return node.kind;
      };
      LiteBase2.prototype.value = function(node) {
        return node.kind === "#text" ? node.value : node.kind === "#comment" ? node.value.replace(/^<!(--)?((?:.|\n)*)\1>$/, "$2") : "";
      };
      LiteBase2.prototype.textContent = function(node) {
        var _this = this;
        return node.children.reduce(function(s, n) {
          return s + (n.kind === "#text" ? n.value : n.kind === "#comment" ? "" : _this.textContent(n));
        }, "");
      };
      LiteBase2.prototype.innerHTML = function(node) {
        return this.parser.serializeInner(this, node);
      };
      LiteBase2.prototype.outerHTML = function(node) {
        return this.parser.serialize(this, node);
      };
      LiteBase2.prototype.serializeXML = function(node) {
        return this.parser.serialize(this, node, true);
      };
      LiteBase2.prototype.setAttribute = function(node, name, value, ns) {
        if (ns === void 0) {
          ns = null;
        }
        if (typeof value !== "string") {
          value = String(value);
        }
        if (ns) {
          name = ns.replace(/.*\//, "") + ":" + name.replace(/^.*:/, "");
        }
        node.attributes[name] = value;
        if (name === "style") {
          node.styles = null;
        }
      };
      LiteBase2.prototype.getAttribute = function(node, name) {
        return node.attributes[name];
      };
      LiteBase2.prototype.removeAttribute = function(node, name) {
        delete node.attributes[name];
      };
      LiteBase2.prototype.hasAttribute = function(node, name) {
        return node.attributes.hasOwnProperty(name);
      };
      LiteBase2.prototype.allAttributes = function(node) {
        var e_2, _a;
        var attributes = node.attributes;
        var list = [];
        try {
          for (var _b = __values(Object.keys(attributes)), _c = _b.next(); !_c.done; _c = _b.next()) {
            var name_1 = _c.value;
            list.push({ name: name_1, value: attributes[name_1] });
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
        return list;
      };
      LiteBase2.prototype.addClass = function(node, name) {
        var classes = (node.attributes["class"] || "").split(/ /);
        if (!classes.find(function(n) {
          return n === name;
        })) {
          classes.push(name);
          node.attributes["class"] = classes.join(" ");
        }
      };
      LiteBase2.prototype.removeClass = function(node, name) {
        var classes = (node.attributes["class"] || "").split(/ /);
        var i = classes.findIndex(function(n) {
          return n === name;
        });
        if (i >= 0) {
          classes.splice(i, 1);
          node.attributes["class"] = classes.join(" ");
        }
      };
      LiteBase2.prototype.hasClass = function(node, name) {
        var classes = (node.attributes["class"] || "").split(/ /);
        return !!classes.find(function(n) {
          return n === name;
        });
      };
      LiteBase2.prototype.setStyle = function(node, name, value) {
        if (!node.styles) {
          node.styles = new Styles_js_1.Styles(this.getAttribute(node, "style"));
        }
        node.styles.set(name, value);
        node.attributes["style"] = node.styles.cssText;
      };
      LiteBase2.prototype.getStyle = function(node, name) {
        if (!node.styles) {
          var style = this.getAttribute(node, "style");
          if (!style) {
            return "";
          }
          node.styles = new Styles_js_1.Styles(style);
        }
        return node.styles.get(name);
      };
      LiteBase2.prototype.allStyles = function(node) {
        return this.getAttribute(node, "style");
      };
      LiteBase2.prototype.insertRules = function(node, rules) {
        node.children = [this.text(rules.join("\n\n") + "\n\n" + this.textContent(node))];
      };
      LiteBase2.prototype.fontSize = function(_node) {
        return 0;
      };
      LiteBase2.prototype.fontFamily = function(_node) {
        return "";
      };
      LiteBase2.prototype.nodeSize = function(_node, _em, _local) {
        if (_em === void 0) {
          _em = 1;
        }
        if (_local === void 0) {
          _local = null;
        }
        return [0, 0];
      };
      LiteBase2.prototype.nodeBBox = function(_node) {
        return { left: 0, right: 0, top: 0, bottom: 0 };
      };
      return LiteBase2;
    })(DOMAdaptor_js_1.AbstractDOMAdaptor);
    exports.LiteBase = LiteBase;
    var LiteAdaptor = (function(_super) {
      __extends(LiteAdaptor2, _super);
      function LiteAdaptor2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      return LiteAdaptor2;
    })((0, NodeMixin_js_1.NodeMixin)(LiteBase));
    exports.LiteAdaptor = LiteAdaptor;
    function liteAdaptor2(options) {
      if (options === void 0) {
        options = null;
      }
      return new LiteAdaptor(null, options);
    }
    exports.liteAdaptor = liteAdaptor2;
  }
});

// node_modules/mathjax-full/js/core/Handler.js
var require_Handler = __commonJS({
  "node_modules/mathjax-full/js/core/Handler.js"(exports) {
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
    exports.AbstractHandler = void 0;
    var MathDocument_js_1 = require_MathDocument();
    var DefaultMathDocument = (function(_super) {
      __extends(DefaultMathDocument2, _super);
      function DefaultMathDocument2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      return DefaultMathDocument2;
    })(MathDocument_js_1.AbstractMathDocument);
    var AbstractHandler = (function() {
      function AbstractHandler2(adaptor2, priority) {
        if (priority === void 0) {
          priority = 5;
        }
        this.documentClass = DefaultMathDocument;
        this.adaptor = adaptor2;
        this.priority = priority;
      }
      Object.defineProperty(AbstractHandler2.prototype, "name", {
        get: function() {
          return this.constructor.NAME;
        },
        enumerable: false,
        configurable: true
      });
      AbstractHandler2.prototype.handlesDocument = function(_document) {
        return false;
      };
      AbstractHandler2.prototype.create = function(document, options) {
        return new this.documentClass(document, this.adaptor, options);
      };
      AbstractHandler2.NAME = "generic";
      return AbstractHandler2;
    })();
    exports.AbstractHandler = AbstractHandler;
  }
});

// node_modules/mathjax-full/js/handlers/html/HTMLMathItem.js
var require_HTMLMathItem = __commonJS({
  "node_modules/mathjax-full/js/handlers/html/HTMLMathItem.js"(exports) {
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
    exports.HTMLMathItem = void 0;
    var MathItem_js_1 = require_MathItem();
    var HTMLMathItem = (function(_super) {
      __extends(HTMLMathItem2, _super);
      function HTMLMathItem2(math, jax, display, start, end) {
        if (display === void 0) {
          display = true;
        }
        if (start === void 0) {
          start = { node: null, n: 0, delim: "" };
        }
        if (end === void 0) {
          end = { node: null, n: 0, delim: "" };
        }
        return _super.call(this, math, jax, display, start, end) || this;
      }
      Object.defineProperty(HTMLMathItem2.prototype, "adaptor", {
        get: function() {
          return this.inputJax.adaptor;
        },
        enumerable: false,
        configurable: true
      });
      HTMLMathItem2.prototype.updateDocument = function(_html) {
        if (this.state() < MathItem_js_1.STATE.INSERTED) {
          if (this.inputJax.processStrings) {
            var node = this.start.node;
            if (node === this.end.node) {
              if (this.end.n && this.end.n < this.adaptor.value(this.end.node).length) {
                this.adaptor.split(this.end.node, this.end.n);
              }
              if (this.start.n) {
                node = this.adaptor.split(this.start.node, this.start.n);
              }
              this.adaptor.replace(this.typesetRoot, node);
            } else {
              if (this.start.n) {
                node = this.adaptor.split(node, this.start.n);
              }
              while (node !== this.end.node) {
                var next = this.adaptor.next(node);
                this.adaptor.remove(node);
                node = next;
              }
              this.adaptor.insert(this.typesetRoot, node);
              if (this.end.n < this.adaptor.value(node).length) {
                this.adaptor.split(node, this.end.n);
              }
              this.adaptor.remove(node);
            }
          } else {
            this.adaptor.replace(this.typesetRoot, this.start.node);
          }
          this.start.node = this.end.node = this.typesetRoot;
          this.start.n = this.end.n = 0;
          this.state(MathItem_js_1.STATE.INSERTED);
        }
      };
      HTMLMathItem2.prototype.updateStyleSheet = function(document) {
        document.addStyleSheet();
      };
      HTMLMathItem2.prototype.removeFromDocument = function(restore) {
        if (restore === void 0) {
          restore = false;
        }
        if (this.state() >= MathItem_js_1.STATE.TYPESET) {
          var adaptor2 = this.adaptor;
          var node = this.start.node;
          var math = adaptor2.text("");
          if (restore) {
            var text = this.start.delim + this.math + this.end.delim;
            if (this.inputJax.processStrings) {
              math = adaptor2.text(text);
            } else {
              var doc = adaptor2.parse(text, "text/html");
              math = adaptor2.firstChild(adaptor2.body(doc));
            }
          }
          if (adaptor2.parent(node)) {
            adaptor2.replace(math, node);
          }
          this.start.node = this.end.node = math;
          this.start.n = this.end.n = 0;
        }
      };
      return HTMLMathItem2;
    })(MathItem_js_1.AbstractMathItem);
    exports.HTMLMathItem = HTMLMathItem;
  }
});

// node_modules/mathjax-full/js/handlers/html/HTMLMathList.js
var require_HTMLMathList = __commonJS({
  "node_modules/mathjax-full/js/handlers/html/HTMLMathList.js"(exports) {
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
    exports.HTMLMathList = void 0;
    var MathList_js_1 = require_MathList();
    var HTMLMathList = (function(_super) {
      __extends(HTMLMathList2, _super);
      function HTMLMathList2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      return HTMLMathList2;
    })(MathList_js_1.AbstractMathList);
    exports.HTMLMathList = HTMLMathList;
  }
});

// node_modules/mathjax-full/js/handlers/html/HTMLDomStrings.js
var require_HTMLDomStrings = __commonJS({
  "node_modules/mathjax-full/js/handlers/html/HTMLDomStrings.js"(exports) {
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
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.HTMLDomStrings = void 0;
    var Options_js_1 = require_Options();
    var HTMLDomStrings = (function() {
      function HTMLDomStrings2(options) {
        if (options === void 0) {
          options = null;
        }
        var CLASS = this.constructor;
        this.options = (0, Options_js_1.userOptions)((0, Options_js_1.defaultOptions)({}, CLASS.OPTIONS), options);
        this.init();
        this.getPatterns();
      }
      HTMLDomStrings2.prototype.init = function() {
        this.strings = [];
        this.string = "";
        this.snodes = [];
        this.nodes = [];
        this.stack = [];
      };
      HTMLDomStrings2.prototype.getPatterns = function() {
        var skip = (0, Options_js_1.makeArray)(this.options["skipHtmlTags"]);
        var ignore = (0, Options_js_1.makeArray)(this.options["ignoreHtmlClass"]);
        var process = (0, Options_js_1.makeArray)(this.options["processHtmlClass"]);
        this.skipHtmlTags = new RegExp("^(?:" + skip.join("|") + ")$", "i");
        this.ignoreHtmlClass = new RegExp("(?:^| )(?:" + ignore.join("|") + ")(?: |$)");
        this.processHtmlClass = new RegExp("(?:^| )(?:" + process + ")(?: |$)");
      };
      HTMLDomStrings2.prototype.pushString = function() {
        if (this.string.match(/\S/)) {
          this.strings.push(this.string);
          this.nodes.push(this.snodes);
        }
        this.string = "";
        this.snodes = [];
      };
      HTMLDomStrings2.prototype.extendString = function(node, text) {
        this.snodes.push([node, text.length]);
        this.string += text;
      };
      HTMLDomStrings2.prototype.handleText = function(node, ignore) {
        if (!ignore) {
          this.extendString(node, this.adaptor.value(node));
        }
        return this.adaptor.next(node);
      };
      HTMLDomStrings2.prototype.handleTag = function(node, ignore) {
        if (!ignore) {
          var text = this.options["includeHtmlTags"][this.adaptor.kind(node)];
          this.extendString(node, text);
        }
        return this.adaptor.next(node);
      };
      HTMLDomStrings2.prototype.handleContainer = function(node, ignore) {
        this.pushString();
        var cname = this.adaptor.getAttribute(node, "class") || "";
        var tname = this.adaptor.kind(node) || "";
        var process = this.processHtmlClass.exec(cname);
        var next = node;
        if (this.adaptor.firstChild(node) && !this.adaptor.getAttribute(node, "data-MJX") && (process || !this.skipHtmlTags.exec(tname))) {
          if (this.adaptor.next(node)) {
            this.stack.push([this.adaptor.next(node), ignore]);
          }
          next = this.adaptor.firstChild(node);
          ignore = (ignore || this.ignoreHtmlClass.exec(cname)) && !process;
        } else {
          next = this.adaptor.next(node);
        }
        return [next, ignore];
      };
      HTMLDomStrings2.prototype.handleOther = function(node, _ignore) {
        this.pushString();
        return this.adaptor.next(node);
      };
      HTMLDomStrings2.prototype.find = function(node) {
        var _a, _b;
        this.init();
        var stop = this.adaptor.next(node);
        var ignore = false;
        var include = this.options["includeHtmlTags"];
        while (node && node !== stop) {
          var kind = this.adaptor.kind(node);
          if (kind === "#text") {
            node = this.handleText(node, ignore);
          } else if (include.hasOwnProperty(kind)) {
            node = this.handleTag(node, ignore);
          } else if (kind) {
            _a = __read(this.handleContainer(node, ignore), 2), node = _a[0], ignore = _a[1];
          } else {
            node = this.handleOther(node, ignore);
          }
          if (!node && this.stack.length) {
            this.pushString();
            _b = __read(this.stack.pop(), 2), node = _b[0], ignore = _b[1];
          }
        }
        this.pushString();
        var result = [this.strings, this.nodes];
        this.init();
        return result;
      };
      HTMLDomStrings2.OPTIONS = {
        skipHtmlTags: ["script", "noscript", "style", "textarea", "pre", "code", "annotation", "annotation-xml"],
        includeHtmlTags: { br: "\n", wbr: "", "#comment": "" },
        ignoreHtmlClass: "mathjax_ignore",
        processHtmlClass: "mathjax_process"
      };
      return HTMLDomStrings2;
    })();
    exports.HTMLDomStrings = HTMLDomStrings;
  }
});

// node_modules/mathjax-full/js/handlers/html/HTMLDocument.js
var require_HTMLDocument = __commonJS({
  "node_modules/mathjax-full/js/handlers/html/HTMLDocument.js"(exports) {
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
    exports.HTMLDocument = void 0;
    var MathDocument_js_1 = require_MathDocument();
    var Options_js_1 = require_Options();
    var HTMLMathItem_js_1 = require_HTMLMathItem();
    var HTMLMathList_js_1 = require_HTMLMathList();
    var HTMLDomStrings_js_1 = require_HTMLDomStrings();
    var MathItem_js_1 = require_MathItem();
    var HTMLDocument = (function(_super) {
      __extends(HTMLDocument2, _super);
      function HTMLDocument2(document, adaptor2, options) {
        var _this = this;
        var _a = __read((0, Options_js_1.separateOptions)(options, HTMLDomStrings_js_1.HTMLDomStrings.OPTIONS), 2), html = _a[0], dom = _a[1];
        _this = _super.call(this, document, adaptor2, html) || this;
        _this.domStrings = _this.options["DomStrings"] || new HTMLDomStrings_js_1.HTMLDomStrings(dom);
        _this.domStrings.adaptor = adaptor2;
        _this.styles = [];
        return _this;
      }
      HTMLDocument2.prototype.findPosition = function(N, index, delim, nodes) {
        var e_1, _a;
        var adaptor2 = this.adaptor;
        try {
          for (var _b = __values(nodes[N]), _c = _b.next(); !_c.done; _c = _b.next()) {
            var list = _c.value;
            var _d = __read(list, 2), node = _d[0], n = _d[1];
            if (index <= n && adaptor2.kind(node) === "#text") {
              return { node, n: Math.max(index, 0), delim };
            }
            index -= n;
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
        return { node: null, n: 0, delim };
      };
      HTMLDocument2.prototype.mathItem = function(item, jax, nodes) {
        var math = item.math;
        var start = this.findPosition(item.n, item.start.n, item.open, nodes);
        var end = this.findPosition(item.n, item.end.n, item.close, nodes);
        return new this.options.MathItem(math, jax, item.display, start, end);
      };
      HTMLDocument2.prototype.findMath = function(options) {
        var e_2, _a, e_3, _b, _c, e_4, _d, e_5, _e;
        if (!this.processed.isSet("findMath")) {
          this.adaptor.document = this.document;
          options = (0, Options_js_1.userOptions)({ elements: this.options.elements || [this.adaptor.body(this.document)] }, options);
          try {
            for (var _f = __values(this.adaptor.getElements(options["elements"], this.document)), _g = _f.next(); !_g.done; _g = _f.next()) {
              var container = _g.value;
              var _h = __read([null, null], 2), strings = _h[0], nodes = _h[1];
              try {
                for (var _j = (e_3 = void 0, __values(this.inputJax)), _k = _j.next(); !_k.done; _k = _j.next()) {
                  var jax = _k.value;
                  var list = new this.options["MathList"]();
                  if (jax.processStrings) {
                    if (strings === null) {
                      _c = __read(this.domStrings.find(container), 2), strings = _c[0], nodes = _c[1];
                    }
                    try {
                      for (var _l = (e_4 = void 0, __values(jax.findMath(strings))), _m = _l.next(); !_m.done; _m = _l.next()) {
                        var math = _m.value;
                        list.push(this.mathItem(math, jax, nodes));
                      }
                    } catch (e_4_1) {
                      e_4 = { error: e_4_1 };
                    } finally {
                      try {
                        if (_m && !_m.done && (_d = _l.return)) _d.call(_l);
                      } finally {
                        if (e_4) throw e_4.error;
                      }
                    }
                  } else {
                    try {
                      for (var _o = (e_5 = void 0, __values(jax.findMath(container))), _p = _o.next(); !_p.done; _p = _o.next()) {
                        var math = _p.value;
                        var item = new this.options.MathItem(math.math, jax, math.display, math.start, math.end);
                        list.push(item);
                      }
                    } catch (e_5_1) {
                      e_5 = { error: e_5_1 };
                    } finally {
                      try {
                        if (_p && !_p.done && (_e = _o.return)) _e.call(_o);
                      } finally {
                        if (e_5) throw e_5.error;
                      }
                    }
                  }
                  this.math.merge(list);
                }
              } catch (e_3_1) {
                e_3 = { error: e_3_1 };
              } finally {
                try {
                  if (_k && !_k.done && (_b = _j.return)) _b.call(_j);
                } finally {
                  if (e_3) throw e_3.error;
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
          this.processed.set("findMath");
        }
        return this;
      };
      HTMLDocument2.prototype.updateDocument = function() {
        if (!this.processed.isSet("updateDocument")) {
          this.addPageElements();
          this.addStyleSheet();
          _super.prototype.updateDocument.call(this);
          this.processed.set("updateDocument");
        }
        return this;
      };
      HTMLDocument2.prototype.addPageElements = function() {
        var body = this.adaptor.body(this.document);
        var node = this.documentPageElements();
        if (node) {
          this.adaptor.append(body, node);
        }
      };
      HTMLDocument2.prototype.addStyleSheet = function() {
        var sheet = this.documentStyleSheet();
        var adaptor2 = this.adaptor;
        if (sheet && !adaptor2.parent(sheet)) {
          var head = adaptor2.head(this.document);
          var styles = this.findSheet(head, adaptor2.getAttribute(sheet, "id"));
          if (styles) {
            adaptor2.replace(sheet, styles);
          } else {
            adaptor2.append(head, sheet);
          }
        }
      };
      HTMLDocument2.prototype.findSheet = function(head, id) {
        var e_6, _a;
        if (id) {
          try {
            for (var _b = __values(this.adaptor.tags(head, "style")), _c = _b.next(); !_c.done; _c = _b.next()) {
              var sheet = _c.value;
              if (this.adaptor.getAttribute(sheet, "id") === id) {
                return sheet;
              }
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
        }
        return null;
      };
      HTMLDocument2.prototype.removeFromDocument = function(restore) {
        var e_7, _a;
        if (restore === void 0) {
          restore = false;
        }
        if (this.processed.isSet("updateDocument")) {
          try {
            for (var _b = __values(this.math), _c = _b.next(); !_c.done; _c = _b.next()) {
              var math = _c.value;
              if (math.state() >= MathItem_js_1.STATE.INSERTED) {
                math.state(MathItem_js_1.STATE.TYPESET, restore);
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
        }
        this.processed.clear("updateDocument");
        return this;
      };
      HTMLDocument2.prototype.documentStyleSheet = function() {
        return this.outputJax.styleSheet(this);
      };
      HTMLDocument2.prototype.documentPageElements = function() {
        return this.outputJax.pageElements(this);
      };
      HTMLDocument2.prototype.addStyles = function(styles) {
        this.styles.push(styles);
      };
      HTMLDocument2.prototype.getStyles = function() {
        return this.styles;
      };
      HTMLDocument2.KIND = "HTML";
      HTMLDocument2.OPTIONS = __assign(__assign({}, MathDocument_js_1.AbstractMathDocument.OPTIONS), { renderActions: (0, Options_js_1.expandable)(__assign(__assign({}, MathDocument_js_1.AbstractMathDocument.OPTIONS.renderActions), { styles: [MathItem_js_1.STATE.INSERTED + 1, "", "updateStyleSheet", false] })), MathList: HTMLMathList_js_1.HTMLMathList, MathItem: HTMLMathItem_js_1.HTMLMathItem, DomStrings: null });
      return HTMLDocument2;
    })(MathDocument_js_1.AbstractMathDocument);
    exports.HTMLDocument = HTMLDocument;
  }
});

// node_modules/mathjax-full/js/handlers/html/HTMLHandler.js
var require_HTMLHandler = __commonJS({
  "node_modules/mathjax-full/js/handlers/html/HTMLHandler.js"(exports) {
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
    exports.HTMLHandler = void 0;
    var Handler_js_1 = require_Handler();
    var HTMLDocument_js_1 = require_HTMLDocument();
    var HTMLHandler = (function(_super) {
      __extends(HTMLHandler2, _super);
      function HTMLHandler2() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.documentClass = HTMLDocument_js_1.HTMLDocument;
        return _this;
      }
      HTMLHandler2.prototype.handlesDocument = function(document) {
        var adaptor2 = this.adaptor;
        if (typeof document === "string") {
          try {
            document = adaptor2.parse(document, "text/html");
          } catch (err) {
          }
        }
        if (document instanceof adaptor2.window.Document || document instanceof adaptor2.window.HTMLElement || document instanceof adaptor2.window.DocumentFragment) {
          return true;
        }
        return false;
      };
      HTMLHandler2.prototype.create = function(document, options) {
        var adaptor2 = this.adaptor;
        if (typeof document === "string") {
          document = adaptor2.parse(document, "text/html");
        } else if (document instanceof adaptor2.window.HTMLElement || document instanceof adaptor2.window.DocumentFragment) {
          var child = document;
          document = adaptor2.parse("", "text/html");
          adaptor2.append(adaptor2.body(document), child);
        }
        return _super.prototype.create.call(this, document, options);
      };
      return HTMLHandler2;
    })(Handler_js_1.AbstractHandler);
    exports.HTMLHandler = HTMLHandler;
  }
});

// node_modules/mathjax-full/js/handlers/html.js
var require_html = __commonJS({
  "node_modules/mathjax-full/js/handlers/html.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.RegisterHTMLHandler = void 0;
    var mathjax_js_1 = require_mathjax();
    var HTMLHandler_js_1 = require_HTMLHandler();
    function RegisterHTMLHandler2(adaptor2) {
      var handler = new HTMLHandler_js_1.HTMLHandler(adaptor2);
      mathjax_js_1.mathjax.handlers.register(handler);
      return handler;
    }
    exports.RegisterHTMLHandler = RegisterHTMLHandler2;
  }
});

// node_modules/mathjax-full/js/input/tex/action/ActionConfiguration.js
var require_ActionConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/action/ActionConfiguration.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ActionConfiguration = exports.ActionMethods = void 0;
    var Configuration_js_1 = require_Configuration();
    var TexParser_js_1 = __importDefault(require_TexParser());
    var SymbolMap_js_1 = require_SymbolMap();
    var BaseMethods_js_1 = __importDefault(require_BaseMethods());
    exports.ActionMethods = {};
    exports.ActionMethods.Macro = BaseMethods_js_1.default.Macro;
    exports.ActionMethods.Toggle = function(parser, name) {
      var children = [];
      var arg;
      while ((arg = parser.GetArgument(name)) !== "\\endtoggle") {
        children.push(new TexParser_js_1.default(arg, parser.stack.env, parser.configuration).mml());
      }
      parser.Push(parser.create("node", "maction", children, { actiontype: "toggle" }));
    };
    exports.ActionMethods.Mathtip = function(parser, name) {
      var arg = parser.ParseArg(name);
      var tip = parser.ParseArg(name);
      parser.Push(parser.create("node", "maction", [arg, tip], { actiontype: "tooltip" }));
    };
    new SymbolMap_js_1.CommandMap("action-macros", {
      toggle: "Toggle",
      mathtip: "Mathtip",
      texttip: ["Macro", "\\mathtip{#1}{\\text{#2}}", 2]
    }, exports.ActionMethods);
    exports.ActionConfiguration = Configuration_js_1.Configuration.create("action", { handler: { macro: ["action-macros"] } });
  }
});

// node_modules/mathjax-full/js/input/tex/amscd/AmsCdMethods.js
var require_AmsCdMethods = __commonJS({
  "node_modules/mathjax-full/js/input/tex/amscd/AmsCdMethods.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    var TexParser_js_1 = __importDefault(require_TexParser());
    var BaseConfiguration_js_1 = require_BaseConfiguration();
    var MmlNode_js_1 = require_MmlNode();
    var NodeUtil_js_1 = __importDefault(require_NodeUtil());
    var AmsCdMethods = {};
    AmsCdMethods.CD = function(parser, begin) {
      parser.Push(begin);
      var item = parser.itemFactory.create("array");
      var options = parser.configuration.options.amscd;
      item.setProperties({
        minw: parser.stack.env.CD_minw || options.harrowsize,
        minh: parser.stack.env.CD_minh || options.varrowsize
      });
      item.arraydef = {
        columnalign: "center",
        columnspacing: options.colspace,
        rowspacing: options.rowspace,
        displaystyle: true
      };
      return item;
    };
    AmsCdMethods.arrow = function(parser, name) {
      var c = parser.string.charAt(parser.i);
      if (!c.match(/[><VA.|=]/)) {
        return (0, BaseConfiguration_js_1.Other)(parser, name);
      } else {
        parser.i++;
      }
      var first = parser.stack.Top();
      if (!first.isKind("array") || first.Size()) {
        AmsCdMethods.cell(parser, name);
        first = parser.stack.Top();
      }
      var top = first;
      var arrowRow = top.table.length % 2 === 1;
      var n = (top.row.length + (arrowRow ? 0 : 1)) % 2;
      while (n) {
        AmsCdMethods.cell(parser, name);
        n--;
      }
      var mml;
      var hdef = { minsize: top.getProperty("minw"), stretchy: true }, vdef = {
        minsize: top.getProperty("minh"),
        stretchy: true,
        symmetric: true,
        lspace: 0,
        rspace: 0
      };
      if (c === ".") {
      } else if (c === "|") {
        mml = parser.create("token", "mo", vdef, "∥");
      } else if (c === "=") {
        mml = parser.create("token", "mo", hdef, "=");
      } else {
        var arrow = {
          ">": "→",
          "<": "←",
          "V": "↓",
          "A": "↑"
        }[c];
        var a = parser.GetUpTo(name + c, c);
        var b = parser.GetUpTo(name + c, c);
        if (c === ">" || c === "<") {
          mml = parser.create("token", "mo", hdef, arrow);
          if (!a) {
            a = "\\kern " + top.getProperty("minw");
          }
          if (a || b) {
            var pad = { width: "+.67em", lspace: ".33em" };
            mml = parser.create("node", "munderover", [mml]);
            if (a) {
              var nodeA = new TexParser_js_1.default(a, parser.stack.env, parser.configuration).mml();
              var mpadded = parser.create("node", "mpadded", [nodeA], pad);
              NodeUtil_js_1.default.setAttribute(mpadded, "voffset", ".1em");
              NodeUtil_js_1.default.setChild(mml, mml.over, mpadded);
            }
            if (b) {
              var nodeB = new TexParser_js_1.default(b, parser.stack.env, parser.configuration).mml();
              NodeUtil_js_1.default.setChild(mml, mml.under, parser.create("node", "mpadded", [nodeB], pad));
            }
            if (parser.configuration.options.amscd.hideHorizontalLabels) {
              mml = parser.create("node", "mpadded", mml, { depth: 0, height: ".67em" });
            }
          }
        } else {
          var arrowNode = parser.create("token", "mo", vdef, arrow);
          mml = arrowNode;
          if (a || b) {
            mml = parser.create("node", "mrow");
            if (a) {
              NodeUtil_js_1.default.appendChildren(mml, [new TexParser_js_1.default("\\scriptstyle\\llap{" + a + "}", parser.stack.env, parser.configuration).mml()]);
            }
            arrowNode.texClass = MmlNode_js_1.TEXCLASS.ORD;
            NodeUtil_js_1.default.appendChildren(mml, [arrowNode]);
            if (b) {
              NodeUtil_js_1.default.appendChildren(mml, [new TexParser_js_1.default("\\scriptstyle\\rlap{" + b + "}", parser.stack.env, parser.configuration).mml()]);
            }
          }
        }
      }
      if (mml) {
        parser.Push(mml);
      }
      AmsCdMethods.cell(parser, name);
    };
    AmsCdMethods.cell = function(parser, name) {
      var top = parser.stack.Top();
      if ((top.table || []).length % 2 === 0 && (top.row || []).length === 0) {
        parser.Push(parser.create("node", "mpadded", [], { height: "8.5pt", depth: "2pt" }));
      }
      parser.Push(parser.itemFactory.create("cell").setProperties({ isEntry: true, name }));
    };
    AmsCdMethods.minCDarrowwidth = function(parser, name) {
      parser.stack.env.CD_minw = parser.GetDimen(name);
    };
    AmsCdMethods.minCDarrowheight = function(parser, name) {
      parser.stack.env.CD_minh = parser.GetDimen(name);
    };
    exports.default = AmsCdMethods;
  }
});

// node_modules/mathjax-full/js/input/tex/amscd/AmsCdMappings.js
var require_AmsCdMappings = __commonJS({
  "node_modules/mathjax-full/js/input/tex/amscd/AmsCdMappings.js"(exports) {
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
    var ParseMethods_js_1 = __importDefault(require_ParseMethods());
    var AmsCdMethods_js_1 = __importDefault(require_AmsCdMethods());
    new sm.EnvironmentMap("amscd_environment", ParseMethods_js_1.default.environment, { CD: "CD" }, AmsCdMethods_js_1.default);
    new sm.CommandMap("amscd_macros", {
      minCDarrowwidth: "minCDarrowwidth",
      minCDarrowheight: "minCDarrowheight"
    }, AmsCdMethods_js_1.default);
    new sm.MacroMap("amscd_special", { "@": "arrow" }, AmsCdMethods_js_1.default);
  }
});

// node_modules/mathjax-full/js/input/tex/amscd/AmsCdConfiguration.js
var require_AmsCdConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/amscd/AmsCdConfiguration.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.AmsCdConfiguration = void 0;
    var Configuration_js_1 = require_Configuration();
    require_AmsCdMappings();
    exports.AmsCdConfiguration = Configuration_js_1.Configuration.create("amscd", {
      handler: {
        character: ["amscd_special"],
        macro: ["amscd_macros"],
        environment: ["amscd_environment"]
      },
      options: {
        amscd: {
          colspace: "5pt",
          rowspace: "5pt",
          harrowsize: "2.75em",
          varrowsize: "1.75em",
          hideHorizontalLabels: false
        }
      }
    });
  }
});

// node_modules/mathjax-full/js/input/tex/bbox/BboxConfiguration.js
var require_BboxConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/bbox/BboxConfiguration.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.BboxConfiguration = exports.BboxMethods = void 0;
    var Configuration_js_1 = require_Configuration();
    var SymbolMap_js_1 = require_SymbolMap();
    var TexError_js_1 = __importDefault(require_TexError());
    exports.BboxMethods = {};
    exports.BboxMethods.BBox = function(parser, name) {
      var bbox = parser.GetBrackets(name, "");
      var math = parser.ParseArg(name);
      var parts = bbox.split(/,/);
      var def, background, style;
      for (var i = 0, m = parts.length; i < m; i++) {
        var part = parts[i].trim();
        var match = part.match(/^(\.\d+|\d+(\.\d*)?)(pt|em|ex|mu|px|in|cm|mm)$/);
        if (match) {
          if (def) {
            throw new TexError_js_1.default("MultipleBBoxProperty", "%1 specified twice in %2", "Padding", name);
          }
          var pad = BBoxPadding(match[1] + match[3]);
          if (pad) {
            def = {
              height: "+" + pad,
              depth: "+" + pad,
              lspace: pad,
              width: "+" + 2 * parseInt(match[1], 10) + match[3]
            };
          }
        } else if (part.match(/^([a-z0-9]+|\#[0-9a-f]{6}|\#[0-9a-f]{3})$/i)) {
          if (background) {
            throw new TexError_js_1.default("MultipleBBoxProperty", "%1 specified twice in %2", "Background", name);
          }
          background = part;
        } else if (part.match(/^[-a-z]+:/i)) {
          if (style) {
            throw new TexError_js_1.default("MultipleBBoxProperty", "%1 specified twice in %2", "Style", name);
          }
          style = BBoxStyle(part);
        } else if (part !== "") {
          throw new TexError_js_1.default("InvalidBBoxProperty", `"%1" doesn't look like a color, a padding dimension, or a style`, part);
        }
      }
      if (def) {
        math = parser.create("node", "mpadded", [math], def);
      }
      if (background || style) {
        def = {};
        if (background) {
          Object.assign(def, { mathbackground: background });
        }
        if (style) {
          Object.assign(def, { style });
        }
        math = parser.create("node", "mstyle", [math], def);
      }
      parser.Push(math);
    };
    var BBoxStyle = function(styles) {
      return styles;
    };
    var BBoxPadding = function(pad) {
      return pad;
    };
    new SymbolMap_js_1.CommandMap("bbox", { bbox: "BBox" }, exports.BboxMethods);
    exports.BboxConfiguration = Configuration_js_1.Configuration.create("bbox", { handler: { macro: ["bbox"] } });
  }
});

// node_modules/mathjax-full/js/input/tex/boldsymbol/BoldsymbolConfiguration.js
var require_BoldsymbolConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/boldsymbol/BoldsymbolConfiguration.js"(exports) {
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
    exports.BoldsymbolConfiguration = exports.rewriteBoldTokens = exports.createBoldToken = exports.BoldsymbolMethods = void 0;
    var Configuration_js_1 = require_Configuration();
    var NodeUtil_js_1 = __importDefault(require_NodeUtil());
    var TexConstants_js_1 = require_TexConstants();
    var SymbolMap_js_1 = require_SymbolMap();
    var NodeFactory_js_1 = require_NodeFactory();
    var BOLDVARIANT = {};
    BOLDVARIANT[TexConstants_js_1.TexConstant.Variant.NORMAL] = TexConstants_js_1.TexConstant.Variant.BOLD;
    BOLDVARIANT[TexConstants_js_1.TexConstant.Variant.ITALIC] = TexConstants_js_1.TexConstant.Variant.BOLDITALIC;
    BOLDVARIANT[TexConstants_js_1.TexConstant.Variant.FRAKTUR] = TexConstants_js_1.TexConstant.Variant.BOLDFRAKTUR;
    BOLDVARIANT[TexConstants_js_1.TexConstant.Variant.SCRIPT] = TexConstants_js_1.TexConstant.Variant.BOLDSCRIPT;
    BOLDVARIANT[TexConstants_js_1.TexConstant.Variant.SANSSERIF] = TexConstants_js_1.TexConstant.Variant.BOLDSANSSERIF;
    BOLDVARIANT["-tex-calligraphic"] = "-tex-bold-calligraphic";
    BOLDVARIANT["-tex-oldstyle"] = "-tex-bold-oldstyle";
    BOLDVARIANT["-tex-mathit"] = TexConstants_js_1.TexConstant.Variant.BOLDITALIC;
    exports.BoldsymbolMethods = {};
    exports.BoldsymbolMethods.Boldsymbol = function(parser, name) {
      var boldsymbol = parser.stack.env["boldsymbol"];
      parser.stack.env["boldsymbol"] = true;
      var mml = parser.ParseArg(name);
      parser.stack.env["boldsymbol"] = boldsymbol;
      parser.Push(mml);
    };
    new SymbolMap_js_1.CommandMap("boldsymbol", { boldsymbol: "Boldsymbol" }, exports.BoldsymbolMethods);
    function createBoldToken(factory, kind, def, text) {
      var token = NodeFactory_js_1.NodeFactory.createToken(factory, kind, def, text);
      if (kind !== "mtext" && factory.configuration.parser.stack.env["boldsymbol"]) {
        NodeUtil_js_1.default.setProperty(token, "fixBold", true);
        factory.configuration.addNode("fixBold", token);
      }
      return token;
    }
    exports.createBoldToken = createBoldToken;
    function rewriteBoldTokens(arg) {
      var e_1, _a;
      try {
        for (var _b = __values(arg.data.getList("fixBold")), _c = _b.next(); !_c.done; _c = _b.next()) {
          var node = _c.value;
          if (NodeUtil_js_1.default.getProperty(node, "fixBold")) {
            var variant = NodeUtil_js_1.default.getAttribute(node, "mathvariant");
            if (variant == null) {
              NodeUtil_js_1.default.setAttribute(node, "mathvariant", TexConstants_js_1.TexConstant.Variant.BOLD);
            } else {
              NodeUtil_js_1.default.setAttribute(node, "mathvariant", BOLDVARIANT[variant] || variant);
            }
            NodeUtil_js_1.default.removeProperties(node, "fixBold");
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
    }
    exports.rewriteBoldTokens = rewriteBoldTokens;
    exports.BoldsymbolConfiguration = Configuration_js_1.Configuration.create("boldsymbol", {
      handler: { macro: ["boldsymbol"] },
      nodes: { "token": createBoldToken },
      postprocessors: [rewriteBoldTokens]
    });
  }
});

// node_modules/mathjax-full/js/input/tex/braket/BraketItems.js
var require_BraketItems = __commonJS({
  "node_modules/mathjax-full/js/input/tex/braket/BraketItems.js"(exports) {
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
    exports.BraketItem = void 0;
    var StackItem_js_1 = require_StackItem();
    var MmlNode_js_1 = require_MmlNode();
    var ParseUtil_js_1 = __importDefault(require_ParseUtil());
    var BraketItem = (function(_super) {
      __extends(BraketItem2, _super);
      function BraketItem2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      Object.defineProperty(BraketItem2.prototype, "kind", {
        get: function() {
          return "braket";
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(BraketItem2.prototype, "isOpen", {
        get: function() {
          return true;
        },
        enumerable: false,
        configurable: true
      });
      BraketItem2.prototype.checkItem = function(item) {
        if (item.isKind("close")) {
          return [[this.factory.create("mml", this.toMml())], true];
        }
        if (item.isKind("mml")) {
          this.Push(item.toMml());
          if (this.getProperty("single")) {
            return [[this.toMml()], true];
          }
          return StackItem_js_1.BaseItem.fail;
        }
        return _super.prototype.checkItem.call(this, item);
      };
      BraketItem2.prototype.toMml = function() {
        var inner = _super.prototype.toMml.call(this);
        var open = this.getProperty("open");
        var close = this.getProperty("close");
        if (this.getProperty("stretchy")) {
          return ParseUtil_js_1.default.fenced(this.factory.configuration, open, inner, close);
        }
        var attrs = { fence: true, stretchy: false, symmetric: true, texClass: MmlNode_js_1.TEXCLASS.OPEN };
        var openNode = this.create("token", "mo", attrs, open);
        attrs.texClass = MmlNode_js_1.TEXCLASS.CLOSE;
        var closeNode = this.create("token", "mo", attrs, close);
        var mrow = this.create("node", "mrow", [openNode, inner, closeNode], { open, close, texClass: MmlNode_js_1.TEXCLASS.INNER });
        return mrow;
      };
      return BraketItem2;
    })(StackItem_js_1.BaseItem);
    exports.BraketItem = BraketItem;
  }
});

// node_modules/mathjax-full/js/input/tex/braket/BraketMethods.js
var require_BraketMethods = __commonJS({
  "node_modules/mathjax-full/js/input/tex/braket/BraketMethods.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    var BaseMethods_js_1 = __importDefault(require_BaseMethods());
    var MmlNode_js_1 = require_MmlNode();
    var TexError_js_1 = __importDefault(require_TexError());
    var BraketMethods = {};
    BraketMethods.Macro = BaseMethods_js_1.default.Macro;
    BraketMethods.Braket = function(parser, _name, open, close, stretchy, barmax) {
      var next = parser.GetNext();
      if (next === "") {
        throw new TexError_js_1.default("MissingArgFor", "Missing argument for %1", parser.currentCS);
      }
      var single = true;
      if (next === "{") {
        parser.i++;
        single = false;
      }
      parser.Push(parser.itemFactory.create("braket").setProperties({
        barmax,
        barcount: 0,
        open,
        close,
        stretchy,
        single
      }));
    };
    BraketMethods.Bar = function(parser, name) {
      var c = name === "|" ? "|" : "∥";
      var top = parser.stack.Top();
      if (top.kind !== "braket" || top.getProperty("barcount") >= top.getProperty("barmax")) {
        var mml = parser.create("token", "mo", { texClass: MmlNode_js_1.TEXCLASS.ORD, stretchy: false }, c);
        parser.Push(mml);
        return;
      }
      if (c === "|" && parser.GetNext() === "|") {
        parser.i++;
        c = "∥";
      }
      var stretchy = top.getProperty("stretchy");
      if (!stretchy) {
        var node_1 = parser.create("token", "mo", { stretchy: false, braketbar: true }, c);
        parser.Push(node_1);
        return;
      }
      var node = parser.create("node", "TeXAtom", [], { texClass: MmlNode_js_1.TEXCLASS.CLOSE });
      parser.Push(node);
      top.setProperty("barcount", top.getProperty("barcount") + 1);
      node = parser.create("token", "mo", { stretchy: true, braketbar: true }, c);
      parser.Push(node);
      node = parser.create("node", "TeXAtom", [], { texClass: MmlNode_js_1.TEXCLASS.OPEN });
      parser.Push(node);
    };
    exports.default = BraketMethods;
  }
});

// node_modules/mathjax-full/js/input/tex/braket/BraketMappings.js
var require_BraketMappings = __commonJS({
  "node_modules/mathjax-full/js/input/tex/braket/BraketMappings.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    var SymbolMap_js_1 = require_SymbolMap();
    var BraketMethods_js_1 = __importDefault(require_BraketMethods());
    new SymbolMap_js_1.CommandMap("Braket-macros", {
      bra: ["Macro", "{\\langle {#1} \\vert}", 1],
      ket: ["Macro", "{\\vert {#1} \\rangle}", 1],
      braket: ["Braket", "⟨", "⟩", false, Infinity],
      "set": ["Braket", "{", "}", false, 1],
      Bra: ["Macro", "{\\left\\langle {#1} \\right\\vert}", 1],
      Ket: ["Macro", "{\\left\\vert {#1} \\right\\rangle}", 1],
      Braket: ["Braket", "⟨", "⟩", true, Infinity],
      Set: ["Braket", "{", "}", true, 1],
      ketbra: ["Macro", "{\\vert {#1} \\rangle\\langle {#2} \\vert}", 2],
      Ketbra: ["Macro", "{\\left\\vert {#1} \\right\\rangle\\left\\langle {#2} \\right\\vert}", 2],
      "|": "Bar"
    }, BraketMethods_js_1.default);
    new SymbolMap_js_1.MacroMap("Braket-characters", {
      "|": "Bar"
    }, BraketMethods_js_1.default);
  }
});

// node_modules/mathjax-full/js/input/tex/braket/BraketConfiguration.js
var require_BraketConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/braket/BraketConfiguration.js"(exports) {
    "use strict";
    var _a;
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.BraketConfiguration = void 0;
    var Configuration_js_1 = require_Configuration();
    var BraketItems_js_1 = require_BraketItems();
    require_BraketMappings();
    exports.BraketConfiguration = Configuration_js_1.Configuration.create("braket", {
      handler: {
        character: ["Braket-characters"],
        macro: ["Braket-macros"]
      },
      items: (_a = {}, _a[BraketItems_js_1.BraketItem.prototype.kind] = BraketItems_js_1.BraketItem, _a)
    });
  }
});

// node_modules/mathjax-full/js/input/tex/bussproofs/BussproofsUtil.js
var require_BussproofsUtil = __commonJS({
  "node_modules/mathjax-full/js/input/tex/bussproofs/BussproofsUtil.js"(exports) {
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
    exports.clearDocument = exports.saveDocument = exports.makeBsprAttributes = exports.removeProperty = exports.getProperty = exports.setProperty = exports.balanceRules = void 0;
    var NodeUtil_js_1 = __importDefault(require_NodeUtil());
    var ParseUtil_js_1 = __importDefault(require_ParseUtil());
    var doc = null;
    var item = null;
    var getBBox = function(node) {
      item.root = node;
      var width = doc.outputJax.getBBox(item, doc).w;
      return width;
    };
    var getRule = function(node) {
      var i = 0;
      while (node && !NodeUtil_js_1.default.isType(node, "mtable")) {
        if (NodeUtil_js_1.default.isType(node, "text")) {
          return null;
        }
        if (NodeUtil_js_1.default.isType(node, "mrow")) {
          node = node.childNodes[0];
          i = 0;
          continue;
        }
        node = node.parent.childNodes[i];
        i++;
      }
      return node;
    };
    var getPremises = function(rule, direction) {
      return rule.childNodes[direction === "up" ? 1 : 0].childNodes[0].childNodes[0].childNodes[0].childNodes[0];
    };
    var getPremise = function(premises, n) {
      return premises.childNodes[n].childNodes[0].childNodes[0];
    };
    var firstPremise = function(premises) {
      return getPremise(premises, 0);
    };
    var lastPremise = function(premises) {
      return getPremise(premises, premises.childNodes.length - 1);
    };
    var getConclusion = function(rule, direction) {
      return rule.childNodes[direction === "up" ? 0 : 1].childNodes[0].childNodes[0].childNodes[0];
    };
    var getColumn = function(inf) {
      while (inf && !NodeUtil_js_1.default.isType(inf, "mtd")) {
        inf = inf.parent;
      }
      return inf;
    };
    var nextSibling = function(inf) {
      return inf.parent.childNodes[inf.parent.childNodes.indexOf(inf) + 1];
    };
    var getParentInf = function(inf) {
      while (inf && (0, exports.getProperty)(inf, "inference") == null) {
        inf = inf.parent;
      }
      return inf;
    };
    var getSpaces = function(inf, rule, right) {
      if (right === void 0) {
        right = false;
      }
      var result = 0;
      if (inf === rule) {
        return result;
      }
      if (inf !== rule.parent) {
        var children_1 = inf.childNodes;
        var index_1 = right ? children_1.length - 1 : 0;
        if (NodeUtil_js_1.default.isType(children_1[index_1], "mspace")) {
          result += getBBox(children_1[index_1]);
        }
        inf = rule.parent;
      }
      if (inf === rule) {
        return result;
      }
      var children = inf.childNodes;
      var index = right ? children.length - 1 : 0;
      if (children[index] !== rule) {
        result += getBBox(children[index]);
      }
      return result;
    };
    var adjustValue = function(inf, right) {
      if (right === void 0) {
        right = false;
      }
      var rule = getRule(inf);
      var conc = getConclusion(rule, (0, exports.getProperty)(rule, "inferenceRule"));
      var w = getSpaces(inf, rule, right);
      var x = getBBox(rule);
      var y = getBBox(conc);
      return w + (x - y) / 2;
    };
    var addSpace = function(config, inf, space, right) {
      if (right === void 0) {
        right = false;
      }
      if ((0, exports.getProperty)(inf, "inferenceRule") || (0, exports.getProperty)(inf, "labelledRule")) {
        var mrow = config.nodeFactory.create("node", "mrow");
        inf.parent.replaceChild(mrow, inf);
        mrow.setChildren([inf]);
        moveProperties(inf, mrow);
        inf = mrow;
      }
      var index = right ? inf.childNodes.length - 1 : 0;
      var mspace = inf.childNodes[index];
      if (NodeUtil_js_1.default.isType(mspace, "mspace")) {
        NodeUtil_js_1.default.setAttribute(mspace, "width", ParseUtil_js_1.default.Em(ParseUtil_js_1.default.dimen2em(NodeUtil_js_1.default.getAttribute(mspace, "width")) + space));
        return;
      }
      mspace = config.nodeFactory.create("node", "mspace", [], { width: ParseUtil_js_1.default.Em(space) });
      if (right) {
        inf.appendChild(mspace);
        return;
      }
      mspace.parent = inf;
      inf.childNodes.unshift(mspace);
    };
    var moveProperties = function(src, dest) {
      var props = ["inference", "proof", "maxAdjust", "labelledRule"];
      props.forEach(function(x) {
        var value = (0, exports.getProperty)(src, x);
        if (value != null) {
          (0, exports.setProperty)(dest, x, value);
          (0, exports.removeProperty)(src, x);
        }
      });
    };
    var adjustSequents = function(config) {
      var sequents = config.nodeLists["sequent"];
      if (!sequents) {
        return;
      }
      for (var i = sequents.length - 1, seq = void 0; seq = sequents[i]; i--) {
        if ((0, exports.getProperty)(seq, "sequentProcessed")) {
          (0, exports.removeProperty)(seq, "sequentProcessed");
          continue;
        }
        var collect = [];
        var inf = getParentInf(seq);
        if ((0, exports.getProperty)(inf, "inference") !== 1) {
          continue;
        }
        collect.push(seq);
        while ((0, exports.getProperty)(inf, "inference") === 1) {
          inf = getRule(inf);
          var premise = firstPremise(getPremises(inf, (0, exports.getProperty)(inf, "inferenceRule")));
          var sequent = (0, exports.getProperty)(premise, "inferenceRule") ? getConclusion(premise, (0, exports.getProperty)(premise, "inferenceRule")) : premise;
          if ((0, exports.getProperty)(sequent, "sequent")) {
            seq = sequent.childNodes[0];
            collect.push(seq);
            (0, exports.setProperty)(seq, "sequentProcessed", true);
          }
          inf = premise;
        }
        adjustSequentPairwise(config, collect);
      }
    };
    var addSequentSpace = function(config, sequent, position, direction, width) {
      var mspace = config.nodeFactory.create("node", "mspace", [], { width: ParseUtil_js_1.default.Em(width) });
      if (direction === "left") {
        var row = sequent.childNodes[position].childNodes[0];
        mspace.parent = row;
        row.childNodes.unshift(mspace);
      } else {
        sequent.childNodes[position].appendChild(mspace);
      }
      (0, exports.setProperty)(sequent.parent, "sequentAdjust_" + direction, width);
    };
    var adjustSequentPairwise = function(config, sequents) {
      var top = sequents.pop();
      while (sequents.length) {
        var bottom = sequents.pop();
        var _a2 = __read(compareSequents(top, bottom), 2), left = _a2[0], right = _a2[1];
        if ((0, exports.getProperty)(top.parent, "axiom")) {
          addSequentSpace(config, left < 0 ? top : bottom, 0, "left", Math.abs(left));
          addSequentSpace(config, right < 0 ? top : bottom, 2, "right", Math.abs(right));
        }
        top = bottom;
      }
    };
    var compareSequents = function(top, bottom) {
      var tr = getBBox(top.childNodes[2]);
      var br = getBBox(bottom.childNodes[2]);
      var tl = getBBox(top.childNodes[0]);
      var bl = getBBox(bottom.childNodes[0]);
      var dl = tl - bl;
      var dr = tr - br;
      return [dl, dr];
    };
    var balanceRules = function(arg) {
      var e_1, _a2;
      item = new arg.document.options.MathItem("", null, arg.math.display);
      var config = arg.data;
      adjustSequents(config);
      var inferences = config.nodeLists["inference"] || [];
      try {
        for (var inferences_1 = __values(inferences), inferences_1_1 = inferences_1.next(); !inferences_1_1.done; inferences_1_1 = inferences_1.next()) {
          var inf = inferences_1_1.value;
          var isProof = (0, exports.getProperty)(inf, "proof");
          var rule = getRule(inf);
          var premises = getPremises(rule, (0, exports.getProperty)(rule, "inferenceRule"));
          var premiseF = firstPremise(premises);
          if ((0, exports.getProperty)(premiseF, "inference")) {
            var adjust_1 = adjustValue(premiseF);
            if (adjust_1) {
              addSpace(config, premiseF, -adjust_1);
              var w_1 = getSpaces(inf, rule, false);
              addSpace(config, inf, adjust_1 - w_1);
            }
          }
          var premiseL = lastPremise(premises);
          if ((0, exports.getProperty)(premiseL, "inference") == null) {
            continue;
          }
          var adjust = adjustValue(premiseL, true);
          addSpace(config, premiseL, -adjust, true);
          var w = getSpaces(inf, rule, true);
          var maxAdjust = (0, exports.getProperty)(inf, "maxAdjust");
          if (maxAdjust != null) {
            adjust = Math.max(adjust, maxAdjust);
          }
          var column = void 0;
          if (isProof || !(column = getColumn(inf))) {
            addSpace(config, (0, exports.getProperty)(inf, "proof") ? inf : inf.parent, adjust - w, true);
            continue;
          }
          var sibling = nextSibling(column);
          if (sibling) {
            var pos = config.nodeFactory.create("node", "mspace", [], { width: adjust - w + "em" });
            sibling.appendChild(pos);
            inf.removeProperty("maxAdjust");
            continue;
          }
          var parentRule = getParentInf(column);
          if (!parentRule) {
            continue;
          }
          adjust = (0, exports.getProperty)(parentRule, "maxAdjust") ? Math.max((0, exports.getProperty)(parentRule, "maxAdjust"), adjust) : adjust;
          (0, exports.setProperty)(parentRule, "maxAdjust", adjust);
        }
      } catch (e_1_1) {
        e_1 = { error: e_1_1 };
      } finally {
        try {
          if (inferences_1_1 && !inferences_1_1.done && (_a2 = inferences_1.return)) _a2.call(inferences_1);
        } finally {
          if (e_1) throw e_1.error;
        }
      }
    };
    exports.balanceRules = balanceRules;
    var property_prefix = "bspr_";
    var blacklistedProperties = (_a = {}, _a[property_prefix + "maxAdjust"] = true, _a);
    var setProperty = function(node, property, value) {
      NodeUtil_js_1.default.setProperty(node, property_prefix + property, value);
    };
    exports.setProperty = setProperty;
    var getProperty = function(node, property) {
      return NodeUtil_js_1.default.getProperty(node, property_prefix + property);
    };
    exports.getProperty = getProperty;
    var removeProperty = function(node, property) {
      node.removeProperty(property_prefix + property);
    };
    exports.removeProperty = removeProperty;
    var makeBsprAttributes = function(arg) {
      arg.data.root.walkTree(function(mml, _data) {
        var attr = [];
        mml.getPropertyNames().forEach(function(x) {
          if (!blacklistedProperties[x] && x.match(RegExp("^" + property_prefix))) {
            attr.push(x + ":" + mml.getProperty(x));
          }
        });
        if (attr.length) {
          NodeUtil_js_1.default.setAttribute(mml, "semantics", attr.join(";"));
        }
      });
    };
    exports.makeBsprAttributes = makeBsprAttributes;
    var saveDocument = function(arg) {
      doc = arg.document;
      if (!("getBBox" in doc.outputJax)) {
        throw Error("The bussproofs extension requires an output jax with a getBBox() method");
      }
    };
    exports.saveDocument = saveDocument;
    var clearDocument = function(_arg) {
      doc = null;
    };
    exports.clearDocument = clearDocument;
  }
});

// node_modules/mathjax-full/js/input/tex/bussproofs/BussproofsItems.js
var require_BussproofsItems = __commonJS({
  "node_modules/mathjax-full/js/input/tex/bussproofs/BussproofsItems.js"(exports) {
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
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ProofTreeItem = void 0;
    var TexError_js_1 = __importDefault(require_TexError());
    var StackItem_js_1 = require_StackItem();
    var Stack_js_1 = __importDefault(require_Stack());
    var BussproofsUtil = __importStar(require_BussproofsUtil());
    var ProofTreeItem = (function(_super) {
      __extends(ProofTreeItem2, _super);
      function ProofTreeItem2() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.leftLabel = null;
        _this.rigthLabel = null;
        _this.innerStack = new Stack_js_1.default(_this.factory, {}, true);
        return _this;
      }
      Object.defineProperty(ProofTreeItem2.prototype, "kind", {
        get: function() {
          return "proofTree";
        },
        enumerable: false,
        configurable: true
      });
      ProofTreeItem2.prototype.checkItem = function(item) {
        if (item.isKind("end") && item.getName() === "prooftree") {
          var node = this.toMml();
          BussproofsUtil.setProperty(node, "proof", true);
          return [[this.factory.create("mml", node), item], true];
        }
        if (item.isKind("stop")) {
          throw new TexError_js_1.default("EnvMissingEnd", "Missing \\end{%1}", this.getName());
        }
        this.innerStack.Push(item);
        return StackItem_js_1.BaseItem.fail;
      };
      ProofTreeItem2.prototype.toMml = function() {
        var tree = _super.prototype.toMml.call(this);
        var start = this.innerStack.Top();
        if (start.isKind("start") && !start.Size()) {
          return tree;
        }
        this.innerStack.Push(this.factory.create("stop"));
        var prefix = this.innerStack.Top().toMml();
        return this.create("node", "mrow", [prefix, tree], {});
      };
      return ProofTreeItem2;
    })(StackItem_js_1.BaseItem);
    exports.ProofTreeItem = ProofTreeItem;
  }
});

// node_modules/mathjax-full/js/input/tex/bussproofs/BussproofsMethods.js
var require_BussproofsMethods = __commonJS({
  "node_modules/mathjax-full/js/input/tex/bussproofs/BussproofsMethods.js"(exports) {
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
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    var TexError_js_1 = __importDefault(require_TexError());
    var TexParser_js_1 = __importDefault(require_TexParser());
    var ParseUtil_js_1 = __importDefault(require_ParseUtil());
    var BussproofsUtil = __importStar(require_BussproofsUtil());
    var BussproofsMethods = {};
    BussproofsMethods.Prooftree = function(parser, begin) {
      parser.Push(begin);
      var newItem = parser.itemFactory.create("proofTree").setProperties({
        name: begin.getName(),
        line: "solid",
        currentLine: "solid",
        rootAtTop: false
      });
      return newItem;
    };
    BussproofsMethods.Axiom = function(parser, name) {
      var top = parser.stack.Top();
      if (top.kind !== "proofTree") {
        throw new TexError_js_1.default("IllegalProofCommand", "Proof commands only allowed in prooftree environment.");
      }
      var content = paddedContent(parser, parser.GetArgument(name));
      BussproofsUtil.setProperty(content, "axiom", true);
      top.Push(content);
    };
    var paddedContent = function(parser, content) {
      var nodes = ParseUtil_js_1.default.internalMath(parser, ParseUtil_js_1.default.trimSpaces(content), 0);
      if (!nodes[0].childNodes[0].childNodes.length) {
        return parser.create("node", "mrow", []);
      }
      var lpad = parser.create("node", "mspace", [], { width: ".5ex" });
      var rpad = parser.create("node", "mspace", [], { width: ".5ex" });
      return parser.create("node", "mrow", __spreadArray(__spreadArray([lpad], __read(nodes), false), [rpad], false));
    };
    BussproofsMethods.Inference = function(parser, name, n) {
      var top = parser.stack.Top();
      if (top.kind !== "proofTree") {
        throw new TexError_js_1.default("IllegalProofCommand", "Proof commands only allowed in prooftree environment.");
      }
      if (top.Size() < n) {
        throw new TexError_js_1.default("BadProofTree", "Proof tree badly specified.");
      }
      var rootAtTop = top.getProperty("rootAtTop");
      var childCount = n === 1 && !top.Peek()[0].childNodes.length ? 0 : n;
      var children = [];
      do {
        if (children.length) {
          children.unshift(parser.create("node", "mtd", [], {}));
        }
        children.unshift(parser.create("node", "mtd", [top.Pop()], { "rowalign": rootAtTop ? "top" : "bottom" }));
        n--;
      } while (n > 0);
      var row = parser.create("node", "mtr", children, {});
      var table = parser.create("node", "mtable", [row], { framespacing: "0 0" });
      var conclusion = paddedContent(parser, parser.GetArgument(name));
      var style = top.getProperty("currentLine");
      if (style !== top.getProperty("line")) {
        top.setProperty("currentLine", top.getProperty("line"));
      }
      var rule = createRule(parser, table, [conclusion], top.getProperty("left"), top.getProperty("right"), style, rootAtTop);
      top.setProperty("left", null);
      top.setProperty("right", null);
      BussproofsUtil.setProperty(rule, "inference", childCount);
      parser.configuration.addNode("inference", rule);
      top.Push(rule);
    };
    function createRule(parser, premise, conclusions, left, right, style, rootAtTop) {
      var upper = parser.create("node", "mtr", [parser.create("node", "mtd", [premise], {})], {});
      var lower = parser.create("node", "mtr", [parser.create("node", "mtd", conclusions, {})], {});
      var rule = parser.create("node", "mtable", rootAtTop ? [lower, upper] : [upper, lower], { align: "top 2", rowlines: style, framespacing: "0 0" });
      BussproofsUtil.setProperty(rule, "inferenceRule", rootAtTop ? "up" : "down");
      var leftLabel, rightLabel;
      if (left) {
        leftLabel = parser.create("node", "mpadded", [left], { height: "+.5em", width: "+.5em", voffset: "-.15em" });
        BussproofsUtil.setProperty(leftLabel, "prooflabel", "left");
      }
      if (right) {
        rightLabel = parser.create("node", "mpadded", [right], { height: "+.5em", width: "+.5em", voffset: "-.15em" });
        BussproofsUtil.setProperty(rightLabel, "prooflabel", "right");
      }
      var children, label;
      if (left && right) {
        children = [leftLabel, rule, rightLabel];
        label = "both";
      } else if (left) {
        children = [leftLabel, rule];
        label = "left";
      } else if (right) {
        children = [rule, rightLabel];
        label = "right";
      } else {
        return rule;
      }
      rule = parser.create("node", "mrow", children);
      BussproofsUtil.setProperty(rule, "labelledRule", label);
      return rule;
    }
    BussproofsMethods.Label = function(parser, name, side) {
      var top = parser.stack.Top();
      if (top.kind !== "proofTree") {
        throw new TexError_js_1.default("IllegalProofCommand", "Proof commands only allowed in prooftree environment.");
      }
      var content = ParseUtil_js_1.default.internalMath(parser, parser.GetArgument(name), 0);
      var label = content.length > 1 ? parser.create("node", "mrow", content, {}) : content[0];
      top.setProperty(side, label);
    };
    BussproofsMethods.SetLine = function(parser, _name, style, always) {
      var top = parser.stack.Top();
      if (top.kind !== "proofTree") {
        throw new TexError_js_1.default("IllegalProofCommand", "Proof commands only allowed in prooftree environment.");
      }
      top.setProperty("currentLine", style);
      if (always) {
        top.setProperty("line", style);
      }
    };
    BussproofsMethods.RootAtTop = function(parser, _name, where) {
      var top = parser.stack.Top();
      if (top.kind !== "proofTree") {
        throw new TexError_js_1.default("IllegalProofCommand", "Proof commands only allowed in prooftree environment.");
      }
      top.setProperty("rootAtTop", where);
    };
    BussproofsMethods.AxiomF = function(parser, name) {
      var top = parser.stack.Top();
      if (top.kind !== "proofTree") {
        throw new TexError_js_1.default("IllegalProofCommand", "Proof commands only allowed in prooftree environment.");
      }
      var line = parseFCenterLine(parser, name);
      BussproofsUtil.setProperty(line, "axiom", true);
      top.Push(line);
    };
    function parseFCenterLine(parser, name) {
      var dollar = parser.GetNext();
      if (dollar !== "$") {
        throw new TexError_js_1.default("IllegalUseOfCommand", "Use of %1 does not match it's definition.", name);
      }
      parser.i++;
      var axiom = parser.GetUpTo(name, "$");
      if (axiom.indexOf("\\fCenter") === -1) {
        throw new TexError_js_1.default("IllegalUseOfCommand", "Missing \\fCenter in %1.", name);
      }
      var _a = __read(axiom.split("\\fCenter"), 2), prem = _a[0], conc = _a[1];
      var premise = new TexParser_js_1.default(prem, parser.stack.env, parser.configuration).mml();
      var conclusion = new TexParser_js_1.default(conc, parser.stack.env, parser.configuration).mml();
      var fcenter = new TexParser_js_1.default("\\fCenter", parser.stack.env, parser.configuration).mml();
      var left = parser.create("node", "mtd", [premise], {});
      var middle = parser.create("node", "mtd", [fcenter], {});
      var right = parser.create("node", "mtd", [conclusion], {});
      var row = parser.create("node", "mtr", [left, middle, right], {});
      var table = parser.create("node", "mtable", [row], { columnspacing: ".5ex", columnalign: "center 2" });
      BussproofsUtil.setProperty(table, "sequent", true);
      parser.configuration.addNode("sequent", row);
      return table;
    }
    BussproofsMethods.FCenter = function(_parser, _name) {
    };
    BussproofsMethods.InferenceF = function(parser, name, n) {
      var top = parser.stack.Top();
      if (top.kind !== "proofTree") {
        throw new TexError_js_1.default("IllegalProofCommand", "Proof commands only allowed in prooftree environment.");
      }
      if (top.Size() < n) {
        throw new TexError_js_1.default("BadProofTree", "Proof tree badly specified.");
      }
      var rootAtTop = top.getProperty("rootAtTop");
      var childCount = n === 1 && !top.Peek()[0].childNodes.length ? 0 : n;
      var children = [];
      do {
        if (children.length) {
          children.unshift(parser.create("node", "mtd", [], {}));
        }
        children.unshift(parser.create("node", "mtd", [top.Pop()], { "rowalign": rootAtTop ? "top" : "bottom" }));
        n--;
      } while (n > 0);
      var row = parser.create("node", "mtr", children, {});
      var table = parser.create("node", "mtable", [row], { framespacing: "0 0" });
      var conclusion = parseFCenterLine(parser, name);
      var style = top.getProperty("currentLine");
      if (style !== top.getProperty("line")) {
        top.setProperty("currentLine", top.getProperty("line"));
      }
      var rule = createRule(parser, table, [conclusion], top.getProperty("left"), top.getProperty("right"), style, rootAtTop);
      top.setProperty("left", null);
      top.setProperty("right", null);
      BussproofsUtil.setProperty(rule, "inference", childCount);
      parser.configuration.addNode("inference", rule);
      top.Push(rule);
    };
    exports.default = BussproofsMethods;
  }
});

// node_modules/mathjax-full/js/input/tex/bussproofs/BussproofsMappings.js
var require_BussproofsMappings = __commonJS({
  "node_modules/mathjax-full/js/input/tex/bussproofs/BussproofsMappings.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    var BussproofsMethods_js_1 = __importDefault(require_BussproofsMethods());
    var ParseMethods_js_1 = __importDefault(require_ParseMethods());
    var SymbolMap_js_1 = require_SymbolMap();
    new SymbolMap_js_1.CommandMap("Bussproofs-macros", {
      AxiomC: "Axiom",
      UnaryInfC: ["Inference", 1],
      BinaryInfC: ["Inference", 2],
      TrinaryInfC: ["Inference", 3],
      QuaternaryInfC: ["Inference", 4],
      QuinaryInfC: ["Inference", 5],
      RightLabel: ["Label", "right"],
      LeftLabel: ["Label", "left"],
      AXC: "Axiom",
      UIC: ["Inference", 1],
      BIC: ["Inference", 2],
      TIC: ["Inference", 3],
      RL: ["Label", "right"],
      LL: ["Label", "left"],
      noLine: ["SetLine", "none", false],
      singleLine: ["SetLine", "solid", false],
      solidLine: ["SetLine", "solid", false],
      dashedLine: ["SetLine", "dashed", false],
      alwaysNoLine: ["SetLine", "none", true],
      alwaysSingleLine: ["SetLine", "solid", true],
      alwaysSolidLine: ["SetLine", "solid", true],
      alwaysDashedLine: ["SetLine", "dashed", true],
      rootAtTop: ["RootAtTop", true],
      alwaysRootAtTop: ["RootAtTop", true],
      rootAtBottom: ["RootAtTop", false],
      alwaysRootAtBottom: ["RootAtTop", false],
      fCenter: "FCenter",
      Axiom: "AxiomF",
      UnaryInf: ["InferenceF", 1],
      BinaryInf: ["InferenceF", 2],
      TrinaryInf: ["InferenceF", 3],
      QuaternaryInf: ["InferenceF", 4],
      QuinaryInf: ["InferenceF", 5]
    }, BussproofsMethods_js_1.default);
    new SymbolMap_js_1.EnvironmentMap("Bussproofs-environments", ParseMethods_js_1.default.environment, {
      prooftree: ["Prooftree", null, false]
    }, BussproofsMethods_js_1.default);
  }
});

// node_modules/mathjax-full/js/input/tex/bussproofs/BussproofsConfiguration.js
var require_BussproofsConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/bussproofs/BussproofsConfiguration.js"(exports) {
    "use strict";
    var _a;
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.BussproofsConfiguration = void 0;
    var Configuration_js_1 = require_Configuration();
    var BussproofsItems_js_1 = require_BussproofsItems();
    var BussproofsUtil_js_1 = require_BussproofsUtil();
    require_BussproofsMappings();
    exports.BussproofsConfiguration = Configuration_js_1.Configuration.create("bussproofs", {
      handler: {
        macro: ["Bussproofs-macros"],
        environment: ["Bussproofs-environments"]
      },
      items: (_a = {}, _a[BussproofsItems_js_1.ProofTreeItem.prototype.kind] = BussproofsItems_js_1.ProofTreeItem, _a),
      preprocessors: [
        [BussproofsUtil_js_1.saveDocument, 1]
      ],
      postprocessors: [
        [BussproofsUtil_js_1.clearDocument, 3],
        [BussproofsUtil_js_1.makeBsprAttributes, 2],
        [BussproofsUtil_js_1.balanceRules, 1]
      ]
    });
  }
});

// node_modules/mathjax-full/js/input/tex/enclose/EncloseConfiguration.js
var require_EncloseConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/enclose/EncloseConfiguration.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.EncloseConfiguration = exports.EncloseMethods = exports.ENCLOSE_OPTIONS = void 0;
    var Configuration_js_1 = require_Configuration();
    var SymbolMap_js_1 = require_SymbolMap();
    var ParseUtil_js_1 = __importDefault(require_ParseUtil());
    exports.ENCLOSE_OPTIONS = {
      "data-arrowhead": 1,
      color: 1,
      mathcolor: 1,
      background: 1,
      mathbackground: 1,
      "data-padding": 1,
      "data-thickness": 1
    };
    exports.EncloseMethods = {};
    exports.EncloseMethods.Enclose = function(parser, name) {
      var notation = parser.GetArgument(name).replace(/,/g, " ");
      var attr = parser.GetBrackets(name, "");
      var math = parser.ParseArg(name);
      var def = ParseUtil_js_1.default.keyvalOptions(attr, exports.ENCLOSE_OPTIONS);
      def.notation = notation;
      parser.Push(parser.create("node", "menclose", [math], def));
    };
    new SymbolMap_js_1.CommandMap("enclose", { enclose: "Enclose" }, exports.EncloseMethods);
    exports.EncloseConfiguration = Configuration_js_1.Configuration.create("enclose", { handler: { macro: ["enclose"] } });
  }
});

// node_modules/mathjax-full/js/input/tex/cancel/CancelConfiguration.js
var require_CancelConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/cancel/CancelConfiguration.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CancelConfiguration = exports.CancelMethods = void 0;
    var Configuration_js_1 = require_Configuration();
    var TexConstants_js_1 = require_TexConstants();
    var SymbolMap_js_1 = require_SymbolMap();
    var ParseUtil_js_1 = __importDefault(require_ParseUtil());
    var EncloseConfiguration_js_1 = require_EncloseConfiguration();
    exports.CancelMethods = {};
    exports.CancelMethods.Cancel = function(parser, name, notation) {
      var attr = parser.GetBrackets(name, "");
      var math = parser.ParseArg(name);
      var def = ParseUtil_js_1.default.keyvalOptions(attr, EncloseConfiguration_js_1.ENCLOSE_OPTIONS);
      def["notation"] = notation;
      parser.Push(parser.create("node", "menclose", [math], def));
    };
    exports.CancelMethods.CancelTo = function(parser, name) {
      var attr = parser.GetBrackets(name, "");
      var value = parser.ParseArg(name);
      var math = parser.ParseArg(name);
      var def = ParseUtil_js_1.default.keyvalOptions(attr, EncloseConfiguration_js_1.ENCLOSE_OPTIONS);
      def["notation"] = [
        TexConstants_js_1.TexConstant.Notation.UPDIAGONALSTRIKE,
        TexConstants_js_1.TexConstant.Notation.UPDIAGONALARROW,
        TexConstants_js_1.TexConstant.Notation.NORTHEASTARROW
      ].join(" ");
      value = parser.create("node", "mpadded", [value], { depth: "-.1em", height: "+.1em", voffset: ".1em" });
      parser.Push(parser.create("node", "msup", [parser.create("node", "menclose", [math], def), value]));
    };
    new SymbolMap_js_1.CommandMap("cancel", {
      cancel: ["Cancel", TexConstants_js_1.TexConstant.Notation.UPDIAGONALSTRIKE],
      bcancel: ["Cancel", TexConstants_js_1.TexConstant.Notation.DOWNDIAGONALSTRIKE],
      xcancel: ["Cancel", TexConstants_js_1.TexConstant.Notation.UPDIAGONALSTRIKE + " " + TexConstants_js_1.TexConstant.Notation.DOWNDIAGONALSTRIKE],
      cancelto: "CancelTo"
    }, exports.CancelMethods);
    exports.CancelConfiguration = Configuration_js_1.Configuration.create("cancel", { handler: { macro: ["cancel"] } });
  }
});

// node_modules/mathjax-full/js/input/tex/empheq/EmpheqUtil.js
var require_EmpheqUtil = __commonJS({
  "node_modules/mathjax-full/js/input/tex/empheq/EmpheqUtil.js"(exports) {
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
    exports.EmpheqUtil = void 0;
    var ParseUtil_js_1 = __importDefault(require_ParseUtil());
    var TexParser_js_1 = __importDefault(require_TexParser());
    exports.EmpheqUtil = {
      environment: function(parser, env, func, args) {
        var name = args[0];
        var item = parser.itemFactory.create(name + "-begin").setProperties({ name: env, end: name });
        parser.Push(func.apply(void 0, __spreadArray([parser, item], __read(args.slice(1)), false)));
      },
      splitOptions: function(text, allowed) {
        if (allowed === void 0) {
          allowed = null;
        }
        return ParseUtil_js_1.default.keyvalOptions(text, allowed, true);
      },
      columnCount: function(table) {
        var e_1, _a;
        var m = 0;
        try {
          for (var _b = __values(table.childNodes), _c = _b.next(); !_c.done; _c = _b.next()) {
            var row = _c.value;
            var n = row.childNodes.length - (row.isKind("mlabeledtr") ? 1 : 0);
            if (n > m)
              m = n;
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
        return m;
      },
      cellBlock: function(tex, table, parser, env) {
        var e_2, _a;
        var mpadded = parser.create("node", "mpadded", [], { height: 0, depth: 0, voffset: "-1height" });
        var result = new TexParser_js_1.default(tex, parser.stack.env, parser.configuration);
        var mml = result.mml();
        if (env && result.configuration.tags.label) {
          result.configuration.tags.currentTag.env = env;
          result.configuration.tags.getTag(true);
        }
        try {
          for (var _b = __values(mml.isInferred ? mml.childNodes : [mml]), _c = _b.next(); !_c.done; _c = _b.next()) {
            var child = _c.value;
            mpadded.appendChild(child);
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
        mpadded.appendChild(parser.create("node", "mphantom", [
          parser.create("node", "mpadded", [table], { width: 0 })
        ]));
        return mpadded;
      },
      topRowTable: function(original, parser) {
        var table = ParseUtil_js_1.default.copyNode(original, parser);
        table.setChildren(table.childNodes.slice(0, 1));
        table.attributes.set("align", "baseline 1");
        return original.factory.create("mphantom", {}, [parser.create("node", "mpadded", [table], { width: 0 })]);
      },
      rowspanCell: function(mtd, tex, table, parser, env) {
        mtd.appendChild(parser.create("node", "mpadded", [
          this.cellBlock(tex, ParseUtil_js_1.default.copyNode(table, parser), parser, env),
          this.topRowTable(table, parser)
        ], { height: 0, depth: 0, voffset: "height" }));
      },
      left: function(table, original, left, parser, env) {
        var e_3, _a;
        if (env === void 0) {
          env = "";
        }
        table.attributes.set("columnalign", "right " + (table.attributes.get("columnalign") || ""));
        table.attributes.set("columnspacing", "0em " + (table.attributes.get("columnspacing") || ""));
        var mtd;
        try {
          for (var _b = __values(table.childNodes.slice(0).reverse()), _c = _b.next(); !_c.done; _c = _b.next()) {
            var row = _c.value;
            mtd = parser.create("node", "mtd");
            row.childNodes.unshift(mtd);
            mtd.parent = row;
            if (row.isKind("mlabeledtr")) {
              row.childNodes[0] = row.childNodes[1];
              row.childNodes[1] = mtd;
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
        this.rowspanCell(mtd, left, original, parser, env);
      },
      right: function(table, original, right, parser, env) {
        if (env === void 0) {
          env = "";
        }
        if (table.childNodes.length === 0) {
          table.appendChild(parser.create("node", "mtr"));
        }
        var m = exports.EmpheqUtil.columnCount(table);
        var row = table.childNodes[0];
        while (row.childNodes.length < m)
          row.appendChild(parser.create("node", "mtd"));
        var mtd = row.appendChild(parser.create("node", "mtd"));
        exports.EmpheqUtil.rowspanCell(mtd, right, original, parser, env);
        table.attributes.set("columnalign", (table.attributes.get("columnalign") || "").split(/ /).slice(0, m).join(" ") + " left");
        table.attributes.set("columnspacing", (table.attributes.get("columnspacing") || "").split(/ /).slice(0, m - 1).join(" ") + " 0em");
      },
      adjustTable: function(empheq, parser) {
        var left = empheq.getProperty("left");
        var right = empheq.getProperty("right");
        if (left || right) {
          var table = empheq.Last;
          var original = ParseUtil_js_1.default.copyNode(table, parser);
          if (left)
            this.left(table, original, left, parser);
          if (right)
            this.right(table, original, right, parser);
        }
      },
      allowEnv: {
        equation: true,
        align: true,
        gather: true,
        flalign: true,
        alignat: true,
        multline: true
      },
      checkEnv: function(env) {
        return this.allowEnv.hasOwnProperty(env.replace(/\*$/, "")) || false;
      }
    };
  }
});

// node_modules/mathjax-full/js/input/tex/cases/CasesConfiguration.js
var require_CasesConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/cases/CasesConfiguration.js"(exports) {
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
    var _a;
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CasesConfiguration = exports.CasesMethods = exports.CasesTags = exports.CasesBeginItem = void 0;
    var Configuration_js_1 = require_Configuration();
    var SymbolMap_js_1 = require_SymbolMap();
    var ParseUtil_js_1 = __importDefault(require_ParseUtil());
    var BaseMethods_js_1 = __importDefault(require_BaseMethods());
    var TexError_js_1 = __importDefault(require_TexError());
    var BaseItems_js_1 = require_BaseItems();
    var AmsConfiguration_js_1 = require_AmsConfiguration();
    var EmpheqUtil_js_1 = require_EmpheqUtil();
    var CasesBeginItem = (function(_super) {
      __extends(CasesBeginItem2, _super);
      function CasesBeginItem2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      Object.defineProperty(CasesBeginItem2.prototype, "kind", {
        get: function() {
          return "cases-begin";
        },
        enumerable: false,
        configurable: true
      });
      CasesBeginItem2.prototype.checkItem = function(item) {
        if (item.isKind("end") && item.getName() === this.getName()) {
          if (this.getProperty("end")) {
            this.setProperty("end", false);
            return [[], true];
          }
        }
        return _super.prototype.checkItem.call(this, item);
      };
      return CasesBeginItem2;
    })(BaseItems_js_1.BeginItem);
    exports.CasesBeginItem = CasesBeginItem;
    var CasesTags = (function(_super) {
      __extends(CasesTags2, _super);
      function CasesTags2() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.subcounter = 0;
        return _this;
      }
      CasesTags2.prototype.start = function(env, taggable, defaultTags) {
        this.subcounter = 0;
        _super.prototype.start.call(this, env, taggable, defaultTags);
      };
      CasesTags2.prototype.autoTag = function() {
        if (this.currentTag.tag != null)
          return;
        if (this.currentTag.env === "subnumcases") {
          if (this.subcounter === 0)
            this.counter++;
          this.subcounter++;
          this.tag(this.formatNumber(this.counter, this.subcounter), false);
        } else {
          if (this.subcounter === 0 || this.currentTag.env !== "numcases-left")
            this.counter++;
          this.tag(this.formatNumber(this.counter), false);
        }
      };
      CasesTags2.prototype.formatNumber = function(n, m) {
        if (m === void 0) {
          m = null;
        }
        return n.toString() + (m === null ? "" : String.fromCharCode(96 + m));
      };
      return CasesTags2;
    })(AmsConfiguration_js_1.AmsTags);
    exports.CasesTags = CasesTags;
    exports.CasesMethods = {
      NumCases: function(parser, begin) {
        if (parser.stack.env.closing === begin.getName()) {
          delete parser.stack.env.closing;
          parser.Push(parser.itemFactory.create("end").setProperty("name", begin.getName()));
          var cases = parser.stack.Top();
          var table = cases.Last;
          var original = ParseUtil_js_1.default.copyNode(table, parser);
          var left = cases.getProperty("left");
          EmpheqUtil_js_1.EmpheqUtil.left(table, original, left + "\\empheqlbrace\\,", parser, "numcases-left");
          parser.Push(parser.itemFactory.create("end").setProperty("name", begin.getName()));
          return null;
        } else {
          var left = parser.GetArgument("\\begin{" + begin.getName() + "}");
          begin.setProperty("left", left);
          var array = BaseMethods_js_1.default.EqnArray(parser, begin, true, true, "ll");
          array.arraydef.displaystyle = false;
          array.arraydef.rowspacing = ".2em";
          array.setProperty("numCases", true);
          parser.Push(begin);
          return array;
        }
      },
      Entry: function(parser, name) {
        if (!parser.stack.Top().getProperty("numCases")) {
          return BaseMethods_js_1.default.Entry(parser, name);
        }
        parser.Push(parser.itemFactory.create("cell").setProperties({ isEntry: true, name }));
        var tex = parser.string;
        var braces = 0, i = parser.i, m = tex.length;
        while (i < m) {
          var c = tex.charAt(i);
          if (c === "{") {
            braces++;
            i++;
          } else if (c === "}") {
            if (braces === 0) {
              break;
            } else {
              braces--;
              i++;
            }
          } else if (c === "&" && braces === 0) {
            throw new TexError_js_1.default("ExtraCasesAlignTab", "Extra alignment tab in text for numcase environment");
          } else if (c === "\\" && braces === 0) {
            var cs = (tex.slice(i + 1).match(/^[a-z]+|./i) || [])[0];
            if (cs === "\\" || cs === "cr" || cs === "end" || cs === "label") {
              break;
            } else {
              i += cs.length;
            }
          } else {
            i++;
          }
        }
        var text = tex.substr(parser.i, i - parser.i).replace(/^\s*/, "");
        parser.PushAll(ParseUtil_js_1.default.internalMath(parser, text, 0));
        parser.i = i;
      }
    };
    new SymbolMap_js_1.EnvironmentMap("cases-env", EmpheqUtil_js_1.EmpheqUtil.environment, {
      numcases: ["NumCases", "cases"],
      subnumcases: ["NumCases", "cases"]
    }, exports.CasesMethods);
    new SymbolMap_js_1.MacroMap("cases-macros", {
      "&": "Entry"
    }, exports.CasesMethods);
    exports.CasesConfiguration = Configuration_js_1.Configuration.create("cases", {
      handler: {
        environment: ["cases-env"],
        character: ["cases-macros"]
      },
      items: (_a = {}, _a[CasesBeginItem.prototype.kind] = CasesBeginItem, _a),
      tags: { "cases": CasesTags }
    });
  }
});

// node_modules/mathjax-full/js/input/tex/centernot/CenternotConfiguration.js
var require_CenternotConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/centernot/CenternotConfiguration.js"(exports) {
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
    exports.CenternotConfiguration = exports.filterCenterOver = void 0;
    var Configuration_js_1 = require_Configuration();
    var TexParser_js_1 = __importDefault(require_TexParser());
    var NodeUtil_js_1 = __importDefault(require_NodeUtil());
    var SymbolMap_js_1 = require_SymbolMap();
    var BaseMethods_js_1 = __importDefault(require_BaseMethods());
    new SymbolMap_js_1.CommandMap("centernot", {
      centerOver: "CenterOver",
      centernot: ["Macro", "\\centerOver{#1}{{⧸}}", 1]
    }, {
      CenterOver: function(parser, name) {
        var arg = "{" + parser.GetArgument(name) + "}";
        var over = parser.ParseArg(name);
        var base = new TexParser_js_1.default(arg, parser.stack.env, parser.configuration).mml();
        var mml = parser.create("node", "TeXAtom", [
          new TexParser_js_1.default(arg, parser.stack.env, parser.configuration).mml(),
          parser.create("node", "mpadded", [
            parser.create("node", "mpadded", [over], { width: 0, lspace: "-.5width" }),
            parser.create("node", "mphantom", [base])
          ], { width: 0, lspace: "-.5width" })
        ]);
        parser.configuration.addNode("centerOver", base);
        parser.Push(mml);
      },
      Macro: BaseMethods_js_1.default.Macro
    });
    function filterCenterOver(_a) {
      var e_1, _b;
      var data = _a.data;
      try {
        for (var _c = __values(data.getList("centerOver")), _d = _c.next(); !_d.done; _d = _c.next()) {
          var base = _d.value;
          var texClass = NodeUtil_js_1.default.getTexClass(base.childNodes[0].childNodes[0]);
          if (texClass !== null) {
            NodeUtil_js_1.default.setProperties(base.parent.parent.parent.parent.parent.parent, { texClass });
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
    exports.filterCenterOver = filterCenterOver;
    exports.CenternotConfiguration = Configuration_js_1.Configuration.create("centernot", {
      handler: { macro: ["centernot"] },
      postprocessors: [filterCenterOver]
    });
  }
});

// node_modules/mathjax-full/js/input/tex/color/ColorMethods.js
var require_ColorMethods = __commonJS({
  "node_modules/mathjax-full/js/input/tex/color/ColorMethods.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ColorMethods = void 0;
    var NodeUtil_js_1 = __importDefault(require_NodeUtil());
    var ParseUtil_js_1 = __importDefault(require_ParseUtil());
    function padding(colorPadding) {
      var pad = "+".concat(colorPadding);
      var unit = colorPadding.replace(/^.*?([a-z]*)$/, "$1");
      var pad2 = 2 * parseFloat(pad);
      return {
        width: "+".concat(pad2).concat(unit),
        height: pad,
        depth: pad,
        lspace: colorPadding
      };
    }
    exports.ColorMethods = {};
    exports.ColorMethods.Color = function(parser, name) {
      var model = parser.GetBrackets(name, "");
      var colorDef = parser.GetArgument(name);
      var colorModel = parser.configuration.packageData.get("color").model;
      var color = colorModel.getColor(model, colorDef);
      var style = parser.itemFactory.create("style").setProperties({ styles: { mathcolor: color } });
      parser.stack.env["color"] = color;
      parser.Push(style);
    };
    exports.ColorMethods.TextColor = function(parser, name) {
      var model = parser.GetBrackets(name, "");
      var colorDef = parser.GetArgument(name);
      var colorModel = parser.configuration.packageData.get("color").model;
      var color = colorModel.getColor(model, colorDef);
      var old = parser.stack.env["color"];
      parser.stack.env["color"] = color;
      var math = parser.ParseArg(name);
      if (old) {
        parser.stack.env["color"] = old;
      } else {
        delete parser.stack.env["color"];
      }
      var node = parser.create("node", "mstyle", [math], { mathcolor: color });
      parser.Push(node);
    };
    exports.ColorMethods.DefineColor = function(parser, name) {
      var cname = parser.GetArgument(name);
      var model = parser.GetArgument(name);
      var def = parser.GetArgument(name);
      var colorModel = parser.configuration.packageData.get("color").model;
      colorModel.defineColor(model, cname, def);
    };
    exports.ColorMethods.ColorBox = function(parser, name) {
      var cname = parser.GetArgument(name);
      var math = ParseUtil_js_1.default.internalMath(parser, parser.GetArgument(name));
      var colorModel = parser.configuration.packageData.get("color").model;
      var node = parser.create("node", "mpadded", math, {
        mathbackground: colorModel.getColor("named", cname)
      });
      NodeUtil_js_1.default.setProperties(node, padding(parser.options.color.padding));
      parser.Push(node);
    };
    exports.ColorMethods.FColorBox = function(parser, name) {
      var fname = parser.GetArgument(name);
      var cname = parser.GetArgument(name);
      var math = ParseUtil_js_1.default.internalMath(parser, parser.GetArgument(name));
      var options = parser.options.color;
      var colorModel = parser.configuration.packageData.get("color").model;
      var node = parser.create("node", "mpadded", math, {
        mathbackground: colorModel.getColor("named", cname),
        style: "border: ".concat(options.borderWidth, " solid ").concat(colorModel.getColor("named", fname))
      });
      NodeUtil_js_1.default.setProperties(node, padding(options.padding));
      parser.Push(node);
    };
  }
});

// node_modules/mathjax-full/js/input/tex/color/ColorConstants.js
var require_ColorConstants = __commonJS({
  "node_modules/mathjax-full/js/input/tex/color/ColorConstants.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.COLORS = void 0;
    exports.COLORS = /* @__PURE__ */ new Map([
      ["Apricot", "#FBB982"],
      ["Aquamarine", "#00B5BE"],
      ["Bittersweet", "#C04F17"],
      ["Black", "#221E1F"],
      ["Blue", "#2D2F92"],
      ["BlueGreen", "#00B3B8"],
      ["BlueViolet", "#473992"],
      ["BrickRed", "#B6321C"],
      ["Brown", "#792500"],
      ["BurntOrange", "#F7921D"],
      ["CadetBlue", "#74729A"],
      ["CarnationPink", "#F282B4"],
      ["Cerulean", "#00A2E3"],
      ["CornflowerBlue", "#41B0E4"],
      ["Cyan", "#00AEEF"],
      ["Dandelion", "#FDBC42"],
      ["DarkOrchid", "#A4538A"],
      ["Emerald", "#00A99D"],
      ["ForestGreen", "#009B55"],
      ["Fuchsia", "#8C368C"],
      ["Goldenrod", "#FFDF42"],
      ["Gray", "#949698"],
      ["Green", "#00A64F"],
      ["GreenYellow", "#DFE674"],
      ["JungleGreen", "#00A99A"],
      ["Lavender", "#F49EC4"],
      ["LimeGreen", "#8DC73E"],
      ["Magenta", "#EC008C"],
      ["Mahogany", "#A9341F"],
      ["Maroon", "#AF3235"],
      ["Melon", "#F89E7B"],
      ["MidnightBlue", "#006795"],
      ["Mulberry", "#A93C93"],
      ["NavyBlue", "#006EB8"],
      ["OliveGreen", "#3C8031"],
      ["Orange", "#F58137"],
      ["OrangeRed", "#ED135A"],
      ["Orchid", "#AF72B0"],
      ["Peach", "#F7965A"],
      ["Periwinkle", "#7977B8"],
      ["PineGreen", "#008B72"],
      ["Plum", "#92268F"],
      ["ProcessBlue", "#00B0F0"],
      ["Purple", "#99479B"],
      ["RawSienna", "#974006"],
      ["Red", "#ED1B23"],
      ["RedOrange", "#F26035"],
      ["RedViolet", "#A1246B"],
      ["Rhodamine", "#EF559F"],
      ["RoyalBlue", "#0071BC"],
      ["RoyalPurple", "#613F99"],
      ["RubineRed", "#ED017D"],
      ["Salmon", "#F69289"],
      ["SeaGreen", "#3FBC9D"],
      ["Sepia", "#671800"],
      ["SkyBlue", "#46C5DD"],
      ["SpringGreen", "#C6DC67"],
      ["Tan", "#DA9D76"],
      ["TealBlue", "#00AEB3"],
      ["Thistle", "#D883B7"],
      ["Turquoise", "#00B4CE"],
      ["Violet", "#58429B"],
      ["VioletRed", "#EF58A0"],
      ["White", "#FFFFFF"],
      ["WildStrawberry", "#EE2967"],
      ["Yellow", "#FFF200"],
      ["YellowGreen", "#98CC70"],
      ["YellowOrange", "#FAA21A"]
    ]);
  }
});

// node_modules/mathjax-full/js/input/tex/color/ColorUtil.js
var require_ColorUtil = __commonJS({
  "node_modules/mathjax-full/js/input/tex/color/ColorUtil.js"(exports) {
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
    exports.ColorModel = void 0;
    var TexError_js_1 = __importDefault(require_TexError());
    var ColorConstants_js_1 = require_ColorConstants();
    var ColorModelProcessors = /* @__PURE__ */ new Map();
    var ColorModel = (function() {
      function ColorModel2() {
        this.userColors = /* @__PURE__ */ new Map();
      }
      ColorModel2.prototype.normalizeColor = function(model, def) {
        if (!model || model === "named") {
          return def;
        }
        if (ColorModelProcessors.has(model)) {
          var modelProcessor = ColorModelProcessors.get(model);
          return modelProcessor(def);
        }
        throw new TexError_js_1.default("UndefinedColorModel", "Color model '%1' not defined", model);
      };
      ColorModel2.prototype.getColor = function(model, def) {
        if (!model || model === "named") {
          return this.getColorByName(def);
        }
        return this.normalizeColor(model, def);
      };
      ColorModel2.prototype.getColorByName = function(name) {
        if (this.userColors.has(name)) {
          return this.userColors.get(name);
        }
        if (ColorConstants_js_1.COLORS.has(name)) {
          return ColorConstants_js_1.COLORS.get(name);
        }
        return name;
      };
      ColorModel2.prototype.defineColor = function(model, name, def) {
        var normalized = this.normalizeColor(model, def);
        this.userColors.set(name, normalized);
      };
      return ColorModel2;
    })();
    exports.ColorModel = ColorModel;
    ColorModelProcessors.set("rgb", function(rgb) {
      var e_1, _a;
      var rgbParts = rgb.trim().split(/\s*,\s*/);
      var RGB = "#";
      if (rgbParts.length !== 3) {
        throw new TexError_js_1.default("ModelArg1", "Color values for the %1 model require 3 numbers", "rgb");
      }
      try {
        for (var rgbParts_1 = __values(rgbParts), rgbParts_1_1 = rgbParts_1.next(); !rgbParts_1_1.done; rgbParts_1_1 = rgbParts_1.next()) {
          var rgbPart = rgbParts_1_1.value;
          if (!rgbPart.match(/^(\d+(\.\d*)?|\.\d+)$/)) {
            throw new TexError_js_1.default("InvalidDecimalNumber", "Invalid decimal number");
          }
          var n = parseFloat(rgbPart);
          if (n < 0 || n > 1) {
            throw new TexError_js_1.default("ModelArg2", "Color values for the %1 model must be between %2 and %3", "rgb", "0", "1");
          }
          var pn = Math.floor(n * 255).toString(16);
          if (pn.length < 2) {
            pn = "0" + pn;
          }
          RGB += pn;
        }
      } catch (e_1_1) {
        e_1 = { error: e_1_1 };
      } finally {
        try {
          if (rgbParts_1_1 && !rgbParts_1_1.done && (_a = rgbParts_1.return)) _a.call(rgbParts_1);
        } finally {
          if (e_1) throw e_1.error;
        }
      }
      return RGB;
    });
    ColorModelProcessors.set("RGB", function(rgb) {
      var e_2, _a;
      var rgbParts = rgb.trim().split(/\s*,\s*/);
      var RGB = "#";
      if (rgbParts.length !== 3) {
        throw new TexError_js_1.default("ModelArg1", "Color values for the %1 model require 3 numbers", "RGB");
      }
      try {
        for (var rgbParts_2 = __values(rgbParts), rgbParts_2_1 = rgbParts_2.next(); !rgbParts_2_1.done; rgbParts_2_1 = rgbParts_2.next()) {
          var rgbPart = rgbParts_2_1.value;
          if (!rgbPart.match(/^\d+$/)) {
            throw new TexError_js_1.default("InvalidNumber", "Invalid number");
          }
          var n = parseInt(rgbPart);
          if (n > 255) {
            throw new TexError_js_1.default("ModelArg2", "Color values for the %1 model must be between %2 and %3", "RGB", "0", "255");
          }
          var pn = n.toString(16);
          if (pn.length < 2) {
            pn = "0" + pn;
          }
          RGB += pn;
        }
      } catch (e_2_1) {
        e_2 = { error: e_2_1 };
      } finally {
        try {
          if (rgbParts_2_1 && !rgbParts_2_1.done && (_a = rgbParts_2.return)) _a.call(rgbParts_2);
        } finally {
          if (e_2) throw e_2.error;
        }
      }
      return RGB;
    });
    ColorModelProcessors.set("gray", function(gray) {
      if (!gray.match(/^\s*(\d+(\.\d*)?|\.\d+)\s*$/)) {
        throw new TexError_js_1.default("InvalidDecimalNumber", "Invalid decimal number");
      }
      var n = parseFloat(gray);
      if (n < 0 || n > 1) {
        throw new TexError_js_1.default("ModelArg2", "Color values for the %1 model must be between %2 and %3", "gray", "0", "1");
      }
      var pn = Math.floor(n * 255).toString(16);
      if (pn.length < 2) {
        pn = "0" + pn;
      }
      return "#".concat(pn).concat(pn).concat(pn);
    });
  }
});

// node_modules/mathjax-full/js/input/tex/color/ColorConfiguration.js
var require_ColorConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/color/ColorConfiguration.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ColorConfiguration = void 0;
    var SymbolMap_js_1 = require_SymbolMap();
    var Configuration_js_1 = require_Configuration();
    var ColorMethods_js_1 = require_ColorMethods();
    var ColorUtil_js_1 = require_ColorUtil();
    new SymbolMap_js_1.CommandMap("color", {
      color: "Color",
      textcolor: "TextColor",
      definecolor: "DefineColor",
      colorbox: "ColorBox",
      fcolorbox: "FColorBox"
    }, ColorMethods_js_1.ColorMethods);
    var config = function(_config, jax) {
      jax.parseOptions.packageData.set("color", { model: new ColorUtil_js_1.ColorModel() });
    };
    exports.ColorConfiguration = Configuration_js_1.Configuration.create("color", {
      handler: {
        macro: ["color"]
      },
      options: {
        color: {
          padding: "5px",
          borderWidth: "2px"
        }
      },
      config
    });
  }
});

// node_modules/mathjax-full/js/input/tex/colorv2/ColorV2Configuration.js
var require_ColorV2Configuration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/colorv2/ColorV2Configuration.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ColorConfiguration = exports.ColorV2Methods = void 0;
    var SymbolMap_js_1 = require_SymbolMap();
    var Configuration_js_1 = require_Configuration();
    exports.ColorV2Methods = {
      Color: function(parser, name) {
        var color = parser.GetArgument(name);
        var old = parser.stack.env["color"];
        parser.stack.env["color"] = color;
        var math = parser.ParseArg(name);
        if (old) {
          parser.stack.env["color"] = old;
        } else {
          delete parser.stack.env["color"];
        }
        var node = parser.create("node", "mstyle", [math], { mathcolor: color });
        parser.Push(node);
      }
    };
    new SymbolMap_js_1.CommandMap("colorv2", { color: "Color" }, exports.ColorV2Methods);
    exports.ColorConfiguration = Configuration_js_1.Configuration.create("colorv2", { handler: { macro: ["colorv2"] } });
  }
});

// node_modules/mathjax-full/js/input/tex/colortbl/ColortblConfiguration.js
var require_ColortblConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/colortbl/ColortblConfiguration.js"(exports) {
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
    exports.ColortblConfiguration = exports.ColorArrayItem = void 0;
    var BaseItems_js_1 = require_BaseItems();
    var Configuration_js_1 = require_Configuration();
    var SymbolMap_js_1 = require_SymbolMap();
    var TexError_js_1 = __importDefault(require_TexError());
    var ColorArrayItem = (function(_super) {
      __extends(ColorArrayItem2, _super);
      function ColorArrayItem2() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.color = {
          cell: "",
          row: "",
          col: []
        };
        _this.hasColor = false;
        return _this;
      }
      ColorArrayItem2.prototype.EndEntry = function() {
        _super.prototype.EndEntry.call(this);
        var cell = this.row[this.row.length - 1];
        var color = this.color.cell || this.color.row || this.color.col[this.row.length - 1];
        if (color) {
          cell.attributes.set("mathbackground", color);
          this.color.cell = "";
          this.hasColor = true;
        }
      };
      ColorArrayItem2.prototype.EndRow = function() {
        _super.prototype.EndRow.call(this);
        this.color.row = "";
      };
      ColorArrayItem2.prototype.createMml = function() {
        var mml = _super.prototype.createMml.call(this);
        var table = mml.isKind("mrow") ? mml.childNodes[1] : mml;
        if (table.isKind("menclose")) {
          table = table.childNodes[0].childNodes[0];
        }
        if (this.hasColor && table.attributes.get("frame") === "none") {
          table.attributes.set("frame", "");
        }
        return mml;
      };
      return ColorArrayItem2;
    })(BaseItems_js_1.ArrayItem);
    exports.ColorArrayItem = ColorArrayItem;
    new SymbolMap_js_1.CommandMap("colortbl", {
      cellcolor: ["TableColor", "cell"],
      rowcolor: ["TableColor", "row"],
      columncolor: ["TableColor", "col"]
    }, {
      TableColor: function(parser, name, type) {
        var lookup = parser.configuration.packageData.get("color").model;
        var model = parser.GetBrackets(name, "");
        var color = lookup.getColor(model, parser.GetArgument(name));
        var top = parser.stack.Top();
        if (!(top instanceof ColorArrayItem)) {
          throw new TexError_js_1.default("UnsupportedTableColor", "Unsupported use of %1", parser.currentCS);
        }
        if (type === "col") {
          if (top.table.length) {
            throw new TexError_js_1.default("ColumnColorNotTop", "%1 must be in the top row", name);
          }
          top.color.col[top.row.length] = color;
          if (parser.GetBrackets(name, "")) {
            parser.GetBrackets(name, "");
          }
        } else {
          top.color[type] = color;
          if (type === "row" && (top.Size() || top.row.length)) {
            throw new TexError_js_1.default("RowColorNotFirst", "%1 must be at the beginning of a row", name);
          }
        }
      }
    });
    var config = function(config2, jax) {
      if (!jax.parseOptions.packageData.has("color")) {
        Configuration_js_1.ConfigurationHandler.get("color").config(config2, jax);
      }
    };
    exports.ColortblConfiguration = Configuration_js_1.Configuration.create("colortbl", {
      handler: { macro: ["colortbl"] },
      items: { "array": ColorArrayItem },
      priority: 10,
      config: [config, 10]
    });
  }
});

// node_modules/mathjax-full/js/input/tex/newcommand/NewcommandItems.js
var require_NewcommandItems = __commonJS({
  "node_modules/mathjax-full/js/input/tex/newcommand/NewcommandItems.js"(exports) {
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
    exports.BeginEnvItem = void 0;
    var TexError_js_1 = __importDefault(require_TexError());
    var StackItem_js_1 = require_StackItem();
    var BeginEnvItem = (function(_super) {
      __extends(BeginEnvItem2, _super);
      function BeginEnvItem2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      Object.defineProperty(BeginEnvItem2.prototype, "kind", {
        get: function() {
          return "beginEnv";
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(BeginEnvItem2.prototype, "isOpen", {
        get: function() {
          return true;
        },
        enumerable: false,
        configurable: true
      });
      BeginEnvItem2.prototype.checkItem = function(item) {
        if (item.isKind("end")) {
          if (item.getName() !== this.getName()) {
            throw new TexError_js_1.default("EnvBadEnd", "\\begin{%1} ended with \\end{%2}", this.getName(), item.getName());
          }
          return [[this.factory.create("mml", this.toMml())], true];
        }
        if (item.isKind("stop")) {
          throw new TexError_js_1.default("EnvMissingEnd", "Missing \\end{%1}", this.getName());
        }
        return _super.prototype.checkItem.call(this, item);
      };
      return BeginEnvItem2;
    })(StackItem_js_1.BaseItem);
    exports.BeginEnvItem = BeginEnvItem;
  }
});

// node_modules/mathjax-full/js/input/tex/configmacros/ConfigMacrosConfiguration.js
var require_ConfigMacrosConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/configmacros/ConfigMacrosConfiguration.js"(exports) {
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
    exports.ConfigMacrosConfiguration = void 0;
    var Configuration_js_1 = require_Configuration();
    var Options_js_1 = require_Options();
    var SymbolMap_js_1 = require_SymbolMap();
    var ParseMethods_js_1 = __importDefault(require_ParseMethods());
    var Symbol_js_1 = require_Symbol();
    var NewcommandMethods_js_1 = __importDefault(require_NewcommandMethods());
    var NewcommandItems_js_1 = require_NewcommandItems();
    var MACROSMAP = "configmacros-map";
    var ENVIRONMENTMAP = "configmacros-env-map";
    function configmacrosInit(config) {
      new SymbolMap_js_1.CommandMap(MACROSMAP, {}, {});
      new SymbolMap_js_1.EnvironmentMap(ENVIRONMENTMAP, ParseMethods_js_1.default.environment, {}, {});
      config.append(Configuration_js_1.Configuration.local({
        handler: {
          macro: [MACROSMAP],
          environment: [ENVIRONMENTMAP]
        },
        priority: 3
      }));
    }
    function configmacrosConfig(_config, jax) {
      configMacros(jax);
      configEnvironments(jax);
    }
    function configMacros(jax) {
      var e_1, _a2;
      var handler = jax.parseOptions.handlers.retrieve(MACROSMAP);
      var macros = jax.parseOptions.options.macros;
      try {
        for (var _b = __values(Object.keys(macros)), _c = _b.next(); !_c.done; _c = _b.next()) {
          var cs = _c.value;
          var def = typeof macros[cs] === "string" ? [macros[cs]] : macros[cs];
          var macro = Array.isArray(def[2]) ? new Symbol_js_1.Macro(cs, NewcommandMethods_js_1.default.MacroWithTemplate, def.slice(0, 2).concat(def[2])) : new Symbol_js_1.Macro(cs, NewcommandMethods_js_1.default.Macro, def);
          handler.add(cs, macro);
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
    }
    function configEnvironments(jax) {
      var e_2, _a2;
      var handler = jax.parseOptions.handlers.retrieve(ENVIRONMENTMAP);
      var environments = jax.parseOptions.options.environments;
      try {
        for (var _b = __values(Object.keys(environments)), _c = _b.next(); !_c.done; _c = _b.next()) {
          var env = _c.value;
          handler.add(env, new Symbol_js_1.Macro(env, NewcommandMethods_js_1.default.BeginEnv, [true].concat(environments[env])));
        }
      } catch (e_2_1) {
        e_2 = { error: e_2_1 };
      } finally {
        try {
          if (_c && !_c.done && (_a2 = _b.return)) _a2.call(_b);
        } finally {
          if (e_2) throw e_2.error;
        }
      }
    }
    exports.ConfigMacrosConfiguration = Configuration_js_1.Configuration.create("configmacros", {
      init: configmacrosInit,
      config: configmacrosConfig,
      items: (_a = {}, _a[NewcommandItems_js_1.BeginEnvItem.prototype.kind] = NewcommandItems_js_1.BeginEnvItem, _a),
      options: {
        macros: (0, Options_js_1.expandable)({}),
        environments: (0, Options_js_1.expandable)({})
      }
    });
  }
});

// node_modules/mathjax-full/js/input/tex/empheq/EmpheqConfiguration.js
var require_EmpheqConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/empheq/EmpheqConfiguration.js"(exports) {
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
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    var _a;
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.EmpheqConfiguration = exports.EmpheqMethods = exports.EmpheqBeginItem = void 0;
    var Configuration_js_1 = require_Configuration();
    var SymbolMap_js_1 = require_SymbolMap();
    var ParseUtil_js_1 = __importDefault(require_ParseUtil());
    var TexError_js_1 = __importDefault(require_TexError());
    var BaseItems_js_1 = require_BaseItems();
    var EmpheqUtil_js_1 = require_EmpheqUtil();
    var EmpheqBeginItem = (function(_super) {
      __extends(EmpheqBeginItem2, _super);
      function EmpheqBeginItem2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      Object.defineProperty(EmpheqBeginItem2.prototype, "kind", {
        get: function() {
          return "empheq-begin";
        },
        enumerable: false,
        configurable: true
      });
      EmpheqBeginItem2.prototype.checkItem = function(item) {
        if (item.isKind("end") && item.getName() === this.getName()) {
          this.setProperty("end", false);
        }
        return _super.prototype.checkItem.call(this, item);
      };
      return EmpheqBeginItem2;
    })(BaseItems_js_1.BeginItem);
    exports.EmpheqBeginItem = EmpheqBeginItem;
    exports.EmpheqMethods = {
      Empheq: function(parser, begin) {
        if (parser.stack.env.closing === begin.getName()) {
          delete parser.stack.env.closing;
          parser.Push(parser.itemFactory.create("end").setProperty("name", parser.stack.global.empheq));
          parser.stack.global.empheq = "";
          var empheq = parser.stack.Top();
          EmpheqUtil_js_1.EmpheqUtil.adjustTable(empheq, parser);
          parser.Push(parser.itemFactory.create("end").setProperty("name", "empheq"));
        } else {
          ParseUtil_js_1.default.checkEqnEnv(parser);
          delete parser.stack.global.eqnenv;
          var opts = parser.GetBrackets("\\begin{" + begin.getName() + "}") || "";
          var _a2 = __read((parser.GetArgument("\\begin{" + begin.getName() + "}") || "").split(/=/), 2), env = _a2[0], n = _a2[1];
          if (!EmpheqUtil_js_1.EmpheqUtil.checkEnv(env)) {
            throw new TexError_js_1.default("UnknownEnv", 'Unknown environment "%1"', env);
          }
          if (opts) {
            begin.setProperties(EmpheqUtil_js_1.EmpheqUtil.splitOptions(opts, { left: 1, right: 1 }));
          }
          parser.stack.global.empheq = env;
          parser.string = "\\begin{" + env + "}" + (n ? "{" + n + "}" : "") + parser.string.slice(parser.i);
          parser.i = 0;
          parser.Push(begin);
        }
      },
      EmpheqMO: function(parser, _name, c) {
        parser.Push(parser.create("token", "mo", {}, c));
      },
      EmpheqDelim: function(parser, name) {
        var c = parser.GetDelimiter(name);
        parser.Push(parser.create("token", "mo", { stretchy: true, symmetric: true }, c));
      }
    };
    new SymbolMap_js_1.EnvironmentMap("empheq-env", EmpheqUtil_js_1.EmpheqUtil.environment, {
      empheq: ["Empheq", "empheq"]
    }, exports.EmpheqMethods);
    new SymbolMap_js_1.CommandMap("empheq-macros", {
      empheqlbrace: ["EmpheqMO", "{"],
      empheqrbrace: ["EmpheqMO", "}"],
      empheqlbrack: ["EmpheqMO", "["],
      empheqrbrack: ["EmpheqMO", "]"],
      empheqlangle: ["EmpheqMO", "⟨"],
      empheqrangle: ["EmpheqMO", "⟩"],
      empheqlparen: ["EmpheqMO", "("],
      empheqrparen: ["EmpheqMO", ")"],
      empheqlvert: ["EmpheqMO", "|"],
      empheqrvert: ["EmpheqMO", "|"],
      empheqlVert: ["EmpheqMO", "‖"],
      empheqrVert: ["EmpheqMO", "‖"],
      empheqlfloor: ["EmpheqMO", "⌊"],
      empheqrfloor: ["EmpheqMO", "⌋"],
      empheqlceil: ["EmpheqMO", "⌈"],
      empheqrceil: ["EmpheqMO", "⌉"],
      empheqbiglbrace: ["EmpheqMO", "{"],
      empheqbigrbrace: ["EmpheqMO", "}"],
      empheqbiglbrack: ["EmpheqMO", "["],
      empheqbigrbrack: ["EmpheqMO", "]"],
      empheqbiglangle: ["EmpheqMO", "⟨"],
      empheqbigrangle: ["EmpheqMO", "⟩"],
      empheqbiglparen: ["EmpheqMO", "("],
      empheqbigrparen: ["EmpheqMO", ")"],
      empheqbiglvert: ["EmpheqMO", "|"],
      empheqbigrvert: ["EmpheqMO", "|"],
      empheqbiglVert: ["EmpheqMO", "‖"],
      empheqbigrVert: ["EmpheqMO", "‖"],
      empheqbiglfloor: ["EmpheqMO", "⌊"],
      empheqbigrfloor: ["EmpheqMO", "⌋"],
      empheqbiglceil: ["EmpheqMO", "⌈"],
      empheqbigrceil: ["EmpheqMO", "⌉"],
      empheql: "EmpheqDelim",
      empheqr: "EmpheqDelim",
      empheqbigl: "EmpheqDelim",
      empheqbigr: "EmpheqDelim"
    }, exports.EmpheqMethods);
    exports.EmpheqConfiguration = Configuration_js_1.Configuration.create("empheq", {
      handler: {
        macro: ["empheq-macros"],
        environment: ["empheq-env"]
      },
      items: (_a = {}, _a[EmpheqBeginItem.prototype.kind] = EmpheqBeginItem, _a)
    });
  }
});

// node_modules/mathjax-full/js/input/tex/newcommand/NewcommandMappings.js
var require_NewcommandMappings = __commonJS({
  "node_modules/mathjax-full/js/input/tex/newcommand/NewcommandMappings.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    var NewcommandMethods_js_1 = __importDefault(require_NewcommandMethods());
    var SymbolMap_js_1 = require_SymbolMap();
    new SymbolMap_js_1.CommandMap("Newcommand-macros", {
      newcommand: "NewCommand",
      renewcommand: "NewCommand",
      newenvironment: "NewEnvironment",
      renewenvironment: "NewEnvironment",
      def: "MacroDef",
      "let": "Let"
    }, NewcommandMethods_js_1.default);
  }
});

// node_modules/mathjax-full/js/input/tex/newcommand/NewcommandConfiguration.js
var require_NewcommandConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/newcommand/NewcommandConfiguration.js"(exports) {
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
    var _a;
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.NewcommandConfiguration = void 0;
    var Configuration_js_1 = require_Configuration();
    var NewcommandItems_js_1 = require_NewcommandItems();
    var NewcommandUtil_js_1 = __importDefault(require_NewcommandUtil());
    require_NewcommandMappings();
    var ParseMethods_js_1 = __importDefault(require_ParseMethods());
    var sm = __importStar(require_SymbolMap());
    var init = function(config) {
      new sm.DelimiterMap(NewcommandUtil_js_1.default.NEW_DELIMITER, ParseMethods_js_1.default.delimiter, {});
      new sm.CommandMap(NewcommandUtil_js_1.default.NEW_COMMAND, {}, {});
      new sm.EnvironmentMap(NewcommandUtil_js_1.default.NEW_ENVIRONMENT, ParseMethods_js_1.default.environment, {}, {});
      config.append(Configuration_js_1.Configuration.local({
        handler: {
          character: [],
          delimiter: [NewcommandUtil_js_1.default.NEW_DELIMITER],
          macro: [
            NewcommandUtil_js_1.default.NEW_DELIMITER,
            NewcommandUtil_js_1.default.NEW_COMMAND
          ],
          environment: [NewcommandUtil_js_1.default.NEW_ENVIRONMENT]
        },
        priority: -1
      }));
    };
    exports.NewcommandConfiguration = Configuration_js_1.Configuration.create("newcommand", {
      handler: {
        macro: ["Newcommand-macros"]
      },
      items: (_a = {}, _a[NewcommandItems_js_1.BeginEnvItem.prototype.kind] = NewcommandItems_js_1.BeginEnvItem, _a),
      options: { maxMacros: 1e3 },
      init
    });
  }
});

// node_modules/mathjax-full/js/input/tex/extpfeil/ExtpfeilConfiguration.js
var require_ExtpfeilConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/extpfeil/ExtpfeilConfiguration.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ExtpfeilConfiguration = exports.ExtpfeilMethods = void 0;
    var Configuration_js_1 = require_Configuration();
    var SymbolMap_js_1 = require_SymbolMap();
    var AmsMethods_js_1 = require_AmsMethods();
    var NewcommandUtil_js_1 = __importDefault(require_NewcommandUtil());
    var NewcommandConfiguration_js_1 = require_NewcommandConfiguration();
    var TexError_js_1 = __importDefault(require_TexError());
    exports.ExtpfeilMethods = {};
    exports.ExtpfeilMethods.xArrow = AmsMethods_js_1.AmsMethods.xArrow;
    exports.ExtpfeilMethods.NewExtArrow = function(parser, name) {
      var cs = parser.GetArgument(name);
      var space = parser.GetArgument(name);
      var chr = parser.GetArgument(name);
      if (!cs.match(/^\\([a-z]+|.)$/i)) {
        throw new TexError_js_1.default("NewextarrowArg1", "First argument to %1 must be a control sequence name", name);
      }
      if (!space.match(/^(\d+),(\d+)$/)) {
        throw new TexError_js_1.default("NewextarrowArg2", "Second argument to %1 must be two integers separated by a comma", name);
      }
      if (!chr.match(/^(\d+|0x[0-9A-F]+)$/i)) {
        throw new TexError_js_1.default("NewextarrowArg3", "Third argument to %1 must be a unicode character number", name);
      }
      cs = cs.substr(1);
      var spaces = space.split(",");
      NewcommandUtil_js_1.default.addMacro(parser, cs, exports.ExtpfeilMethods.xArrow, [parseInt(chr), parseInt(spaces[0]), parseInt(spaces[1])]);
    };
    new SymbolMap_js_1.CommandMap("extpfeil", {
      xtwoheadrightarrow: ["xArrow", 8608, 12, 16],
      xtwoheadleftarrow: ["xArrow", 8606, 17, 13],
      xmapsto: ["xArrow", 8614, 6, 7],
      xlongequal: ["xArrow", 61, 7, 7],
      xtofrom: ["xArrow", 8644, 12, 12],
      Newextarrow: "NewExtArrow"
    }, exports.ExtpfeilMethods);
    var init = function(config) {
      NewcommandConfiguration_js_1.NewcommandConfiguration.init(config);
    };
    exports.ExtpfeilConfiguration = Configuration_js_1.Configuration.create("extpfeil", {
      handler: { macro: ["extpfeil"] },
      init
    });
  }
});

// node_modules/mathjax-full/js/input/tex/gensymb/GensymbConfiguration.js
var require_GensymbConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/gensymb/GensymbConfiguration.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.GensymbConfiguration = void 0;
    var Configuration_js_1 = require_Configuration();
    var TexConstants_js_1 = require_TexConstants();
    var SymbolMap_js_1 = require_SymbolMap();
    function mathcharUnit(parser, mchar) {
      var def = mchar.attributes || {};
      def.mathvariant = TexConstants_js_1.TexConstant.Variant.NORMAL;
      def.class = "MathML-Unit";
      var node = parser.create("token", "mi", def, mchar.char);
      parser.Push(node);
    }
    new SymbolMap_js_1.CharacterMap("gensymb-symbols", mathcharUnit, {
      ohm: "Ω",
      degree: "°",
      celsius: "℃",
      perthousand: "‰",
      micro: "µ"
    });
    exports.GensymbConfiguration = Configuration_js_1.Configuration.create("gensymb", {
      handler: { macro: ["gensymb-symbols"] }
    });
  }
});

// node_modules/mathjax-full/js/input/tex/html/HtmlMethods.js
var require_HtmlMethods = __commonJS({
  "node_modules/mathjax-full/js/input/tex/html/HtmlMethods.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    var NodeUtil_js_1 = __importDefault(require_NodeUtil());
    var HtmlMethods = {};
    HtmlMethods.Href = function(parser, name) {
      var url = parser.GetArgument(name);
      var arg = GetArgumentMML(parser, name);
      NodeUtil_js_1.default.setAttribute(arg, "href", url);
      parser.Push(arg);
    };
    HtmlMethods.Class = function(parser, name) {
      var CLASS = parser.GetArgument(name);
      var arg = GetArgumentMML(parser, name);
      var oldClass = NodeUtil_js_1.default.getAttribute(arg, "class");
      if (oldClass) {
        CLASS = oldClass + " " + CLASS;
      }
      NodeUtil_js_1.default.setAttribute(arg, "class", CLASS);
      parser.Push(arg);
    };
    HtmlMethods.Style = function(parser, name) {
      var style = parser.GetArgument(name);
      var arg = GetArgumentMML(parser, name);
      var oldStyle = NodeUtil_js_1.default.getAttribute(arg, "style");
      if (oldStyle) {
        if (style.charAt(style.length - 1) !== ";") {
          style += ";";
        }
        style = oldStyle + " " + style;
      }
      NodeUtil_js_1.default.setAttribute(arg, "style", style);
      parser.Push(arg);
    };
    HtmlMethods.Id = function(parser, name) {
      var ID = parser.GetArgument(name);
      var arg = GetArgumentMML(parser, name);
      NodeUtil_js_1.default.setAttribute(arg, "id", ID);
      parser.Push(arg);
    };
    var GetArgumentMML = function(parser, name) {
      var arg = parser.ParseArg(name);
      if (!NodeUtil_js_1.default.isInferred(arg)) {
        return arg;
      }
      var children = NodeUtil_js_1.default.getChildren(arg);
      if (children.length === 1) {
        return children[0];
      }
      var mrow = parser.create("node", "mrow");
      NodeUtil_js_1.default.copyChildren(arg, mrow);
      NodeUtil_js_1.default.copyAttributes(arg, mrow);
      return mrow;
    };
    exports.default = HtmlMethods;
  }
});

// node_modules/mathjax-full/js/input/tex/html/HtmlConfiguration.js
var require_HtmlConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/html/HtmlConfiguration.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.HtmlConfiguration = void 0;
    var Configuration_js_1 = require_Configuration();
    var SymbolMap_js_1 = require_SymbolMap();
    var HtmlMethods_js_1 = __importDefault(require_HtmlMethods());
    new SymbolMap_js_1.CommandMap("html_macros", {
      href: "Href",
      "class": "Class",
      style: "Style",
      cssId: "Id"
    }, HtmlMethods_js_1.default);
    exports.HtmlConfiguration = Configuration_js_1.Configuration.create("html", { handler: { macro: ["html_macros"] } });
  }
});

// node_modules/mathjax-full/js/input/tex/noerrors/NoErrorsConfiguration.js
var require_NoErrorsConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/noerrors/NoErrorsConfiguration.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.NoErrorsConfiguration = void 0;
    var Configuration_js_1 = require_Configuration();
    function noErrors(factory, message, _id, expr) {
      var mtext = factory.create("token", "mtext", {}, expr.replace(/\n/g, " "));
      var error = factory.create("node", "merror", [mtext], { "data-mjx-error": message, title: message });
      return error;
    }
    exports.NoErrorsConfiguration = Configuration_js_1.Configuration.create("noerrors", { nodes: { "error": noErrors } });
  }
});

// node_modules/mathjax-full/js/input/tex/noundefined/NoUndefinedConfiguration.js
var require_NoUndefinedConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/noundefined/NoUndefinedConfiguration.js"(exports) {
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
    exports.NoUndefinedConfiguration = void 0;
    var Configuration_js_1 = require_Configuration();
    function noUndefined(parser, name) {
      var e_1, _a;
      var textNode = parser.create("text", "\\" + name);
      var options = parser.options.noundefined || {};
      var def = {};
      try {
        for (var _b = __values(["color", "background", "size"]), _c = _b.next(); !_c.done; _c = _b.next()) {
          var id = _c.value;
          if (options[id]) {
            def["math" + id] = options[id];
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
      parser.Push(parser.create("node", "mtext", [], def, textNode));
    }
    exports.NoUndefinedConfiguration = Configuration_js_1.Configuration.create("noundefined", {
      fallback: { macro: noUndefined },
      options: {
        noundefined: {
          color: "red",
          background: "",
          size: ""
        }
      },
      priority: 3
    });
  }
});

// node_modules/mathjax-full/js/input/tex/setoptions/SetOptionsConfiguration.js
var require_SetOptionsConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/setoptions/SetOptionsConfiguration.js"(exports) {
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
    exports.SetOptionsConfiguration = exports.SetOptionsUtil = void 0;
    var Configuration_js_1 = require_Configuration();
    var SymbolMap_js_1 = require_SymbolMap();
    var TexError_js_1 = __importDefault(require_TexError());
    var ParseUtil_js_1 = __importDefault(require_ParseUtil());
    var Symbol_js_1 = require_Symbol();
    var BaseMethods_js_1 = __importDefault(require_BaseMethods());
    var Options_js_1 = require_Options();
    exports.SetOptionsUtil = {
      filterPackage: function(parser, extension) {
        if (extension !== "tex" && !Configuration_js_1.ConfigurationHandler.get(extension)) {
          throw new TexError_js_1.default("NotAPackage", "Not a defined package: %1", extension);
        }
        var config = parser.options.setoptions;
        var options = config.allowOptions[extension];
        if (options === void 0 && !config.allowPackageDefault || options === false) {
          throw new TexError_js_1.default("PackageNotSettable", `Options can't be set for package "%1"`, extension);
        }
        return true;
      },
      filterOption: function(parser, extension, option) {
        var _a;
        var config = parser.options.setoptions;
        var options = config.allowOptions[extension] || {};
        var allow = options.hasOwnProperty(option) && !(0, Options_js_1.isObject)(options[option]) ? options[option] : null;
        if (allow === false || allow === null && !config.allowOptionsDefault) {
          throw new TexError_js_1.default("OptionNotSettable", 'Option "%1" is not allowed to be set', option);
        }
        if (!((_a = extension === "tex" ? parser.options : parser.options[extension]) === null || _a === void 0 ? void 0 : _a.hasOwnProperty(option))) {
          if (extension === "tex") {
            throw new TexError_js_1.default("InvalidTexOption", 'Invalid TeX option "%1"', option);
          } else {
            throw new TexError_js_1.default("InvalidOptionKey", 'Invalid option "%1" for package "%2"', option, extension);
          }
        }
        return true;
      },
      filterValue: function(_parser, _extension, _option, value) {
        return value;
      }
    };
    var setOptionsMap = new SymbolMap_js_1.CommandMap("setoptions", {
      setOptions: "SetOptions"
    }, {
      SetOptions: function(parser, name) {
        var e_1, _a;
        var extension = parser.GetBrackets(name) || "tex";
        var options = ParseUtil_js_1.default.keyvalOptions(parser.GetArgument(name));
        var config = parser.options.setoptions;
        if (!config.filterPackage(parser, extension))
          return;
        try {
          for (var _b = __values(Object.keys(options)), _c = _b.next(); !_c.done; _c = _b.next()) {
            var key = _c.value;
            if (config.filterOption(parser, extension, key)) {
              (extension === "tex" ? parser.options : parser.options[extension])[key] = config.filterValue(parser, extension, key, options[key]);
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
      }
    });
    function setoptionsConfig(_config, jax) {
      var require2 = jax.parseOptions.handlers.get("macro").lookup("require");
      if (require2) {
        setOptionsMap.add("Require", new Symbol_js_1.Macro("Require", require2._func));
        setOptionsMap.add("require", new Symbol_js_1.Macro("require", BaseMethods_js_1.default.Macro, ["\\Require{#2}\\setOptions[#2]{#1}", 2, ""]));
      }
    }
    exports.SetOptionsConfiguration = Configuration_js_1.Configuration.create("setoptions", {
      handler: { macro: ["setoptions"] },
      config: setoptionsConfig,
      priority: 3,
      options: {
        setoptions: {
          filterPackage: exports.SetOptionsUtil.filterPackage,
          filterOption: exports.SetOptionsUtil.filterOption,
          filterValue: exports.SetOptionsUtil.filterValue,
          allowPackageDefault: true,
          allowOptionsDefault: true,
          allowOptions: (0, Options_js_1.expandable)({
            tex: {
              FindTeX: false,
              formatError: false,
              package: false,
              baseURL: false,
              tags: false,
              maxBuffer: false,
              maxMaxros: false,
              macros: false,
              environments: false
            },
            setoptions: false,
            autoload: false,
            require: false,
            configmacros: false,
            tagformat: false
          })
        }
      }
    });
  }
});

// node_modules/mathjax-full/js/input/tex/tagformat/TagFormatConfiguration.js
var require_TagFormatConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/tagformat/TagFormatConfiguration.js"(exports) {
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
    exports.TagFormatConfiguration = exports.tagformatConfig = void 0;
    var Configuration_js_1 = require_Configuration();
    var Tags_js_1 = require_Tags();
    var tagID = 0;
    function tagformatConfig(config, jax) {
      var tags = jax.parseOptions.options.tags;
      if (tags !== "base" && config.tags.hasOwnProperty(tags)) {
        Tags_js_1.TagsFactory.add(tags, config.tags[tags]);
      }
      var TagClass = Tags_js_1.TagsFactory.create(jax.parseOptions.options.tags).constructor;
      var TagFormat = (function(_super) {
        __extends(TagFormat2, _super);
        function TagFormat2() {
          return _super !== null && _super.apply(this, arguments) || this;
        }
        TagFormat2.prototype.formatNumber = function(n) {
          return jax.parseOptions.options.tagformat.number(n);
        };
        TagFormat2.prototype.formatTag = function(tag) {
          return jax.parseOptions.options.tagformat.tag(tag);
        };
        TagFormat2.prototype.formatId = function(id) {
          return jax.parseOptions.options.tagformat.id(id);
        };
        TagFormat2.prototype.formatUrl = function(id, base) {
          return jax.parseOptions.options.tagformat.url(id, base);
        };
        return TagFormat2;
      })(TagClass);
      tagID++;
      var tagName = "configTags-" + tagID;
      Tags_js_1.TagsFactory.add(tagName, TagFormat);
      jax.parseOptions.options.tags = tagName;
    }
    exports.tagformatConfig = tagformatConfig;
    exports.TagFormatConfiguration = Configuration_js_1.Configuration.create("tagformat", {
      config: [tagformatConfig, 10],
      options: {
        tagformat: {
          number: function(n) {
            return n.toString();
          },
          tag: function(tag) {
            return "(" + tag + ")";
          },
          id: function(id) {
            return "mjx-eqn:" + id.replace(/\s/g, "_");
          },
          url: function(id, base) {
            return base + "#" + encodeURIComponent(id);
          }
        }
      }
    });
  }
});

// node_modules/mathjax-full/js/input/tex/textmacros/TextMacrosMethods.js
var require_TextMacrosMethods = __commonJS({
  "node_modules/mathjax-full/js/input/tex/textmacros/TextMacrosMethods.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.TextMacrosMethods = void 0;
    var TexParser_js_1 = __importDefault(require_TexParser());
    var Retries_js_1 = require_Retries();
    var BaseMethods_js_1 = __importDefault(require_BaseMethods());
    exports.TextMacrosMethods = {
      Comment: function(parser, _c) {
        while (parser.i < parser.string.length && parser.string.charAt(parser.i) !== "\n") {
          parser.i++;
        }
        parser.i++;
      },
      Math: function(parser, open) {
        parser.saveText();
        var i = parser.i;
        var j, c;
        var braces = 0;
        while (c = parser.GetNext()) {
          j = parser.i++;
          switch (c) {
            case "\\":
              var cs = parser.GetCS();
              if (cs === ")")
                c = "\\(";
            case "$":
              if (braces === 0 && open === c) {
                var config = parser.texParser.configuration;
                var mml = new TexParser_js_1.default(parser.string.substr(i, j - i), parser.stack.env, config).mml();
                parser.PushMath(mml);
                return;
              }
              break;
            case "{":
              braces++;
              break;
            case "}":
              if (braces === 0) {
                parser.Error("ExtraCloseMissingOpen", "Extra close brace or missing open brace");
              }
              braces--;
              break;
          }
        }
        parser.Error("MathNotTerminated", "Math-mode is not properly terminated");
      },
      MathModeOnly: function(parser, c) {
        parser.Error("MathModeOnly", "'%1' allowed only in math mode", c);
      },
      Misplaced: function(parser, c) {
        parser.Error("Misplaced", "'%1' can not be used here", c);
      },
      OpenBrace: function(parser, _c) {
        var env = parser.stack.env;
        parser.envStack.push(env);
        parser.stack.env = Object.assign({}, env);
      },
      CloseBrace: function(parser, _c) {
        if (parser.envStack.length) {
          parser.saveText();
          parser.stack.env = parser.envStack.pop();
        } else {
          parser.Error("ExtraCloseMissingOpen", "Extra close brace or missing open brace");
        }
      },
      OpenQuote: function(parser, c) {
        if (parser.string.charAt(parser.i) === c) {
          parser.text += "“";
          parser.i++;
        } else {
          parser.text += "‘";
        }
      },
      CloseQuote: function(parser, c) {
        if (parser.string.charAt(parser.i) === c) {
          parser.text += "”";
          parser.i++;
        } else {
          parser.text += "’";
        }
      },
      Tilde: function(parser, _c) {
        parser.text += " ";
      },
      Space: function(parser, _c) {
        parser.text += " ";
        while (parser.GetNext().match(/\s/))
          parser.i++;
      },
      SelfQuote: function(parser, name) {
        parser.text += name.substr(1);
      },
      Insert: function(parser, _name, c) {
        parser.text += c;
      },
      Accent: function(parser, name, c) {
        var base = parser.ParseArg(name);
        var accent = parser.create("token", "mo", {}, c);
        parser.addAttributes(accent);
        parser.Push(parser.create("node", "mover", [base, accent]));
      },
      Emph: function(parser, name) {
        var variant = parser.stack.env.mathvariant === "-tex-mathit" ? "normal" : "-tex-mathit";
        parser.Push(parser.ParseTextArg(name, { mathvariant: variant }));
      },
      SetFont: function(parser, _name, variant) {
        parser.saveText();
        parser.stack.env.mathvariant = variant;
      },
      SetSize: function(parser, _name, size) {
        parser.saveText();
        parser.stack.env.mathsize = size;
      },
      CheckAutoload: function(parser, name) {
        var autoload = parser.configuration.packageData.get("autoload");
        var texParser = parser.texParser;
        name = name.slice(1);
        var macro = texParser.lookup("macro", name);
        if (!macro || autoload && macro._func === autoload.Autoload) {
          texParser.parse("macro", [texParser, name]);
          if (!macro)
            return;
          (0, Retries_js_1.retryAfter)(Promise.resolve());
        }
        texParser.parse("macro", [parser, name]);
      },
      Macro: BaseMethods_js_1.default.Macro,
      Spacer: BaseMethods_js_1.default.Spacer,
      Hskip: BaseMethods_js_1.default.Hskip,
      rule: BaseMethods_js_1.default.rule,
      Rule: BaseMethods_js_1.default.Rule,
      HandleRef: BaseMethods_js_1.default.HandleRef
    };
  }
});

// node_modules/mathjax-full/js/input/tex/textmacros/TextParser.js
var require_TextParser = __commonJS({
  "node_modules/mathjax-full/js/input/tex/textmacros/TextParser.js"(exports) {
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
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.TextParser = void 0;
    var TexParser_js_1 = __importDefault(require_TexParser());
    var TexError_js_1 = __importDefault(require_TexError());
    var ParseUtil_js_1 = __importDefault(require_ParseUtil());
    var MmlNode_js_1 = require_MmlNode();
    var NodeUtil_js_1 = __importDefault(require_NodeUtil());
    var BaseItems_js_1 = require_BaseItems();
    var TextParser = (function(_super) {
      __extends(TextParser2, _super);
      function TextParser2(text, env, configuration, level) {
        var _this = _super.call(this, text, env, configuration) || this;
        _this.level = level;
        return _this;
      }
      Object.defineProperty(TextParser2.prototype, "texParser", {
        get: function() {
          return this.configuration.packageData.get("textmacros").texParser;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(TextParser2.prototype, "tags", {
        get: function() {
          return this.texParser.tags;
        },
        enumerable: false,
        configurable: true
      });
      TextParser2.prototype.mml = function() {
        return this.level != null ? this.create("node", "mstyle", this.nodes, { displaystyle: false, scriptlevel: this.level }) : this.nodes.length === 1 ? this.nodes[0] : this.create("node", "mrow", this.nodes);
      };
      TextParser2.prototype.Parse = function() {
        this.text = "";
        this.nodes = [];
        this.envStack = [];
        _super.prototype.Parse.call(this);
      };
      TextParser2.prototype.saveText = function() {
        if (this.text) {
          var mathvariant = this.stack.env.mathvariant;
          var text = ParseUtil_js_1.default.internalText(this, this.text, mathvariant ? { mathvariant } : {});
          this.text = "";
          this.Push(text);
        }
      };
      TextParser2.prototype.Push = function(mml) {
        if (this.text) {
          this.saveText();
        }
        if (mml instanceof BaseItems_js_1.StopItem) {
          return _super.prototype.Push.call(this, mml);
        }
        if (mml instanceof BaseItems_js_1.StyleItem) {
          this.stack.env.mathcolor = this.stack.env.color;
          return;
        }
        if (mml instanceof MmlNode_js_1.AbstractMmlNode) {
          this.addAttributes(mml);
          this.nodes.push(mml);
        }
      };
      TextParser2.prototype.PushMath = function(mml) {
        var e_1, _a;
        var env = this.stack.env;
        if (!mml.isKind("TeXAtom")) {
          mml = this.create("node", "TeXAtom", [mml]);
        }
        try {
          for (var _b = __values(["mathsize", "mathcolor"]), _c = _b.next(); !_c.done; _c = _b.next()) {
            var name_1 = _c.value;
            if (env[name_1] && !mml.attributes.getExplicit(name_1)) {
              if (!mml.isToken && !mml.isKind("mstyle")) {
                mml = this.create("node", "mstyle", [mml]);
              }
              NodeUtil_js_1.default.setAttribute(mml, name_1, env[name_1]);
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
        if (mml.isInferred) {
          mml = this.create("node", "mrow", mml.childNodes);
        }
        this.nodes.push(mml);
      };
      TextParser2.prototype.addAttributes = function(mml) {
        var e_2, _a;
        var env = this.stack.env;
        if (!mml.isToken)
          return;
        try {
          for (var _b = __values(["mathsize", "mathcolor", "mathvariant"]), _c = _b.next(); !_c.done; _c = _b.next()) {
            var name_2 = _c.value;
            if (env[name_2] && !mml.attributes.getExplicit(name_2)) {
              NodeUtil_js_1.default.setAttribute(mml, name_2, env[name_2]);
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
      };
      TextParser2.prototype.ParseTextArg = function(name, env) {
        var text = this.GetArgument(name);
        env = Object.assign(Object.assign({}, this.stack.env), env);
        return new TextParser2(text, env, this.configuration).mml();
      };
      TextParser2.prototype.ParseArg = function(name) {
        return new TextParser2(this.GetArgument(name), this.stack.env, this.configuration).mml();
      };
      TextParser2.prototype.Error = function(id, message) {
        var args = [];
        for (var _i = 2; _i < arguments.length; _i++) {
          args[_i - 2] = arguments[_i];
        }
        throw new (TexError_js_1.default.bind.apply(TexError_js_1.default, __spreadArray([void 0, id, message], __read(args), false)))();
      };
      return TextParser2;
    })(TexParser_js_1.default);
    exports.TextParser = TextParser;
  }
});

// node_modules/mathjax-full/js/input/tex/textcomp/TextcompMappings.js
var require_TextcompMappings = __commonJS({
  "node_modules/mathjax-full/js/input/tex/textcomp/TextcompMappings.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    var SymbolMap_js_1 = require_SymbolMap();
    var TexConstants_js_1 = require_TexConstants();
    var TextMacrosMethods_js_1 = require_TextMacrosMethods();
    var ParseUtil_js_1 = __importDefault(require_ParseUtil());
    var TextParser_js_1 = require_TextParser();
    new SymbolMap_js_1.CommandMap("textcomp-macros", {
      "textasciicircum": ["Insert", "^"],
      "textasciitilde": ["Insert", "~"],
      "textasteriskcentered": ["Insert", "*"],
      "textbackslash": ["Insert", "\\"],
      "textbar": ["Insert", "|"],
      "textbraceleft": ["Insert", "{"],
      "textbraceright": ["Insert", "}"],
      "textbullet": ["Insert", "•"],
      "textdagger": ["Insert", "†"],
      "textdaggerdbl": ["Insert", "‡"],
      "textellipsis": ["Insert", "…"],
      "textemdash": ["Insert", "—"],
      "textendash": ["Insert", "–"],
      "textexclamdown": ["Insert", "¡"],
      "textgreater": ["Insert", ">"],
      "textless": ["Insert", "<"],
      "textordfeminine": ["Insert", "ª"],
      "textordmasculine": ["Insert", "º"],
      "textparagraph": ["Insert", "¶"],
      "textperiodcentered": ["Insert", "·"],
      "textquestiondown": ["Insert", "¿"],
      "textquotedblleft": ["Insert", "“"],
      "textquotedblright": ["Insert", "”"],
      "textquoteleft": ["Insert", "‘"],
      "textquoteright": ["Insert", "’"],
      "textsection": ["Insert", "§"],
      "textunderscore": ["Insert", "_"],
      "textvisiblespace": ["Insert", "␣"],
      "textacutedbl": ["Insert", "˝"],
      "textasciiacute": ["Insert", "´"],
      "textasciibreve": ["Insert", "˘"],
      "textasciicaron": ["Insert", "ˇ"],
      "textasciidieresis": ["Insert", "¨"],
      "textasciimacron": ["Insert", "¯"],
      "textgravedbl": ["Insert", "˵"],
      "texttildelow": ["Insert", "˷"],
      "textbaht": ["Insert", "฿"],
      "textcent": ["Insert", "¢"],
      "textcolonmonetary": ["Insert", "₡"],
      "textcurrency": ["Insert", "¤"],
      "textdollar": ["Insert", "$"],
      "textdong": ["Insert", "₫"],
      "texteuro": ["Insert", "€"],
      "textflorin": ["Insert", "ƒ"],
      "textguarani": ["Insert", "₲"],
      "textlira": ["Insert", "₤"],
      "textnaira": ["Insert", "₦"],
      "textpeso": ["Insert", "₱"],
      "textsterling": ["Insert", "£"],
      "textwon": ["Insert", "₩"],
      "textyen": ["Insert", "¥"],
      "textcircledP": ["Insert", "℗"],
      "textcompwordmark": ["Insert", "\u200c"],
      "textcopyleft": ["Insert", "🄯"],
      "textcopyright": ["Insert", "©"],
      "textregistered": ["Insert", "®"],
      "textservicemark": ["Insert", "℠"],
      "texttrademark": ["Insert", "™"],
      "textbardbl": ["Insert", "‖"],
      "textbigcircle": ["Insert", "◯"],
      "textblank": ["Insert", "␢"],
      "textbrokenbar": ["Insert", "¦"],
      "textdiscount": ["Insert", "⁒"],
      "textestimated": ["Insert", "℮"],
      "textinterrobang": ["Insert", "‽"],
      "textinterrobangdown": ["Insert", "⸘"],
      "textmusicalnote": ["Insert", "♪"],
      "textnumero": ["Insert", "№"],
      "textopenbullet": ["Insert", "◦"],
      "textpertenthousand": ["Insert", "‱"],
      "textperthousand": ["Insert", "‰"],
      "textrecipe": ["Insert", "℞"],
      "textreferencemark": ["Insert", "※"],
      "textlangle": ["Insert", "〈"],
      "textrangle": ["Insert", "〉"],
      "textlbrackdbl": ["Insert", "⟦"],
      "textrbrackdbl": ["Insert", "⟧"],
      "textlquill": ["Insert", "⁅"],
      "textrquill": ["Insert", "⁆"],
      "textcelsius": ["Insert", "℃"],
      "textdegree": ["Insert", "°"],
      "textdiv": ["Insert", "÷"],
      "textdownarrow": ["Insert", "↓"],
      "textfractionsolidus": ["Insert", "⁄"],
      "textleftarrow": ["Insert", "←"],
      "textlnot": ["Insert", "¬"],
      "textmho": ["Insert", "℧"],
      "textminus": ["Insert", "−"],
      "textmu": ["Insert", "µ"],
      "textohm": ["Insert", "Ω"],
      "textonehalf": ["Insert", "½"],
      "textonequarter": ["Insert", "¼"],
      "textonesuperior": ["Insert", "¹"],
      "textpm": ["Insert", "±"],
      "textrightarrow": ["Insert", "→"],
      "textsurd": ["Insert", "√"],
      "textthreequarters": ["Insert", "¾"],
      "textthreesuperior": ["Insert", "³"],
      "texttimes": ["Insert", "×"],
      "texttwosuperior": ["Insert", "²"],
      "textuparrow": ["Insert", "↑"],
      "textborn": ["Insert", "*"],
      "textdied": ["Insert", "†"],
      "textdivorced": ["Insert", "⚮"],
      "textmarried": ["Insert", "⚭"],
      "textcentoldstyle": ["Insert", "¢", TexConstants_js_1.TexConstant.Variant.OLDSTYLE],
      "textdollaroldstyle": ["Insert", "$", TexConstants_js_1.TexConstant.Variant.OLDSTYLE],
      "textzerooldstyle": ["Insert", "0", TexConstants_js_1.TexConstant.Variant.OLDSTYLE],
      "textoneoldstyle": ["Insert", "1", TexConstants_js_1.TexConstant.Variant.OLDSTYLE],
      "texttwooldstyle": ["Insert", "2", TexConstants_js_1.TexConstant.Variant.OLDSTYLE],
      "textthreeoldstyle": ["Insert", "3", TexConstants_js_1.TexConstant.Variant.OLDSTYLE],
      "textfouroldstyle": ["Insert", "4", TexConstants_js_1.TexConstant.Variant.OLDSTYLE],
      "textfiveoldstyle": ["Insert", "5", TexConstants_js_1.TexConstant.Variant.OLDSTYLE],
      "textsixoldstyle": ["Insert", "6", TexConstants_js_1.TexConstant.Variant.OLDSTYLE],
      "textsevenoldstyle": ["Insert", "7", TexConstants_js_1.TexConstant.Variant.OLDSTYLE],
      "texteightoldstyle": ["Insert", "8", TexConstants_js_1.TexConstant.Variant.OLDSTYLE],
      "textnineoldstyle": ["Insert", "9", TexConstants_js_1.TexConstant.Variant.OLDSTYLE]
    }, {
      Insert: function(parser, name, c, font) {
        if (parser instanceof TextParser_js_1.TextParser) {
          if (!font) {
            TextMacrosMethods_js_1.TextMacrosMethods.Insert(parser, name, c);
            return;
          }
          parser.saveText();
        }
        parser.Push(ParseUtil_js_1.default.internalText(parser, c, font ? { mathvariant: font } : {}));
      }
    });
  }
});

// node_modules/mathjax-full/js/input/tex/textcomp/TextcompConfiguration.js
var require_TextcompConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/textcomp/TextcompConfiguration.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.TextcompConfiguration = void 0;
    var Configuration_js_1 = require_Configuration();
    require_TextcompMappings();
    exports.TextcompConfiguration = Configuration_js_1.Configuration.create("textcomp", {
      handler: { macro: ["textcomp-macros"] }
    });
  }
});

// node_modules/mathjax-full/js/input/tex/textmacros/TextMacrosMappings.js
var require_TextMacrosMappings = __commonJS({
  "node_modules/mathjax-full/js/input/tex/textmacros/TextMacrosMappings.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var SymbolMap_js_1 = require_SymbolMap();
    var TexConstants_js_1 = require_TexConstants();
    var TextMacrosMethods_js_1 = require_TextMacrosMethods();
    var lengths_js_1 = require_lengths();
    new SymbolMap_js_1.MacroMap("text-special", {
      "$": "Math",
      "%": "Comment",
      "^": "MathModeOnly",
      "_": "MathModeOnly",
      "&": "Misplaced",
      "#": "Misplaced",
      "~": "Tilde",
      " ": "Space",
      "	": "Space",
      "\r": "Space",
      "\n": "Space",
      " ": "Tilde",
      "{": "OpenBrace",
      "}": "CloseBrace",
      "`": "OpenQuote",
      "'": "CloseQuote"
    }, TextMacrosMethods_js_1.TextMacrosMethods);
    new SymbolMap_js_1.CommandMap("text-macros", {
      "(": "Math",
      "$": "SelfQuote",
      "_": "SelfQuote",
      "%": "SelfQuote",
      "{": "SelfQuote",
      "}": "SelfQuote",
      " ": "SelfQuote",
      "&": "SelfQuote",
      "#": "SelfQuote",
      "\\": "SelfQuote",
      "'": ["Accent", "´"],
      "’": ["Accent", "´"],
      "`": ["Accent", "`"],
      "‘": ["Accent", "`"],
      "^": ["Accent", "^"],
      '"': ["Accent", "¨"],
      "~": ["Accent", "~"],
      "=": ["Accent", "¯"],
      ".": ["Accent", "˙"],
      "u": ["Accent", "˘"],
      "v": ["Accent", "ˇ"],
      emph: "Emph",
      rm: ["SetFont", TexConstants_js_1.TexConstant.Variant.NORMAL],
      mit: ["SetFont", TexConstants_js_1.TexConstant.Variant.ITALIC],
      oldstyle: ["SetFont", TexConstants_js_1.TexConstant.Variant.OLDSTYLE],
      cal: ["SetFont", TexConstants_js_1.TexConstant.Variant.CALLIGRAPHIC],
      it: ["SetFont", "-tex-mathit"],
      bf: ["SetFont", TexConstants_js_1.TexConstant.Variant.BOLD],
      bbFont: ["SetFont", TexConstants_js_1.TexConstant.Variant.DOUBLESTRUCK],
      scr: ["SetFont", TexConstants_js_1.TexConstant.Variant.SCRIPT],
      frak: ["SetFont", TexConstants_js_1.TexConstant.Variant.FRAKTUR],
      sf: ["SetFont", TexConstants_js_1.TexConstant.Variant.SANSSERIF],
      tt: ["SetFont", TexConstants_js_1.TexConstant.Variant.MONOSPACE],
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
      Bbb: ["Macro", "{\\bbFont #1}", 1],
      textnormal: ["Macro", "{\\rm #1}", 1],
      textup: ["Macro", "{\\rm #1}", 1],
      textrm: ["Macro", "{\\rm #1}", 1],
      textit: ["Macro", "{\\it #1}", 1],
      textbf: ["Macro", "{\\bf #1}", 1],
      textsf: ["Macro", "{\\sf #1}", 1],
      texttt: ["Macro", "{\\tt #1}", 1],
      dagger: ["Insert", "†"],
      ddagger: ["Insert", "‡"],
      S: ["Insert", "§"],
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
      color: "CheckAutoload",
      textcolor: "CheckAutoload",
      colorbox: "CheckAutoload",
      fcolorbox: "CheckAutoload",
      href: "CheckAutoload",
      style: "CheckAutoload",
      class: "CheckAutoload",
      cssId: "CheckAutoload",
      unicode: "CheckAutoload",
      ref: ["HandleRef", false],
      eqref: ["HandleRef", true]
    }, TextMacrosMethods_js_1.TextMacrosMethods);
  }
});

// node_modules/mathjax-full/js/input/tex/textmacros/TextMacrosConfiguration.js
var require_TextMacrosConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/textmacros/TextMacrosConfiguration.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    var _a;
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.TextMacrosConfiguration = exports.TextBaseConfiguration = void 0;
    var Configuration_js_1 = require_Configuration();
    var ParseOptions_js_1 = __importDefault(require_ParseOptions());
    var Tags_js_1 = require_Tags();
    var BaseItems_js_1 = require_BaseItems();
    var TextParser_js_1 = require_TextParser();
    var TextMacrosMethods_js_1 = require_TextMacrosMethods();
    require_TextMacrosMappings();
    exports.TextBaseConfiguration = Configuration_js_1.Configuration.create("text-base", {
      parser: "text",
      handler: {
        character: ["command", "text-special"],
        macro: ["text-macros"]
      },
      fallback: {
        character: function(parser, c) {
          parser.text += c;
        },
        macro: function(parser, name) {
          var texParser = parser.texParser;
          var macro = texParser.lookup("macro", name);
          if (macro && macro._func !== TextMacrosMethods_js_1.TextMacrosMethods.Macro) {
            parser.Error("MathMacro", "%1 is only supported in math mode", "\\" + name);
          }
          texParser.parse("macro", [parser, name]);
        }
      },
      items: (_a = {}, _a[BaseItems_js_1.StartItem.prototype.kind] = BaseItems_js_1.StartItem, _a[BaseItems_js_1.StopItem.prototype.kind] = BaseItems_js_1.StopItem, _a[BaseItems_js_1.MmlItem.prototype.kind] = BaseItems_js_1.MmlItem, _a[BaseItems_js_1.StyleItem.prototype.kind] = BaseItems_js_1.StyleItem, _a)
    });
    function internalMath(parser, text, level, mathvariant) {
      var config = parser.configuration.packageData.get("textmacros");
      if (!(parser instanceof TextParser_js_1.TextParser)) {
        config.texParser = parser;
      }
      return [new TextParser_js_1.TextParser(text, mathvariant ? { mathvariant } : {}, config.parseOptions, level).mml()];
    }
    exports.TextMacrosConfiguration = Configuration_js_1.Configuration.create("textmacros", {
      config: function(_config, jax) {
        var textConf = new Configuration_js_1.ParserConfiguration(jax.parseOptions.options.textmacros.packages, ["tex", "text"]);
        textConf.init();
        var parseOptions = new ParseOptions_js_1.default(textConf, []);
        parseOptions.options = jax.parseOptions.options;
        textConf.config(jax);
        Tags_js_1.TagsFactory.addTags(textConf.tags);
        parseOptions.tags = Tags_js_1.TagsFactory.getDefault();
        parseOptions.tags.configuration = parseOptions;
        parseOptions.packageData = jax.parseOptions.packageData;
        parseOptions.packageData.set("textmacros", { parseOptions, jax, texParser: null });
        parseOptions.options.internalMath = internalMath;
      },
      preprocessors: [function(data) {
        var config = data.data.packageData.get("textmacros");
        config.parseOptions.nodeFactory.setMmlFactory(config.jax.mmlFactory);
      }],
      options: {
        textmacros: {
          packages: ["text-base"]
        }
      }
    });
  }
});

// node_modules/mathjax-full/js/input/tex/upgreek/UpgreekConfiguration.js
var require_UpgreekConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/upgreek/UpgreekConfiguration.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.UpgreekConfiguration = void 0;
    var Configuration_js_1 = require_Configuration();
    var SymbolMap_js_1 = require_SymbolMap();
    var TexConstants_js_1 = require_TexConstants();
    function mathchar0miNormal(parser, mchar) {
      var def = mchar.attributes || {};
      def.mathvariant = TexConstants_js_1.TexConstant.Variant.NORMAL;
      var node = parser.create("token", "mi", def, mchar.char);
      parser.Push(node);
    }
    new SymbolMap_js_1.CharacterMap("upgreek", mathchar0miNormal, {
      upalpha: "α",
      upbeta: "β",
      upgamma: "γ",
      updelta: "δ",
      upepsilon: "ϵ",
      upzeta: "ζ",
      upeta: "η",
      uptheta: "θ",
      upiota: "ι",
      upkappa: "κ",
      uplambda: "λ",
      upmu: "μ",
      upnu: "ν",
      upxi: "ξ",
      upomicron: "ο",
      uppi: "π",
      uprho: "ρ",
      upsigma: "σ",
      uptau: "τ",
      upupsilon: "υ",
      upphi: "ϕ",
      upchi: "χ",
      uppsi: "ψ",
      upomega: "ω",
      upvarepsilon: "ε",
      upvartheta: "ϑ",
      upvarpi: "ϖ",
      upvarrho: "ϱ",
      upvarsigma: "ς",
      upvarphi: "φ",
      Upgamma: "Γ",
      Updelta: "Δ",
      Uptheta: "Θ",
      Uplambda: "Λ",
      Upxi: "Ξ",
      Uppi: "Π",
      Upsigma: "Σ",
      Upupsilon: "Υ",
      Upphi: "Φ",
      Uppsi: "Ψ",
      Upomega: "Ω"
    });
    exports.UpgreekConfiguration = Configuration_js_1.Configuration.create("upgreek", {
      handler: { macro: ["upgreek"] }
    });
  }
});

// node_modules/mathjax-full/js/input/tex/unicode/UnicodeConfiguration.js
var require_UnicodeConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/unicode/UnicodeConfiguration.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.UnicodeConfiguration = exports.UnicodeMethods = void 0;
    var Configuration_js_1 = require_Configuration();
    var TexError_js_1 = __importDefault(require_TexError());
    var SymbolMap_js_1 = require_SymbolMap();
    var ParseUtil_js_1 = __importDefault(require_ParseUtil());
    var NodeUtil_js_1 = __importDefault(require_NodeUtil());
    var Entities_js_1 = require_Entities();
    exports.UnicodeMethods = {};
    var UnicodeCache = {};
    exports.UnicodeMethods.Unicode = function(parser, name) {
      var HD = parser.GetBrackets(name);
      var HDsplit = null;
      var font = null;
      if (HD) {
        if (HD.replace(/ /g, "").match(/^(\d+(\.\d*)?|\.\d+),(\d+(\.\d*)?|\.\d+)$/)) {
          HDsplit = HD.replace(/ /g, "").split(/,/);
          font = parser.GetBrackets(name);
        } else {
          font = HD;
        }
      }
      var n = ParseUtil_js_1.default.trimSpaces(parser.GetArgument(name)).replace(/^0x/, "x");
      if (!n.match(/^(x[0-9A-Fa-f]+|[0-9]+)$/)) {
        throw new TexError_js_1.default("BadUnicode", "Argument to \\unicode must be a number");
      }
      var N = parseInt(n.match(/^x/) ? "0" + n : n);
      if (!UnicodeCache[N]) {
        UnicodeCache[N] = [800, 200, font, N];
      } else if (!font) {
        font = UnicodeCache[N][2];
      }
      if (HDsplit) {
        UnicodeCache[N][0] = Math.floor(parseFloat(HDsplit[0]) * 1e3);
        UnicodeCache[N][1] = Math.floor(parseFloat(HDsplit[1]) * 1e3);
      }
      var variant = parser.stack.env.font;
      var def = {};
      if (font) {
        UnicodeCache[N][2] = def.fontfamily = font.replace(/'/g, "'");
        if (variant) {
          if (variant.match(/bold/)) {
            def.fontweight = "bold";
          }
          if (variant.match(/italic|-mathit/)) {
            def.fontstyle = "italic";
          }
        }
      } else if (variant) {
        def.mathvariant = variant;
      }
      var node = parser.create("token", "mtext", def, (0, Entities_js_1.numeric)(n));
      NodeUtil_js_1.default.setProperty(node, "unicode", true);
      parser.Push(node);
    };
    new SymbolMap_js_1.CommandMap("unicode", { unicode: "Unicode" }, exports.UnicodeMethods);
    exports.UnicodeConfiguration = Configuration_js_1.Configuration.create("unicode", { handler: { macro: ["unicode"] } });
  }
});

// node_modules/mathjax-full/js/input/tex/verb/VerbConfiguration.js
var require_VerbConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/verb/VerbConfiguration.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.VerbConfiguration = exports.VerbMethods = void 0;
    var Configuration_js_1 = require_Configuration();
    var TexConstants_js_1 = require_TexConstants();
    var SymbolMap_js_1 = require_SymbolMap();
    var TexError_js_1 = __importDefault(require_TexError());
    exports.VerbMethods = {};
    exports.VerbMethods.Verb = function(parser, name) {
      var c = parser.GetNext();
      var start = ++parser.i;
      if (c === "") {
        throw new TexError_js_1.default("MissingArgFor", "Missing argument for %1", name);
      }
      while (parser.i < parser.string.length && parser.string.charAt(parser.i) !== c) {
        parser.i++;
      }
      if (parser.i === parser.string.length) {
        throw new TexError_js_1.default("NoClosingDelim", "Can't find closing delimiter for %1", parser.currentCS);
      }
      var text = parser.string.slice(start, parser.i).replace(/ /g, " ");
      parser.i++;
      parser.Push(parser.create("token", "mtext", { mathvariant: TexConstants_js_1.TexConstant.Variant.MONOSPACE }, text));
    };
    new SymbolMap_js_1.CommandMap("verb", { verb: "Verb" }, exports.VerbMethods);
    exports.VerbConfiguration = Configuration_js_1.Configuration.create("verb", { handler: { macro: ["verb"] } });
  }
});

// node_modules/mathjax-full/js/input/tex/AllPackages.js
var require_AllPackages = __commonJS({
  "node_modules/mathjax-full/js/input/tex/AllPackages.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.AllPackages = void 0;
    require_BaseConfiguration();
    require_ActionConfiguration();
    require_AmsConfiguration();
    require_AmsCdConfiguration();
    require_BboxConfiguration();
    require_BoldsymbolConfiguration();
    require_BraketConfiguration();
    require_BussproofsConfiguration();
    require_CancelConfiguration();
    require_CasesConfiguration();
    require_CenternotConfiguration();
    require_ColorConfiguration();
    require_ColorV2Configuration();
    require_ColortblConfiguration();
    require_ConfigMacrosConfiguration();
    require_EmpheqConfiguration();
    require_EncloseConfiguration();
    require_ExtpfeilConfiguration();
    require_GensymbConfiguration();
    require_HtmlConfiguration();
    require_MathtoolsConfiguration();
    require_MhchemConfiguration();
    require_NewcommandConfiguration();
    require_NoErrorsConfiguration();
    require_NoUndefinedConfiguration();
    require_PhysicsConfiguration();
    require_SetOptionsConfiguration();
    require_TagFormatConfiguration();
    require_TextcompConfiguration();
    require_TextMacrosConfiguration();
    require_UpgreekConfiguration();
    require_UnicodeConfiguration();
    require_VerbConfiguration();
    if (typeof MathJax !== "undefined" && MathJax.loader) {
      MathJax.loader.preLoad("[tex]/action", "[tex]/ams", "[tex]/amscd", "[tex]/bbox", "[tex]/boldsymbol", "[tex]/braket", "[tex]/bussproofs", "[tex]/cancel", "[tex]/cases", "[tex]/centernot", "[tex]/color", "[tex]/colorv2", "[tex]/colortbl", "[tex]/empheq", "[tex]/enclose", "[tex]/extpfeil", "[tex]/gensymb", "[tex]/html", "[tex]/mathtools", "[tex]/mhchem", "[tex]/newcommand", "[tex]/noerrors", "[tex]/noundefined", "[tex]/physics", "[tex]/upgreek", "[tex]/unicode", "[tex]/verb", "[tex]/configmacros", "[tex]/tagformat", "[tex]/textcomp", "[tex]/textmacros", "[tex]/setoptions");
    }
    exports.AllPackages = [
      "base",
      "action",
      "ams",
      "amscd",
      "bbox",
      "boldsymbol",
      "braket",
      "bussproofs",
      "cancel",
      "cases",
      "centernot",
      "color",
      "colortbl",
      "empheq",
      "enclose",
      "extpfeil",
      "gensymb",
      "html",
      "mathtools",
      "mhchem",
      "newcommand",
      "noerrors",
      "noundefined",
      "upgreek",
      "unicode",
      "verb",
      "configmacros",
      "tagformat",
      "textcomp",
      "textmacros"
    ];
  }
});

// math-entry.js
var import_mathjax = __toESM(require_mathjax(), 1);
var import_tex = __toESM(require_tex(), 1);
var import_svg = __toESM(require_svg(), 1);
var import_liteAdaptor = __toESM(require_liteAdaptor(), 1);
var import_html = __toESM(require_html(), 1);
var import_AllPackages = __toESM(require_AllPackages(), 1);
var adaptor = null;
var docs = {};
function docOf(kind) {
  if (!adaptor) {
    adaptor = (0, import_liteAdaptor.liteAdaptor)();
    (0, import_html.RegisterHTMLHandler)(adaptor);
  }
  if (docs[kind]) return docs[kind];
  const skip = ["bussproofs", "require", "autoload", ...kind === "standard" ? [] : ["noundefined"]];
  const packages = [...import_AllPackages.AllPackages.filter((p) => !skip.includes(p)), ...kind === "physics" ? ["physics"] : []];
  return docs[kind] = import_mathjax.mathjax.document("", {
    InputJax: new import_tex.TeX({ packages, formatError: (_jax, err) => {
      throw new Error(err.message);
    } }),
    OutputJax: new import_svg.SVG({ fontCache: "local" })
  });
}
var UNDEFINED = /^Undefined control sequence/;
function texToSvg(tex, display = true) {
  let node;
  for (const kind of ["strict", "physics", "standard"]) {
    try {
      node = docOf(kind).convert(tex, { display });
      break;
    } catch (err) {
      if (kind === "standard" || !UNDEFINED.test(err.message)) throw err;
    }
  }
  const svgNode = adaptor.firstChild(node);
  return adaptor.outerHTML(svgNode);
}
export {
  texToSvg
};
