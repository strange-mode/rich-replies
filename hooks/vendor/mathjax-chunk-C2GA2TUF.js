import {
  __commonJS
} from "./mathjax-chunk-SGZTTA2A.js";

// node_modules/mathjax-full/js/util/string.js
var require_string = __commonJS({
  "node_modules/mathjax-full/js/util/string.js"(exports) {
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
    exports.split = exports.isPercent = exports.unicodeString = exports.unicodeChars = exports.quotePattern = exports.sortLength = void 0;
    function sortLength(a, b) {
      return a.length !== b.length ? b.length - a.length : a === b ? 0 : a < b ? -1 : 1;
    }
    exports.sortLength = sortLength;
    function quotePattern(text) {
      return text.replace(/([\^$(){}+*?\-|\[\]\:\\])/g, "\\$1");
    }
    exports.quotePattern = quotePattern;
    function unicodeChars(text) {
      return Array.from(text).map(function(c) {
        return c.codePointAt(0);
      });
    }
    exports.unicodeChars = unicodeChars;
    function unicodeString(data) {
      return String.fromCodePoint.apply(String, __spreadArray([], __read(data), false));
    }
    exports.unicodeString = unicodeString;
    function isPercent(x) {
      return !!x.match(/%\s*$/);
    }
    exports.isPercent = isPercent;
    function split(x) {
      return x.trim().split(/\s+/);
    }
    exports.split = split;
  }
});

// node_modules/mathjax-full/js/core/MmlTree/Attributes.js
var require_Attributes = __commonJS({
  "node_modules/mathjax-full/js/core/MmlTree/Attributes.js"(exports) {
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
    exports.Attributes = exports.INHERIT = void 0;
    exports.INHERIT = "_inherit_";
    var Attributes = (function() {
      function Attributes2(defaults, global) {
        this.global = global;
        this.defaults = Object.create(global);
        this.inherited = Object.create(this.defaults);
        this.attributes = Object.create(this.inherited);
        Object.assign(this.defaults, defaults);
      }
      Attributes2.prototype.set = function(name, value) {
        this.attributes[name] = value;
      };
      Attributes2.prototype.setList = function(list) {
        Object.assign(this.attributes, list);
      };
      Attributes2.prototype.get = function(name) {
        var value = this.attributes[name];
        if (value === exports.INHERIT) {
          value = this.global[name];
        }
        return value;
      };
      Attributes2.prototype.getExplicit = function(name) {
        if (!this.attributes.hasOwnProperty(name)) {
          return void 0;
        }
        return this.attributes[name];
      };
      Attributes2.prototype.getList = function() {
        var e_1, _a;
        var names = [];
        for (var _i = 0; _i < arguments.length; _i++) {
          names[_i] = arguments[_i];
        }
        var values = {};
        try {
          for (var names_1 = __values(names), names_1_1 = names_1.next(); !names_1_1.done; names_1_1 = names_1.next()) {
            var name_1 = names_1_1.value;
            values[name_1] = this.get(name_1);
          }
        } catch (e_1_1) {
          e_1 = { error: e_1_1 };
        } finally {
          try {
            if (names_1_1 && !names_1_1.done && (_a = names_1.return)) _a.call(names_1);
          } finally {
            if (e_1) throw e_1.error;
          }
        }
        return values;
      };
      Attributes2.prototype.setInherited = function(name, value) {
        this.inherited[name] = value;
      };
      Attributes2.prototype.getInherited = function(name) {
        return this.inherited[name];
      };
      Attributes2.prototype.getDefault = function(name) {
        return this.defaults[name];
      };
      Attributes2.prototype.isSet = function(name) {
        return this.attributes.hasOwnProperty(name) || this.inherited.hasOwnProperty(name);
      };
      Attributes2.prototype.hasDefault = function(name) {
        return name in this.defaults;
      };
      Attributes2.prototype.getExplicitNames = function() {
        return Object.keys(this.attributes);
      };
      Attributes2.prototype.getInheritedNames = function() {
        return Object.keys(this.inherited);
      };
      Attributes2.prototype.getDefaultNames = function() {
        return Object.keys(this.defaults);
      };
      Attributes2.prototype.getGlobalNames = function() {
        return Object.keys(this.global);
      };
      Attributes2.prototype.getAllAttributes = function() {
        return this.attributes;
      };
      Attributes2.prototype.getAllInherited = function() {
        return this.inherited;
      };
      Attributes2.prototype.getAllDefaults = function() {
        return this.defaults;
      };
      Attributes2.prototype.getAllGlobals = function() {
        return this.global;
      };
      return Attributes2;
    })();
    exports.Attributes = Attributes;
  }
});

