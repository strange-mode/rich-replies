import {
  require_NodeUtil
} from "./mathjax-chunk-CWHOID44.js";
import {
  __commonJS
} from "./mathjax-chunk-SGZTTA2A.js";

// node_modules/mathjax-full/js/input/tex/NodeFactory.js
var require_NodeFactory = __commonJS({
  "node_modules/mathjax-full/js/input/tex/NodeFactory.js"(exports) {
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
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.NodeFactory = void 0;
    var NodeUtil_js_1 = __importDefault(require_NodeUtil());
    var NodeFactory = (function() {
      function NodeFactory2() {
        this.mmlFactory = null;
        this.factory = {
          "node": NodeFactory2.createNode,
          "token": NodeFactory2.createToken,
          "text": NodeFactory2.createText,
          "error": NodeFactory2.createError
        };
      }
      NodeFactory2.createNode = function(factory, kind, children, def, text) {
        if (children === void 0) {
          children = [];
        }
        if (def === void 0) {
          def = {};
        }
        var node = factory.mmlFactory.create(kind);
        node.setChildren(children);
        if (text) {
          node.appendChild(text);
        }
        NodeUtil_js_1.default.setProperties(node, def);
        return node;
      };
      NodeFactory2.createToken = function(factory, kind, def, text) {
        if (def === void 0) {
          def = {};
        }
        if (text === void 0) {
          text = "";
        }
        var textNode = factory.create("text", text);
        return factory.create("node", kind, [], def, textNode);
      };
      NodeFactory2.createText = function(factory, text) {
        if (text == null) {
          return null;
        }
        return factory.mmlFactory.create("text").setText(text);
      };
      NodeFactory2.createError = function(factory, message) {
        var text = factory.create("text", message);
        var mtext = factory.create("node", "mtext", [], {}, text);
        var error = factory.create("node", "merror", [mtext], { "data-mjx-error": message });
        return error;
      };
      NodeFactory2.prototype.setMmlFactory = function(mmlFactory) {
        this.mmlFactory = mmlFactory;
      };
      NodeFactory2.prototype.set = function(kind, func) {
        this.factory[kind] = func;
      };
      NodeFactory2.prototype.setCreators = function(maps) {
        for (var kind in maps) {
          this.set(kind, maps[kind]);
        }
      };
      NodeFactory2.prototype.create = function(kind) {
        var rest = [];
        for (var _i = 1; _i < arguments.length; _i++) {
          rest[_i - 1] = arguments[_i];
        }
        var func = this.factory[kind] || this.factory["node"];
        var node = func.apply(void 0, __spreadArray([this, rest[0]], __read(rest.slice(1)), false));
        if (kind === "node") {
          this.configuration.addNode(rest[0], node);
        }
        return node;
      };
      NodeFactory2.prototype.get = function(kind) {
        return this.factory[kind];
      };
      return NodeFactory2;
    })();
    exports.NodeFactory = NodeFactory;
  }
});

export {
  require_NodeFactory
};
