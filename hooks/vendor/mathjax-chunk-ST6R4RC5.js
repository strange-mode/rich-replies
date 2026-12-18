import {
  __commonJS
} from "./mathjax-chunk-SGZTTA2A.js";

// node_modules/mathjax-full/js/core/MathItem.js
var require_MathItem = __commonJS({
  "node_modules/mathjax-full/js/core/MathItem.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.newState = exports.STATE = exports.AbstractMathItem = exports.protoItem = void 0;
    function protoItem(open, math, close, n, start, end, display) {
      if (display === void 0) {
        display = null;
      }
      var item = {
        open,
        math,
        close,
        n,
        start: { n: start },
        end: { n: end },
        display
      };
      return item;
    }
    exports.protoItem = protoItem;
    var AbstractMathItem = (function() {
      function AbstractMathItem2(math, jax, display, start, end) {
        if (display === void 0) {
          display = true;
        }
        if (start === void 0) {
          start = { i: 0, n: 0, delim: "" };
        }
        if (end === void 0) {
          end = { i: 0, n: 0, delim: "" };
        }
        this.root = null;
        this.typesetRoot = null;
        this.metrics = {};
        this.inputData = {};
        this.outputData = {};
        this._state = exports.STATE.UNPROCESSED;
        this.math = math;
        this.inputJax = jax;
        this.display = display;
        this.start = start;
        this.end = end;
        this.root = null;
        this.typesetRoot = null;
        this.metrics = {};
        this.inputData = {};
        this.outputData = {};
      }
      Object.defineProperty(AbstractMathItem2.prototype, "isEscaped", {
        get: function() {
          return this.display === null;
        },
        enumerable: false,
        configurable: true
      });
      AbstractMathItem2.prototype.render = function(document) {
        document.renderActions.renderMath(this, document);
      };
      AbstractMathItem2.prototype.rerender = function(document, start) {
        if (start === void 0) {
          start = exports.STATE.RERENDER;
        }
        if (this.state() >= start) {
          this.state(start - 1);
        }
        document.renderActions.renderMath(this, document, start);
      };
      AbstractMathItem2.prototype.convert = function(document, end) {
        if (end === void 0) {
          end = exports.STATE.LAST;
        }
        document.renderActions.renderConvert(this, document, end);
      };
      AbstractMathItem2.prototype.compile = function(document) {
        if (this.state() < exports.STATE.COMPILED) {
          this.root = this.inputJax.compile(this, document);
          this.state(exports.STATE.COMPILED);
        }
      };
      AbstractMathItem2.prototype.typeset = function(document) {
        if (this.state() < exports.STATE.TYPESET) {
          this.typesetRoot = document.outputJax[this.isEscaped ? "escaped" : "typeset"](this, document);
          this.state(exports.STATE.TYPESET);
        }
      };
      AbstractMathItem2.prototype.updateDocument = function(_document) {
      };
      AbstractMathItem2.prototype.removeFromDocument = function(_restore) {
        if (_restore === void 0) {
          _restore = false;
        }
      };
      AbstractMathItem2.prototype.setMetrics = function(em, ex, cwidth, lwidth, scale) {
        this.metrics = {
          em,
          ex,
          containerWidth: cwidth,
          lineWidth: lwidth,
          scale
        };
      };
      AbstractMathItem2.prototype.state = function(state, restore) {
        if (state === void 0) {
          state = null;
        }
        if (restore === void 0) {
          restore = false;
        }
        if (state != null) {
          if (state < exports.STATE.INSERTED && this._state >= exports.STATE.INSERTED) {
            this.removeFromDocument(restore);
          }
          if (state < exports.STATE.TYPESET && this._state >= exports.STATE.TYPESET) {
            this.outputData = {};
          }
          if (state < exports.STATE.COMPILED && this._state >= exports.STATE.COMPILED) {
            this.inputData = {};
          }
          this._state = state;
        }
        return this._state;
      };
      AbstractMathItem2.prototype.reset = function(restore) {
        if (restore === void 0) {
          restore = false;
        }
        this.state(exports.STATE.UNPROCESSED, restore);
      };
      return AbstractMathItem2;
    })();
    exports.AbstractMathItem = AbstractMathItem;
    exports.STATE = {
      UNPROCESSED: 0,
      FINDMATH: 10,
      COMPILED: 20,
      CONVERT: 100,
      METRICS: 110,
      RERENDER: 125,
      TYPESET: 150,
      INSERTED: 200,
      LAST: 1e4
    };
    function newState(name, state) {
      if (name in exports.STATE) {
        throw Error("State " + name + " already exists");
      }
      exports.STATE[name] = state;
    }
    exports.newState = newState;
  }
});

// node_modules/mathjax-full/js/core/Tree/Factory.js
var require_Factory = __commonJS({
  "node_modules/mathjax-full/js/core/Tree/Factory.js"(exports) {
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
    exports.AbstractFactory = void 0;
    var AbstractFactory = (function() {
      function AbstractFactory2(nodes) {
        var e_1, _a;
        if (nodes === void 0) {
          nodes = null;
        }
        this.defaultKind = "unknown";
        this.nodeMap = /* @__PURE__ */ new Map();
        this.node = {};
        if (nodes === null) {
          nodes = this.constructor.defaultNodes;
        }
        try {
          for (var _b = __values(Object.keys(nodes)), _c = _b.next(); !_c.done; _c = _b.next()) {
            var kind = _c.value;
            this.setNodeClass(kind, nodes[kind]);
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
      AbstractFactory2.prototype.create = function(kind) {
        var args = [];
        for (var _i = 1; _i < arguments.length; _i++) {
          args[_i - 1] = arguments[_i];
        }
        return (this.node[kind] || this.node[this.defaultKind]).apply(void 0, __spreadArray([], __read(args), false));
      };
      AbstractFactory2.prototype.setNodeClass = function(kind, nodeClass) {
        this.nodeMap.set(kind, nodeClass);
        var THIS = this;
        var KIND = this.nodeMap.get(kind);
        this.node[kind] = function() {
          var args = [];
          for (var _i = 0; _i < arguments.length; _i++) {
            args[_i] = arguments[_i];
          }
          return new (KIND.bind.apply(KIND, __spreadArray([void 0, THIS], __read(args), false)))();
        };
      };
      AbstractFactory2.prototype.getNodeClass = function(kind) {
        return this.nodeMap.get(kind);
      };
      AbstractFactory2.prototype.deleteNodeClass = function(kind) {
        this.nodeMap.delete(kind);
        delete this.node[kind];
      };
      AbstractFactory2.prototype.nodeIsKind = function(node, kind) {
        return node instanceof this.getNodeClass(kind);
      };
      AbstractFactory2.prototype.getKinds = function() {
        return Array.from(this.nodeMap.keys());
      };
      AbstractFactory2.defaultNodes = {};
      return AbstractFactory2;
    })();
    exports.AbstractFactory = AbstractFactory;
  }
});

export {
  require_MathItem,
  require_Factory
};