// node_modules/mathjax-full/js/core/Tree/Node.js
var require_Node = __commonJS({
  "node_modules/mathjax-full/js/core/Tree/Node.js"(exports) {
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
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.AbstractEmptyNode = exports.AbstractNode = void 0;
    var AbstractNode = (function() {
      function AbstractNode2(factory, properties, children) {
        var e_1, _a;
        if (properties === void 0) {
          properties = {};
        }
        if (children === void 0) {
          children = [];
        }
        this.factory = factory;
        this.parent = null;
        this.properties = {};
        this.childNodes = [];
        try {
          for (var _b = __values(Object.keys(properties)), _c = _b.next(); !_c.done; _c = _b.next()) {
            var name_1 = _c.value;
            this.setProperty(name_1, properties[name_1]);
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
        if (children.length) {
          this.setChildren(children);
        }
      }
      Object.defineProperty(AbstractNode2.prototype, "kind", {
        get: function() {
          return "unknown";
        },
        enumerable: false,
        configurable: true
      });
      AbstractNode2.prototype.setProperty = function(name, value) {
        this.properties[name] = value;
      };
      AbstractNode2.prototype.getProperty = function(name) {
        return this.properties[name];
      };
      AbstractNode2.prototype.getPropertyNames = function() {
        return Object.keys(this.properties);
      };
      AbstractNode2.prototype.getAllProperties = function() {
        return this.properties;
      };
      AbstractNode2.prototype.removeProperty = function() {
        var e_2, _a;
        var names = [];
        for (var _i = 0; _i < arguments.length; _i++) {
          names[_i] = arguments[_i];
        }
        try {
          for (var names_1 = __values(names), names_1_1 = names_1.next(); !names_1_1.done; names_1_1 = names_1.next()) {
            var name_2 = names_1_1.value;
            delete this.properties[name_2];
          }
        } catch (e_2_1) {
          e_2 = { error: e_2_1 };
        } finally {
          try {
            if (names_1_1 && !names_1_1.done && (_a = names_1.return)) _a.call(names_1);
          } finally {
            if (e_2) throw e_2.error;
          }
        }
      };
      AbstractNode2.prototype.isKind = function(kind) {
        return this.factory.nodeIsKind(this, kind);
      };
      AbstractNode2.prototype.setChildren = function(children) {
        var e_3, _a;
        this.childNodes = [];
        try {
          for (var children_1 = __values(children), children_1_1 = children_1.next(); !children_1_1.done; children_1_1 = children_1.next()) {
            var child = children_1_1.value;
            this.appendChild(child);
          }
        } catch (e_3_1) {
          e_3 = { error: e_3_1 };
        } finally {
          try {
            if (children_1_1 && !children_1_1.done && (_a = children_1.return)) _a.call(children_1);
          } finally {
            if (e_3) throw e_3.error;
          }
        }
      };
      AbstractNode2.prototype.appendChild = function(child) {
        this.childNodes.push(child);
        child.parent = this;
        return child;
      };
      AbstractNode2.prototype.replaceChild = function(newChild, oldChild) {
        var i = this.childIndex(oldChild);
        if (i !== null) {
          this.childNodes[i] = newChild;
          newChild.parent = this;
          oldChild.parent = null;
        }
        return newChild;
      };
      AbstractNode2.prototype.removeChild = function(child) {
        var i = this.childIndex(child);
        if (i !== null) {
          this.childNodes.splice(i, 1);
          child.parent = null;
        }
        return child;
      };
      AbstractNode2.prototype.childIndex = function(node) {
        var i = this.childNodes.indexOf(node);
        return i === -1 ? null : i;
      };
      AbstractNode2.prototype.copy = function() {
        var e_4, _a;
        var node = this.factory.create(this.kind);
        node.properties = __assign({}, this.properties);
        try {
          for (var _b = __values(this.childNodes || []), _c = _b.next(); !_c.done; _c = _b.next()) {
            var child = _c.value;
            if (child) {
              node.appendChild(child.copy());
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
        return node;
      };
      AbstractNode2.prototype.findNodes = function(kind) {
        var nodes = [];
        this.walkTree(function(node) {
          if (node.isKind(kind)) {
            nodes.push(node);
          }
        });
        return nodes;
      };
      AbstractNode2.prototype.walkTree = function(func, data) {
        var e_5, _a;
        func(this, data);
        try {
          for (var _b = __values(this.childNodes), _c = _b.next(); !_c.done; _c = _b.next()) {
            var child = _c.value;
            if (child) {
              child.walkTree(func, data);
            }
          }
        } catch (e_5_1) {
          e_5 = { error: e_5_1 };
        } finally {
          try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
          } finally {
            if (e_5) throw e_5.error;
          }
        }
        return data;
      };
      AbstractNode2.prototype.toString = function() {
        return this.kind + "(" + this.childNodes.join(",") + ")";
      };
      return AbstractNode2;
    })();
    exports.AbstractNode = AbstractNode;
    var AbstractEmptyNode = (function(_super) {
      __extends(AbstractEmptyNode2, _super);
      function AbstractEmptyNode2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      AbstractEmptyNode2.prototype.setChildren = function(_children) {
      };
      AbstractEmptyNode2.prototype.appendChild = function(child) {
        return child;
      };
      AbstractEmptyNode2.prototype.replaceChild = function(_newChild, oldChild) {
        return oldChild;
      };
      AbstractEmptyNode2.prototype.childIndex = function(_node) {
        return null;
      };
      AbstractEmptyNode2.prototype.walkTree = function(func, data) {
        func(this, data);
        return data;
      };
      AbstractEmptyNode2.prototype.toString = function() {
        return this.kind;
      };
      return AbstractEmptyNode2;
    })(AbstractNode);
    exports.AbstractEmptyNode = AbstractEmptyNode;
  }
});

// node_modules/mathjax-full/js/core/MmlTree/MmlNode.js
var require_MmlNode = __commonJS({
  "node_modules/mathjax-full/js/core/MmlTree/MmlNode.js"(exports) {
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
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.XMLNode = exports.TextNode = exports.AbstractMmlEmptyNode = exports.AbstractMmlBaseNode = exports.AbstractMmlLayoutNode = exports.AbstractMmlTokenNode = exports.AbstractMmlNode = exports.indentAttributes = exports.TEXCLASSNAMES = exports.TEXCLASS = void 0;
    var Attributes_js_1 = require_Attributes();
    var Node_js_1 = require_Node();
    exports.TEXCLASS = {
      ORD: 0,
      OP: 1,
      BIN: 2,
      REL: 3,
      OPEN: 4,
      CLOSE: 5,
      PUNCT: 6,
      INNER: 7,
      VCENTER: 8,
      NONE: -1
    };
    exports.TEXCLASSNAMES = ["ORD", "OP", "BIN", "REL", "OPEN", "CLOSE", "PUNCT", "INNER", "VCENTER"];
    var TEXSPACELENGTH = ["", "thinmathspace", "mediummathspace", "thickmathspace"];
    var TEXSPACE = [
      [0, -1, 2, 3, 0, 0, 0, 1],
      [-1, -1, 0, 3, 0, 0, 0, 1],
      [2, 2, 0, 0, 2, 0, 0, 2],
      [3, 3, 0, 0, 3, 0, 0, 3],
      [0, 0, 0, 0, 0, 0, 0, 0],
      [0, -1, 2, 3, 0, 0, 0, 1],
      [1, 1, 0, 1, 1, 1, 1, 1],
      [1, -1, 2, 3, 1, 0, 1, 1]
    ];
    exports.indentAttributes = [
      "indentalign",
      "indentalignfirst",
      "indentshift",
      "indentshiftfirst"
    ];
    var AbstractMmlNode = (function(_super) {
      __extends(AbstractMmlNode2, _super);
      function AbstractMmlNode2(factory, attributes, children) {
        if (attributes === void 0) {
          attributes = {};
        }
        if (children === void 0) {
          children = [];
        }
        var _this = _super.call(this, factory) || this;
        _this.prevClass = null;
        _this.prevLevel = null;
        _this.texclass = null;
        if (_this.arity < 0) {
          _this.childNodes = [factory.create("inferredMrow")];
          _this.childNodes[0].parent = _this;
        }
        _this.setChildren(children);
        _this.attributes = new Attributes_js_1.Attributes(factory.getNodeClass(_this.kind).defaults, factory.getNodeClass("math").defaults);
        _this.attributes.setList(attributes);
        return _this;
      }
      AbstractMmlNode2.prototype.copy = function(keepIds) {
        var e_1, _a, e_2, _b;
        if (keepIds === void 0) {
          keepIds = false;
        }
        var node = this.factory.create(this.kind);
        node.properties = __assign({}, this.properties);
        if (this.attributes) {
          var attributes = this.attributes.getAllAttributes();
          try {
            for (var _c = __values(Object.keys(attributes)), _d = _c.next(); !_d.done; _d = _c.next()) {
              var name_1 = _d.value;
              if (name_1 !== "id" || keepIds) {
                node.attributes.set(name_1, attributes[name_1]);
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
        }
        if (this.childNodes && this.childNodes.length) {
          var children = this.childNodes;
          if (children.length === 1 && children[0].isInferred) {
            children = children[0].childNodes;
          }
          try {
            for (var children_1 = __values(children), children_1_1 = children_1.next(); !children_1_1.done; children_1_1 = children_1.next()) {
              var child = children_1_1.value;
              if (child) {
                node.appendChild(child.copy());
              } else {
                node.childNodes.push(null);
              }
            }
          } catch (e_2_1) {
            e_2 = { error: e_2_1 };
          } finally {
            try {
              if (children_1_1 && !children_1_1.done && (_b = children_1.return)) _b.call(children_1);
            } finally {
              if (e_2) throw e_2.error;
            }
          }
        }
        return node;
      };
      Object.defineProperty(AbstractMmlNode2.prototype, "texClass", {
        get: function() {
          return this.texclass;
        },
        set: function(texClass) {
          this.texclass = texClass;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(AbstractMmlNode2.prototype, "isToken", {
        get: function() {
          return false;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(AbstractMmlNode2.prototype, "isEmbellished", {
        get: function() {
          return false;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(AbstractMmlNode2.prototype, "isSpacelike", {
        get: function() {
          return false;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(AbstractMmlNode2.prototype, "linebreakContainer", {
        get: function() {
          return false;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(AbstractMmlNode2.prototype, "hasNewLine", {
        get: function() {
          return false;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(AbstractMmlNode2.prototype, "arity", {
        get: function() {
          return Infinity;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(AbstractMmlNode2.prototype, "isInferred", {
        get: function() {
          return false;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(AbstractMmlNode2.prototype, "Parent", {
        get: function() {
          var parent = this.parent;
          while (parent && parent.notParent) {
            parent = parent.Parent;
          }
          return parent;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(AbstractMmlNode2.prototype, "notParent", {
        get: function() {
          return false;
        },
        enumerable: false,
        configurable: true
      });
      AbstractMmlNode2.prototype.setChildren = function(children) {
        if (this.arity < 0) {
          return this.childNodes[0].setChildren(children);
        }
        return _super.prototype.setChildren.call(this, children);
      };
      AbstractMmlNode2.prototype.appendChild = function(child) {
        var e_3, _a;
        var _this = this;
        if (this.arity < 0) {
          this.childNodes[0].appendChild(child);
          return child;
        }
        if (child.isInferred) {
          if (this.arity === Infinity) {
            child.childNodes.forEach(function(node) {
              return _super.prototype.appendChild.call(_this, node);
            });
            return child;
          }
          var original = child;
          child = this.factory.create("mrow");
          child.setChildren(original.childNodes);
          child.attributes = original.attributes;
          try {
            for (var _b = __values(original.getPropertyNames()), _c = _b.next(); !_c.done; _c = _b.next()) {
              var name_2 = _c.value;
              child.setProperty(name_2, original.getProperty(name_2));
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
        return _super.prototype.appendChild.call(this, child);
      };
      AbstractMmlNode2.prototype.replaceChild = function(newChild, oldChild) {
        if (this.arity < 0) {
          this.childNodes[0].replaceChild(newChild, oldChild);
          return newChild;
        }
        return _super.prototype.replaceChild.call(this, newChild, oldChild);
      };
      AbstractMmlNode2.prototype.core = function() {
        return this;
      };
      AbstractMmlNode2.prototype.coreMO = function() {
        return this;
      };
      AbstractMmlNode2.prototype.coreIndex = function() {
        return 0;
      };
      AbstractMmlNode2.prototype.childPosition = function() {
        var e_4, _a;
        var child = this;
        var parent = child.parent;
        while (parent && parent.notParent) {
          child = parent;
          parent = parent.parent;
        }
        if (parent) {
          var i = 0;
          try {
            for (var _b = __values(parent.childNodes), _c = _b.next(); !_c.done; _c = _b.next()) {
              var node = _c.value;
              if (node === child) {
                return i;
              }
              i++;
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
        return null;
      };
      AbstractMmlNode2.prototype.setTeXclass = function(prev) {
        this.getPrevClass(prev);
        return this.texClass != null ? this : prev;
      };
      AbstractMmlNode2.prototype.updateTeXclass = function(core) {
        if (core) {
          this.prevClass = core.prevClass;
          this.prevLevel = core.prevLevel;
          core.prevClass = core.prevLevel = null;
          this.texClass = core.texClass;
        }
      };
      AbstractMmlNode2.prototype.getPrevClass = function(prev) {
        if (prev) {
          this.prevClass = prev.texClass;
          this.prevLevel = prev.attributes.get("scriptlevel");
        }
      };
      AbstractMmlNode2.prototype.texSpacing = function() {
        var prevClass = this.prevClass != null ? this.prevClass : exports.TEXCLASS.NONE;
        var texClass = this.texClass || exports.TEXCLASS.ORD;
        if (prevClass === exports.TEXCLASS.NONE || texClass === exports.TEXCLASS.NONE) {
          return "";
        }
        if (prevClass === exports.TEXCLASS.VCENTER) {
          prevClass = exports.TEXCLASS.ORD;
        }
        if (texClass === exports.TEXCLASS.VCENTER) {
          texClass = exports.TEXCLASS.ORD;
        }
        var space = TEXSPACE[prevClass][texClass];
        if ((this.prevLevel > 0 || this.attributes.get("scriptlevel") > 0) && space >= 0) {
          return "";
        }
        return TEXSPACELENGTH[Math.abs(space)];
      };
      AbstractMmlNode2.prototype.hasSpacingAttributes = function() {
        return this.isEmbellished && this.coreMO().hasSpacingAttributes();
      };
      AbstractMmlNode2.prototype.setInheritedAttributes = function(attributes, display, level, prime) {
        var e_5, _a;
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
        var defaults = this.attributes.getAllDefaults();
        try {
          for (var _b = __values(Object.keys(attributes)), _c = _b.next(); !_c.done; _c = _b.next()) {
            var key = _c.value;
            if (defaults.hasOwnProperty(key) || AbstractMmlNode2.alwaysInherit.hasOwnProperty(key)) {
              var _d = __read(attributes[key], 2), node = _d[0], value = _d[1];
              var noinherit = (AbstractMmlNode2.noInherit[node] || {})[this.kind] || {};
              if (!noinherit[key]) {
                this.attributes.setInherited(key, value);
              }
            }
          }
        } catch (e_5_1) {
          e_5 = { error: e_5_1 };
        } finally {
          try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
          } finally {
            if (e_5) throw e_5.error;
          }
        }
        var displaystyle = this.attributes.getExplicit("displaystyle");
        if (displaystyle === void 0) {
          this.attributes.setInherited("displaystyle", display);
        }
        var scriptlevel = this.attributes.getExplicit("scriptlevel");
        if (scriptlevel === void 0) {
          this.attributes.setInherited("scriptlevel", level);
        }
        if (prime) {
          this.setProperty("texprimestyle", prime);
        }
        var arity = this.arity;
        if (arity >= 0 && arity !== Infinity && (arity === 1 && this.childNodes.length === 0 || arity !== 1 && this.childNodes.length !== arity)) {
          if (arity < this.childNodes.length) {
            this.childNodes = this.childNodes.slice(0, arity);
          } else {
            while (this.childNodes.length < arity) {
              this.appendChild(this.factory.create("mrow"));
            }
          }
        }
        this.setChildInheritedAttributes(attributes, display, level, prime);
      };
      AbstractMmlNode2.prototype.setChildInheritedAttributes = function(attributes, display, level, prime) {
        var e_6, _a;
        try {
          for (var _b = __values(this.childNodes), _c = _b.next(); !_c.done; _c = _b.next()) {
            var child = _c.value;
            child.setInheritedAttributes(attributes, display, level, prime);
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
      };
      AbstractMmlNode2.prototype.addInheritedAttributes = function(current, attributes) {
        var e_7, _a;
        var updated = __assign({}, current);
        try {
          for (var _b = __values(Object.keys(attributes)), _c = _b.next(); !_c.done; _c = _b.next()) {
            var name_3 = _c.value;
            if (name_3 !== "displaystyle" && name_3 !== "scriptlevel" && name_3 !== "style") {
              updated[name_3] = [this.kind, attributes[name_3]];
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
        return updated;
      };
      AbstractMmlNode2.prototype.inheritAttributesFrom = function(node) {
        var attributes = node.attributes;
        var display = attributes.get("displaystyle");
        var scriptlevel = attributes.get("scriptlevel");
        var defaults = !attributes.isSet("mathsize") ? {} : {
          mathsize: ["math", attributes.get("mathsize")]
        };
        var prime = node.getProperty("texprimestyle") || false;
        this.setInheritedAttributes(defaults, display, scriptlevel, prime);
      };
      AbstractMmlNode2.prototype.verifyTree = function(options) {
        if (options === void 0) {
          options = null;
        }
        if (options === null) {
          return;
        }
        this.verifyAttributes(options);
        var arity = this.arity;
        if (options["checkArity"]) {
          if (arity >= 0 && arity !== Infinity && (arity === 1 && this.childNodes.length === 0 || arity !== 1 && this.childNodes.length !== arity)) {
            this.mError('Wrong number of children for "' + this.kind + '" node', options, true);
          }
        }
        this.verifyChildren(options);
      };
      AbstractMmlNode2.prototype.verifyAttributes = function(options) {
        var e_8, _a;
        if (options["checkAttributes"]) {
          var attributes = this.attributes;
          var bad = [];
          try {
            for (var _b = __values(attributes.getExplicitNames()), _c = _b.next(); !_c.done; _c = _b.next()) {
              var name_4 = _c.value;
              if (name_4.substr(0, 5) !== "data-" && attributes.getDefault(name_4) === void 0 && !name_4.match(/^(?:class|style|id|(?:xlink:)?href)$/)) {
                bad.push(name_4);
              }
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
          if (bad.length) {
            this.mError("Unknown attributes for " + this.kind + " node: " + bad.join(", "), options);
          }
        }
      };
      AbstractMmlNode2.prototype.verifyChildren = function(options) {
        var e_9, _a;
        try {
          for (var _b = __values(this.childNodes), _c = _b.next(); !_c.done; _c = _b.next()) {
            var child = _c.value;
            child.verifyTree(options);
          }
        } catch (e_9_1) {
          e_9 = { error: e_9_1 };
        } finally {
          try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
          } finally {
            if (e_9) throw e_9.error;
          }
        }
      };
      AbstractMmlNode2.prototype.mError = function(message, options, short) {
        if (short === void 0) {
          short = false;
        }
        if (this.parent && this.parent.isKind("merror")) {
          return null;
        }
        var merror = this.factory.create("merror");
        merror.attributes.set("data-mjx-message", message);
        if (options["fullErrors"] || short) {
          var mtext = this.factory.create("mtext");
          var text = this.factory.create("text");
          text.setText(options["fullErrors"] ? message : this.kind);
          mtext.appendChild(text);
          merror.appendChild(mtext);
          this.parent.replaceChild(merror, this);
        } else {
          this.parent.replaceChild(merror, this);
          merror.appendChild(this);
        }
        return merror;
      };
      AbstractMmlNode2.defaults = {
        mathbackground: Attributes_js_1.INHERIT,
        mathcolor: Attributes_js_1.INHERIT,
        mathsize: Attributes_js_1.INHERIT,
        dir: Attributes_js_1.INHERIT
      };
      AbstractMmlNode2.noInherit = {
        mstyle: {
          mpadded: { width: true, height: true, depth: true, lspace: true, voffset: true },
          mtable: { width: true, height: true, depth: true, align: true }
        },
        maligngroup: {
          mrow: { groupalign: true },
          mtable: { groupalign: true }
        }
      };
      AbstractMmlNode2.alwaysInherit = {
        scriptminsize: true,
        scriptsizemultiplier: true
      };
      AbstractMmlNode2.verifyDefaults = {
        checkArity: true,
        checkAttributes: false,
        fullErrors: false,
        fixMmultiscripts: true,
        fixMtables: true
      };
      return AbstractMmlNode2;
    })(Node_js_1.AbstractNode);
    exports.AbstractMmlNode = AbstractMmlNode;
    var AbstractMmlTokenNode = (function(_super) {
      __extends(AbstractMmlTokenNode2, _super);
      function AbstractMmlTokenNode2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      Object.defineProperty(AbstractMmlTokenNode2.prototype, "isToken", {
        get: function() {
          return true;
        },
        enumerable: false,
        configurable: true
      });
      AbstractMmlTokenNode2.prototype.getText = function() {
        var e_10, _a;
        var text = "";
        try {
          for (var _b = __values(this.childNodes), _c = _b.next(); !_c.done; _c = _b.next()) {
            var child = _c.value;
            if (child instanceof TextNode) {
              text += child.getText();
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
        return text;
      };
      AbstractMmlTokenNode2.prototype.setChildInheritedAttributes = function(attributes, display, level, prime) {
        var e_11, _a;
        try {
          for (var _b = __values(this.childNodes), _c = _b.next(); !_c.done; _c = _b.next()) {
            var child = _c.value;
            if (child instanceof AbstractMmlNode) {
              child.setInheritedAttributes(attributes, display, level, prime);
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
      };
      AbstractMmlTokenNode2.prototype.walkTree = function(func, data) {
        var e_12, _a;
        func(this, data);
        try {
          for (var _b = __values(this.childNodes), _c = _b.next(); !_c.done; _c = _b.next()) {
            var child = _c.value;
            if (child instanceof AbstractMmlNode) {
              child.walkTree(func, data);
            }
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
        return data;
      };
      AbstractMmlTokenNode2.defaults = __assign(__assign({}, AbstractMmlNode.defaults), { mathvariant: "normal", mathsize: Attributes_js_1.INHERIT });
      return AbstractMmlTokenNode2;
    })(AbstractMmlNode);
    exports.AbstractMmlTokenNode = AbstractMmlTokenNode;
    var AbstractMmlLayoutNode = (function(_super) {
      __extends(AbstractMmlLayoutNode2, _super);
      function AbstractMmlLayoutNode2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      Object.defineProperty(AbstractMmlLayoutNode2.prototype, "isSpacelike", {
        get: function() {
          return this.childNodes[0].isSpacelike;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(AbstractMmlLayoutNode2.prototype, "isEmbellished", {
        get: function() {
          return this.childNodes[0].isEmbellished;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(AbstractMmlLayoutNode2.prototype, "arity", {
        get: function() {
          return -1;
        },
        enumerable: false,
        configurable: true
      });
      AbstractMmlLayoutNode2.prototype.core = function() {
        return this.childNodes[0];
      };
      AbstractMmlLayoutNode2.prototype.coreMO = function() {
        return this.childNodes[0].coreMO();
      };
      AbstractMmlLayoutNode2.prototype.setTeXclass = function(prev) {
        prev = this.childNodes[0].setTeXclass(prev);
        this.updateTeXclass(this.childNodes[0]);
        return prev;
      };
      AbstractMmlLayoutNode2.defaults = AbstractMmlNode.defaults;
      return AbstractMmlLayoutNode2;
    })(AbstractMmlNode);
    exports.AbstractMmlLayoutNode = AbstractMmlLayoutNode;
    var AbstractMmlBaseNode = (function(_super) {
      __extends(AbstractMmlBaseNode2, _super);
      function AbstractMmlBaseNode2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      Object.defineProperty(AbstractMmlBaseNode2.prototype, "isEmbellished", {
        get: function() {
          return this.childNodes[0].isEmbellished;
        },
        enumerable: false,
        configurable: true
      });
      AbstractMmlBaseNode2.prototype.core = function() {
        return this.childNodes[0];
      };
      AbstractMmlBaseNode2.prototype.coreMO = function() {
        return this.childNodes[0].coreMO();
      };
      AbstractMmlBaseNode2.prototype.setTeXclass = function(prev) {
        var e_13, _a;
        this.getPrevClass(prev);
        this.texClass = exports.TEXCLASS.ORD;
        var base = this.childNodes[0];
        if (base) {
          if (this.isEmbellished || base.isKind("mi")) {
            prev = base.setTeXclass(prev);
            this.updateTeXclass(this.core());
          } else {
            base.setTeXclass(null);
            prev = this;
          }
        } else {
          prev = this;
        }
        try {
          for (var _b = __values(this.childNodes.slice(1)), _c = _b.next(); !_c.done; _c = _b.next()) {
            var child = _c.value;
            if (child) {
              child.setTeXclass(null);
            }
          }
        } catch (e_13_1) {
          e_13 = { error: e_13_1 };
        } finally {
          try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
          } finally {
            if (e_13) throw e_13.error;
          }
        }
        return prev;
      };
      AbstractMmlBaseNode2.defaults = AbstractMmlNode.defaults;
      return AbstractMmlBaseNode2;
    })(AbstractMmlNode);
    exports.AbstractMmlBaseNode = AbstractMmlBaseNode;
    var AbstractMmlEmptyNode = (function(_super) {
      __extends(AbstractMmlEmptyNode2, _super);
      function AbstractMmlEmptyNode2() {
        return _super !== null && _super.apply(this, arguments) || this;
      }
      Object.defineProperty(AbstractMmlEmptyNode2.prototype, "isToken", {
        get: function() {
          return false;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(AbstractMmlEmptyNode2.prototype, "isEmbellished", {
        get: function() {
          return false;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(AbstractMmlEmptyNode2.prototype, "isSpacelike", {
        get: function() {
          return false;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(AbstractMmlEmptyNode2.prototype, "linebreakContainer", {
        get: function() {
          return false;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(AbstractMmlEmptyNode2.prototype, "hasNewLine", {
        get: function() {
          return false;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(AbstractMmlEmptyNode2.prototype, "arity", {
        get: function() {
          return 0;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(AbstractMmlEmptyNode2.prototype, "isInferred", {
        get: function() {
          return false;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(AbstractMmlEmptyNode2.prototype, "notParent", {
        get: function() {
          return false;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(AbstractMmlEmptyNode2.prototype, "Parent", {
        get: function() {
          return this.parent;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(AbstractMmlEmptyNode2.prototype, "texClass", {
        get: function() {
          return exports.TEXCLASS.NONE;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(AbstractMmlEmptyNode2.prototype, "prevClass", {
        get: function() {
          return exports.TEXCLASS.NONE;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(AbstractMmlEmptyNode2.prototype, "prevLevel", {
        get: function() {
          return 0;
        },
        enumerable: false,
        configurable: true
      });
      AbstractMmlEmptyNode2.prototype.hasSpacingAttributes = function() {
        return false;
      };
      Object.defineProperty(AbstractMmlEmptyNode2.prototype, "attributes", {
        get: function() {
          return null;
        },
        enumerable: false,
        configurable: true
      });
      AbstractMmlEmptyNode2.prototype.core = function() {
        return this;
      };
      AbstractMmlEmptyNode2.prototype.coreMO = function() {
        return this;
      };
      AbstractMmlEmptyNode2.prototype.coreIndex = function() {
        return 0;
      };
      AbstractMmlEmptyNode2.prototype.childPosition = function() {
        return 0;
      };
      AbstractMmlEmptyNode2.prototype.setTeXclass = function(prev) {
        return prev;
      };
      AbstractMmlEmptyNode2.prototype.texSpacing = function() {
        return "";
      };
      AbstractMmlEmptyNode2.prototype.setInheritedAttributes = function(_attributes, _display, _level, _prime) {
      };
      AbstractMmlEmptyNode2.prototype.inheritAttributesFrom = function(_node) {
      };
      AbstractMmlEmptyNode2.prototype.verifyTree = function(_options) {
      };
      AbstractMmlEmptyNode2.prototype.mError = function(_message, _options, _short) {
        if (_short === void 0) {
          _short = false;
        }
        return null;
      };
      return AbstractMmlEmptyNode2;
    })(Node_js_1.AbstractEmptyNode);
    exports.AbstractMmlEmptyNode = AbstractMmlEmptyNode;
    var TextNode = (function(_super) {
      __extends(TextNode2, _super);
      function TextNode2() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.text = "";
        return _this;
      }
      Object.defineProperty(TextNode2.prototype, "kind", {
        get: function() {
          return "text";
        },
        enumerable: false,
        configurable: true
      });
      TextNode2.prototype.getText = function() {
        return this.text;
      };
      TextNode2.prototype.setText = function(text) {
        this.text = text;
        return this;
      };
      TextNode2.prototype.copy = function() {
        return this.factory.create(this.kind).setText(this.getText());
      };
      TextNode2.prototype.toString = function() {
        return this.text;
      };
      return TextNode2;
    })(AbstractMmlEmptyNode);
    exports.TextNode = TextNode;
    var XMLNode = (function(_super) {
      __extends(XMLNode2, _super);
      function XMLNode2() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.xml = null;
        _this.adaptor = null;
        return _this;
      }
      Object.defineProperty(XMLNode2.prototype, "kind", {
        get: function() {
          return "XML";
        },
        enumerable: false,
        configurable: true
      });
      XMLNode2.prototype.getXML = function() {
        return this.xml;
      };
      XMLNode2.prototype.setXML = function(xml, adaptor) {
        if (adaptor === void 0) {
          adaptor = null;
        }
        this.xml = xml;
        this.adaptor = adaptor;
        return this;
      };
      XMLNode2.prototype.getSerializedXML = function() {
        return this.adaptor.serializeXML(this.xml);
      };
      XMLNode2.prototype.copy = function() {
        return this.factory.create(this.kind).setXML(this.adaptor.clone(this.xml));
      };
      XMLNode2.prototype.toString = function() {
        return "XML data";
      };
      return XMLNode2;
    })(AbstractMmlEmptyNode);
    exports.XMLNode = XMLNode;
  }
});

export {
  require_string,
  require_Attributes,
  require_MmlNode
};
