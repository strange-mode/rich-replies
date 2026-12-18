import {
  require_AmsMethods
} from "./mathjax-chunk-YM7CBITW.js";
import {
  require_NodeFactory
} from "./mathjax-chunk-R24SHPCS.js";
import {
  require_BaseMethods,
  require_Configuration,
  require_NodeUtil,
  require_ParseMethods,
  require_ParseUtil,
  require_StackItem,
  require_SymbolMap,
  require_TexConstants,
  require_TexError,
  require_TexParser
} from "./mathjax-chunk-CWHOID44.js";
import {
  require_MmlNode
} from "./mathjax-chunk-C2GA2TUF.js";
import {
  __commonJS
} from "./mathjax-chunk-SGZTTA2A.js";

// node_modules/mhchemparser/dist/mhchemParser.js
var require_mhchemParser = __commonJS({
  "node_modules/mhchemparser/dist/mhchemParser.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.mhchemParser = void 0;
    var mhchemParser = (function() {
      function mhchemParser2() {
      }
      mhchemParser2.toTex = function(input, type) {
        return _mhchemTexify.go(_mhchemParser.go(input, type), type !== "tex");
      };
      return mhchemParser2;
    })();
    exports.mhchemParser = mhchemParser;
    function _mhchemCreateTransitions(o) {
      var pattern, state;
      var transitions = {};
      for (pattern in o) {
        for (state in o[pattern]) {
          var stateArray = state.split("|");
          o[pattern][state].stateArray = stateArray;
          for (var i = 0; i < stateArray.length; i++) {
            transitions[stateArray[i]] = [];
          }
        }
      }
      for (pattern in o) {
        for (state in o[pattern]) {
          var stateArray = o[pattern][state].stateArray || [];
          for (var i = 0; i < stateArray.length; i++) {
            var p = o[pattern][state];
            p.action_ = [].concat(p.action_);
            for (var k = 0; k < p.action_.length; k++) {
              if (typeof p.action_[k] === "string") {
                p.action_[k] = { type_: p.action_[k] };
              }
            }
            var patternArray = pattern.split("|");
            for (var j = 0; j < patternArray.length; j++) {
              if (stateArray[i] === "*") {
                var t = void 0;
                for (t in transitions) {
                  transitions[t].push({ pattern: patternArray[j], task: p });
                }
              } else {
                transitions[stateArray[i]].push({ pattern: patternArray[j], task: p });
              }
            }
          }
        }
      }
      return transitions;
    }
    var _mhchemParser = {
      go: function(input, stateMachine) {
        if (!input) {
          return [];
        }
        if (stateMachine === void 0) {
          stateMachine = "ce";
        }
        var state = "0";
        var buffer = {};
        buffer["parenthesisLevel"] = 0;
        input = input.replace(/\n/g, " ");
        input = input.replace(/[\u2212\u2013\u2014\u2010]/g, "-");
        input = input.replace(/[\u2026]/g, "...");
        var lastInput;
        var watchdog = 10;
        var output = [];
        while (true) {
          if (lastInput !== input) {
            watchdog = 10;
            lastInput = input;
          } else {
            watchdog--;
          }
          var machine = _mhchemParser.stateMachines[stateMachine];
          var t = machine.transitions[state] || machine.transitions["*"];
          iterateTransitions: for (var i = 0; i < t.length; i++) {
            var matches = _mhchemParser.patterns.match_(t[i].pattern, input);
            if (matches) {
              var task = t[i].task;
              for (var iA = 0; iA < task.action_.length; iA++) {
                var o = void 0;
                if (machine.actions[task.action_[iA].type_]) {
                  o = machine.actions[task.action_[iA].type_](buffer, matches.match_, task.action_[iA].option);
                } else if (_mhchemParser.actions[task.action_[iA].type_]) {
                  o = _mhchemParser.actions[task.action_[iA].type_](buffer, matches.match_, task.action_[iA].option);
                } else {
                  throw ["MhchemBugA", "mhchem bug A. Please report. (" + task.action_[iA].type_ + ")"];
                }
                _mhchemParser.concatArray(output, o);
              }
              state = task.nextState || state;
              if (input.length > 0) {
                if (!task.revisit) {
                  input = matches.remainder;
                }
                if (!task.toContinue) {
                  break iterateTransitions;
                }
              } else {
                return output;
              }
            }
          }
          if (watchdog <= 0) {
            throw ["MhchemBugU", "mhchem bug U. Please report."];
          }
        }
      },
      concatArray: function(a, b) {
        if (b) {
          if (Array.isArray(b)) {
            for (var iB = 0; iB < b.length; iB++) {
              a.push(b[iB]);
            }
          } else {
            a.push(b);
          }
        }
      },
      patterns: {
        patterns: {
          "empty": /^$/,
          "else": /^./,
          "else2": /^./,
          "space": /^\s/,
          "space A": /^\s(?=[A-Z\\$])/,
          "space$": /^\s$/,
          "a-z": /^[a-z]/,
          "x": /^x/,
          "x$": /^x$/,
          "i$": /^i$/,
          "letters": /^(?:[a-zA-Z\u03B1-\u03C9\u0391-\u03A9?@]|(?:\\(?:alpha|beta|gamma|delta|epsilon|zeta|eta|theta|iota|kappa|lambda|mu|nu|xi|omicron|pi|rho|sigma|tau|upsilon|phi|chi|psi|omega|Gamma|Delta|Theta|Lambda|Xi|Pi|Sigma|Upsilon|Phi|Psi|Omega)(?:\s+|\{\}|(?![a-zA-Z]))))+/,
          "\\greek": /^\\(?:alpha|beta|gamma|delta|epsilon|zeta|eta|theta|iota|kappa|lambda|mu|nu|xi|omicron|pi|rho|sigma|tau|upsilon|phi|chi|psi|omega|Gamma|Delta|Theta|Lambda|Xi|Pi|Sigma|Upsilon|Phi|Psi|Omega)(?:\s+|\{\}|(?![a-zA-Z]))/,
          "one lowercase latin letter $": /^(?:([a-z])(?:$|[^a-zA-Z]))$/,
          "$one lowercase latin letter$ $": /^\$(?:([a-z])(?:$|[^a-zA-Z]))\$$/,
          "one lowercase greek letter $": /^(?:\$?[\u03B1-\u03C9]\$?|\$?\\(?:alpha|beta|gamma|delta|epsilon|zeta|eta|theta|iota|kappa|lambda|mu|nu|xi|omicron|pi|rho|sigma|tau|upsilon|phi|chi|psi|omega)\s*\$?)(?:\s+|\{\}|(?![a-zA-Z]))$/,
          "digits": /^[0-9]+/,
          "-9.,9": /^[+\-]?(?:[0-9]+(?:[,.][0-9]+)?|[0-9]*(?:\.[0-9]+))/,
          "-9.,9 no missing 0": /^[+\-]?[0-9]+(?:[.,][0-9]+)?/,
          "(-)(9.,9)(e)(99)": function(input) {
            var match = input.match(/^(\+\-|\+\/\-|\+|\-|\\pm\s?)?([0-9]+(?:[,.][0-9]+)?|[0-9]*(?:\.[0-9]+))?(\((?:[0-9]+(?:[,.][0-9]+)?|[0-9]*(?:\.[0-9]+))\))?(?:(?:([eE])|\s*(\*|x|\\times|\u00D7)\s*10\^)([+\-]?[0-9]+|\{[+\-]?[0-9]+\}))?/);
            if (match && match[0]) {
              return { match_: match.slice(1), remainder: input.substr(match[0].length) };
            }
            return null;
          },
          "(-)(9)^(-9)": /^(\+\-|\+\/\-|\+|\-|\\pm\s?)?([0-9]+(?:[,.][0-9]+)?|[0-9]*(?:\.[0-9]+)?)\^([+\-]?[0-9]+|\{[+\-]?[0-9]+\})/,
          "state of aggregation $": function(input) {
            var a = _mhchemParser.patterns.findObserveGroups(input, "", /^\([a-z]{1,3}(?=[\),])/, ")", "");
            if (a && a.remainder.match(/^($|[\s,;\)\]\}])/)) {
              return a;
            }
            var match = input.match(/^(?:\((?:\\ca\s?)?\$[amothc]\$\))/);
            if (match) {
              return { match_: match[0], remainder: input.substr(match[0].length) };
            }
            return null;
          },
          "_{(state of aggregation)}$": /^_\{(\([a-z]{1,3}\))\}/,
          "{[(": /^(?:\\\{|\[|\()/,
          ")]}": /^(?:\)|\]|\\\})/,
          ", ": /^[,;]\s*/,
          ",": /^[,;]/,
          ".": /^[.]/,
          ". __* ": /^([.\u22C5\u00B7\u2022]|[*])\s*/,
          "...": /^\.\.\.(?=$|[^.])/,
          "^{(...)}": function(input) {
            return _mhchemParser.patterns.findObserveGroups(input, "^{", "", "", "}");
          },
          "^($...$)": function(input) {
            return _mhchemParser.patterns.findObserveGroups(input, "^", "$", "$", "");
          },
          "^a": /^\^([0-9]+|[^\\_])/,
          "^\\x{}{}": function(input) {
            return _mhchemParser.patterns.findObserveGroups(input, "^", /^\\[a-zA-Z]+\{/, "}", "", "", "{", "}", "", true);
          },
          "^\\x{}": function(input) {
            return _mhchemParser.patterns.findObserveGroups(input, "^", /^\\[a-zA-Z]+\{/, "}", "");
          },
          "^\\x": /^\^(\\[a-zA-Z]+)\s*/,
          "^(-1)": /^\^(-?\d+)/,
          "'": /^'/,
          "_{(...)}": function(input) {
            return _mhchemParser.patterns.findObserveGroups(input, "_{", "", "", "}");
          },
          "_($...$)": function(input) {
            return _mhchemParser.patterns.findObserveGroups(input, "_", "$", "$", "");
          },
          "_9": /^_([+\-]?[0-9]+|[^\\])/,
          "_\\x{}{}": function(input) {
            return _mhchemParser.patterns.findObserveGroups(input, "_", /^\\[a-zA-Z]+\{/, "}", "", "", "{", "}", "", true);
          },
          "_\\x{}": function(input) {
            return _mhchemParser.patterns.findObserveGroups(input, "_", /^\\[a-zA-Z]+\{/, "}", "");
          },
          "_\\x": /^_(\\[a-zA-Z]+)\s*/,
          "^_": /^(?:\^(?=_)|\_(?=\^)|[\^_]$)/,
          "{}^": /^\{\}(?=\^)/,
          "{}": /^\{\}/,
          "{...}": function(input) {
            return _mhchemParser.patterns.findObserveGroups(input, "", "{", "}", "");
          },
          "{(...)}": function(input) {
            return _mhchemParser.patterns.findObserveGroups(input, "{", "", "", "}");
          },
          "$...$": function(input) {
            return _mhchemParser.patterns.findObserveGroups(input, "", "$", "$", "");
          },
          "${(...)}$__$(...)$": function(input) {
            return _mhchemParser.patterns.findObserveGroups(input, "${", "", "", "}$") || _mhchemParser.patterns.findObserveGroups(input, "$", "", "", "$");
          },
          "=<>": /^[=<>]/,
          "#": /^[#\u2261]/,
          "+": /^\+/,
          "-$": /^-(?=[\s_},;\]/]|$|\([a-z]+\))/,
          "-9": /^-(?=[0-9])/,
          "- orbital overlap": /^-(?=(?:[spd]|sp)(?:$|[\s,;\)\]\}]))/,
          "-": /^-/,
          "pm-operator": /^(?:\\pm|\$\\pm\$|\+-|\+\/-)/,
          "operator": /^(?:\+|(?:[\-=<>]|<<|>>|\\approx|\$\\approx\$)(?=\s|$|-?[0-9]))/,
          "arrowUpDown": /^(?:v|\(v\)|\^|\(\^\))(?=$|[\s,;\)\]\}])/,
          "\\bond{(...)}": function(input) {
            return _mhchemParser.patterns.findObserveGroups(input, "\\bond{", "", "", "}");
          },
          "->": /^(?:<->|<-->|->|<-|<=>>|<<=>|<=>|[\u2192\u27F6\u21CC])/,
          "CMT": /^[CMT](?=\[)/,
          "[(...)]": function(input) {
            return _mhchemParser.patterns.findObserveGroups(input, "[", "", "", "]");
          },
          "1st-level escape": /^(&|\\\\|\\hline)\s*/,
          "\\,": /^(?:\\[,\ ;:])/,
          "\\x{}{}": function(input) {
            return _mhchemParser.patterns.findObserveGroups(input, "", /^\\[a-zA-Z]+\{/, "}", "", "", "{", "}", "", true);
          },
          "\\x{}": function(input) {
            return _mhchemParser.patterns.findObserveGroups(input, "", /^\\[a-zA-Z]+\{/, "}", "");
          },
          "\\ca": /^\\ca(?:\s+|(?![a-zA-Z]))/,
          "\\x": /^(?:\\[a-zA-Z]+\s*|\\[_&{}%])/,
          "orbital": /^(?:[0-9]{1,2}[spdfgh]|[0-9]{0,2}sp)(?=$|[^a-zA-Z])/,
          "others": /^[\/~|]/,
          "\\frac{(...)}": function(input) {
            return _mhchemParser.patterns.findObserveGroups(input, "\\frac{", "", "", "}", "{", "", "", "}");
          },
          "\\overset{(...)}": function(input) {
            return _mhchemParser.patterns.findObserveGroups(input, "\\overset{", "", "", "}", "{", "", "", "}");
          },
          "\\underset{(...)}": function(input) {
            return _mhchemParser.patterns.findObserveGroups(input, "\\underset{", "", "", "}", "{", "", "", "}");
          },
          "\\underbrace{(...)}": function(input) {
            return _mhchemParser.patterns.findObserveGroups(input, "\\underbrace{", "", "", "}_", "{", "", "", "}");
          },
          "\\color{(...)}": function(input) {
            return _mhchemParser.patterns.findObserveGroups(input, "\\color{", "", "", "}");
          },
          "\\color{(...)}{(...)}": function(input) {
            return _mhchemParser.patterns.findObserveGroups(input, "\\color{", "", "", "}", "{", "", "", "}") || _mhchemParser.patterns.findObserveGroups(input, "\\color", "\\", "", /^(?=\{)/, "{", "", "", "}");
          },
          "\\ce{(...)}": function(input) {
            return _mhchemParser.patterns.findObserveGroups(input, "\\ce{", "", "", "}");
          },
          "\\pu{(...)}": function(input) {
            return _mhchemParser.patterns.findObserveGroups(input, "\\pu{", "", "", "}");
          },
          "oxidation$": /^(?:[+-][IVX]+|(?:\\pm|\$\\pm\$|\+-|\+\/-)\s*0)$/,
          "d-oxidation$": /^(?:[+-]?[IVX]+|(?:\\pm|\$\\pm\$|\+-|\+\/-)\s*0)$/,
          "1/2$": /^[+\-]?(?:[0-9]+|\$[a-z]\$|[a-z])\/[0-9]+(?:\$[a-z]\$|[a-z])?$/,
          "amount": function(input) {
            var match;
            match = input.match(/^(?:(?:(?:\([+\-]?[0-9]+\/[0-9]+\)|[+\-]?(?:[0-9]+|\$[a-z]\$|[a-z])\/[0-9]+|[+\-]?[0-9]+[.,][0-9]+|[+\-]?\.[0-9]+|[+\-]?[0-9]+)(?:[a-z](?=\s*[A-Z]))?)|[+\-]?[a-z](?=\s*[A-Z])|\+(?!\s))/);
            if (match) {
              return { match_: match[0], remainder: input.substr(match[0].length) };
            }
            var a = _mhchemParser.patterns.findObserveGroups(input, "", "$", "$", "");
            if (a) {
              match = a.match_.match(/^\$(?:\(?[+\-]?(?:[0-9]*[a-z]?[+\-])?[0-9]*[a-z](?:[+\-][0-9]*[a-z]?)?\)?|\+|-)\$$/);
              if (match) {
                return { match_: match[0], remainder: input.substr(match[0].length) };
              }
            }
            return null;
          },
          "amount2": function(input) {
            return this["amount"](input);
          },
          "(KV letters),": /^(?:[A-Z][a-z]{0,2}|i)(?=,)/,
          "formula$": function(input) {
            if (input.match(/^\([a-z]+\)$/)) {
              return null;
            }
            var match = input.match(/^(?:[a-z]|(?:[0-9\ \+\-\,\.\(\)]+[a-z])+[0-9\ \+\-\,\.\(\)]*|(?:[a-z][0-9\ \+\-\,\.\(\)]+)+[a-z]?)$/);
            if (match) {
              return { match_: match[0], remainder: input.substr(match[0].length) };
            }
            return null;
          },
          "uprightEntities": /^(?:pH|pOH|pC|pK|iPr|iBu)(?=$|[^a-zA-Z])/,
          "/": /^\s*(\/)\s*/,
          "//": /^\s*(\/\/)\s*/,
          "*": /^\s*[*.]\s*/
        },
        findObserveGroups: function(input, begExcl, begIncl, endIncl, endExcl, beg2Excl, beg2Incl, end2Incl, end2Excl, combine) {
          var _match = function(input2, pattern) {
            if (typeof pattern === "string") {
              if (input2.indexOf(pattern) !== 0) {
                return null;
              }
              return pattern;
            } else {
              var match_1 = input2.match(pattern);
              if (!match_1) {
                return null;
              }
              return match_1[0];
            }
          };
          var _findObserveGroups = function(input2, i, endChars) {
            var braces = 0;
            while (i < input2.length) {
              var a = input2.charAt(i);
              var match_2 = _match(input2.substr(i), endChars);
              if (match_2 !== null && braces === 0) {
                return { endMatchBegin: i, endMatchEnd: i + match_2.length };
              } else if (a === "{") {
                braces++;
              } else if (a === "}") {
                if (braces === 0) {
                  throw ["ExtraCloseMissingOpen", "Extra close brace or missing open brace"];
                } else {
                  braces--;
                }
              }
              i++;
            }
            if (braces > 0) {
              return null;
            }
            return null;
          };
          var match = _match(input, begExcl);
          if (match === null) {
            return null;
          }
          input = input.substr(match.length);
          match = _match(input, begIncl);
          if (match === null) {
            return null;
          }
          var e = _findObserveGroups(input, match.length, endIncl || endExcl);
          if (e === null) {
            return null;
          }
          var match1 = input.substring(0, endIncl ? e.endMatchEnd : e.endMatchBegin);
          if (!(beg2Excl || beg2Incl)) {
            return {
              match_: match1,
              remainder: input.substr(e.endMatchEnd)
            };
          } else {
            var group2 = this.findObserveGroups(input.substr(e.endMatchEnd), beg2Excl, beg2Incl, end2Incl, end2Excl);
            if (group2 === null) {
              return null;
            }
            var matchRet = [match1, group2.match_];
            return {
              match_: combine ? matchRet.join("") : matchRet,
              remainder: group2.remainder
            };
          }
        },
        match_: function(m, input) {
          var pattern = _mhchemParser.patterns.patterns[m];
          if (pattern === void 0) {
            throw ["MhchemBugP", "mhchem bug P. Please report. (" + m + ")"];
          } else if (typeof pattern === "function") {
            return _mhchemParser.patterns.patterns[m](input);
          } else {
            var match = input.match(pattern);
            if (match) {
              if (match.length > 2) {
                return { match_: match.slice(1), remainder: input.substr(match[0].length) };
              } else {
                return { match_: match[1] || match[0], remainder: input.substr(match[0].length) };
              }
            }
            return null;
          }
        }
      },
      actions: {
        "a=": function(buffer, m) {
          buffer.a = (buffer.a || "") + m;
          return void 0;
        },
        "b=": function(buffer, m) {
          buffer.b = (buffer.b || "") + m;
          return void 0;
        },
        "p=": function(buffer, m) {
          buffer.p = (buffer.p || "") + m;
          return void 0;
        },
        "o=": function(buffer, m) {
          buffer.o = (buffer.o || "") + m;
          return void 0;
        },
        "o=+p1": function(buffer, _m, a) {
          buffer.o = (buffer.o || "") + a;
          return void 0;
        },
        "q=": function(buffer, m) {
          buffer.q = (buffer.q || "") + m;
          return void 0;
        },
        "d=": function(buffer, m) {
          buffer.d = (buffer.d || "") + m;
          return void 0;
        },
        "rm=": function(buffer, m) {
          buffer.rm = (buffer.rm || "") + m;
          return void 0;
        },
        "text=": function(buffer, m) {
          buffer.text_ = (buffer.text_ || "") + m;
          return void 0;
        },
        "insert": function(_buffer, _m, a) {
          return { type_: a };
        },
        "insert+p1": function(_buffer, m, a) {
          return { type_: a, p1: m };
        },
        "insert+p1+p2": function(_buffer, m, a) {
          return { type_: a, p1: m[0], p2: m[1] };
        },
        "copy": function(_buffer, m) {
          return m;
        },
        "write": function(_buffer, _m, a) {
          return a;
        },
        "rm": function(_buffer, m) {
          return { type_: "rm", p1: m };
        },
        "text": function(_buffer, m) {
          return _mhchemParser.go(m, "text");
        },
        "tex-math": function(_buffer, m) {
          return _mhchemParser.go(m, "tex-math");
        },
        "tex-math tight": function(_buffer, m) {
          return _mhchemParser.go(m, "tex-math tight");
        },
        "bond": function(_buffer, m, k) {
          return { type_: "bond", kind_: k || m };
        },
        "color0-output": function(_buffer, m) {
          return { type_: "color0", color: m };
        },
        "ce": function(_buffer, m) {
          return _mhchemParser.go(m, "ce");
        },
        "pu": function(_buffer, m) {
          return _mhchemParser.go(m, "pu");
        },
        "1/2": function(_buffer, m) {
          var ret = [];
          if (m.match(/^[+\-]/)) {
            ret.push(m.substr(0, 1));
            m = m.substr(1);
          }
          var n = m.match(/^([0-9]+|\$[a-z]\$|[a-z])\/([0-9]+)(\$[a-z]\$|[a-z])?$/);
          n[1] = n[1].replace(/\$/g, "");
          ret.push({ type_: "frac", p1: n[1], p2: n[2] });
          if (n[3]) {
            n[3] = n[3].replace(/\$/g, "");
            ret.push({ type_: "tex-math", p1: n[3] });
          }
          return ret;
        },
        "9,9": function(_buffer, m) {
          return _mhchemParser.go(m, "9,9");
        }
      },
      stateMachines: {
        "tex": {
          transitions: _mhchemCreateTransitions({
            "empty": {
              "0": { action_: "copy" }
            },
            "\\ce{(...)}": {
              "0": { action_: [{ type_: "write", option: "{" }, "ce", { type_: "write", option: "}" }] }
            },
            "\\pu{(...)}": {
              "0": { action_: [{ type_: "write", option: "{" }, "pu", { type_: "write", option: "}" }] }
            },
            "else": {
              "0": { action_: "copy" }
            }
          }),
          actions: {}
        },
        "ce": {
          transitions: _mhchemCreateTransitions({
            "empty": {
              "*": { action_: "output" }
            },
            "else": {
              "0|1|2": { action_: "beginsWithBond=false", revisit: true, toContinue: true }
            },
            "oxidation$": {
              "0": { action_: "oxidation-output" }
            },
            "CMT": {
              "r": { action_: "rdt=", nextState: "rt" },
              "rd": { action_: "rqt=", nextState: "rdt" }
            },
            "arrowUpDown": {
              "0|1|2|as": { action_: ["sb=false", "output", "operator"], nextState: "1" }
            },
            "uprightEntities": {
              "0|1|2": { action_: ["o=", "output"], nextState: "1" }
            },
            "orbital": {
              "0|1|2|3": { action_: "o=", nextState: "o" }
            },
            "->": {
              "0|1|2|3": { action_: "r=", nextState: "r" },
              "a|as": { action_: ["output", "r="], nextState: "r" },
              "*": { action_: ["output", "r="], nextState: "r" }
            },
            "+": {
              "o": { action_: "d= kv", nextState: "d" },
              "d|D": { action_: "d=", nextState: "d" },
              "q": { action_: "d=", nextState: "qd" },
              "qd|qD": { action_: "d=", nextState: "qd" },
              "dq": { action_: ["output", "d="], nextState: "d" },
              "3": { action_: ["sb=false", "output", "operator"], nextState: "0" }
            },
            "amount": {
              "0|2": { action_: "a=", nextState: "a" }
            },
            "pm-operator": {
              "0|1|2|a|as": { action_: ["sb=false", "output", { type_: "operator", option: "\\pm" }], nextState: "0" }
            },
            "operator": {
              "0|1|2|a|as": { action_: ["sb=false", "output", "operator"], nextState: "0" }
            },
            "-$": {
              "o|q": { action_: ["charge or bond", "output"], nextState: "qd" },
              "d": { action_: "d=", nextState: "d" },
              "D": { action_: ["output", { type_: "bond", option: "-" }], nextState: "3" },
              "q": { action_: "d=", nextState: "qd" },
              "qd": { action_: "d=", nextState: "qd" },
              "qD|dq": { action_: ["output", { type_: "bond", option: "-" }], nextState: "3" }
            },
            "-9": {
              "3|o": { action_: ["output", { type_: "insert", option: "hyphen" }], nextState: "3" }
            },
            "- orbital overlap": {
              "o": { action_: ["output", { type_: "insert", option: "hyphen" }], nextState: "2" },
              "d": { action_: ["output", { type_: "insert", option: "hyphen" }], nextState: "2" }
            },
            "-": {
              "0|1|2": { action_: [{ type_: "output", option: 1 }, "beginsWithBond=true", { type_: "bond", option: "-" }], nextState: "3" },
              "3": { action_: { type_: "bond", option: "-" } },
              "a": { action_: ["output", { type_: "insert", option: "hyphen" }], nextState: "2" },
              "as": { action_: [{ type_: "output", option: 2 }, { type_: "bond", option: "-" }], nextState: "3" },
              "b": { action_: "b=" },
              "o": { action_: { type_: "- after o/d", option: false }, nextState: "2" },
              "q": { action_: { type_: "- after o/d", option: false }, nextState: "2" },
              "d|qd|dq": { action_: { type_: "- after o/d", option: true }, nextState: "2" },
              "D|qD|p": { action_: ["output", { type_: "bond", option: "-" }], nextState: "3" }
            },
            "amount2": {
              "1|3": { action_: "a=", nextState: "a" }
            },
            "letters": {
              "0|1|2|3|a|as|b|p|bp|o": { action_: "o=", nextState: "o" },
              "q|dq": { action_: ["output", "o="], nextState: "o" },
              "d|D|qd|qD": { action_: "o after d", nextState: "o" }
            },
            "digits": {
              "o": { action_: "q=", nextState: "q" },
              "d|D": { action_: "q=", nextState: "dq" },
              "q": { action_: ["output", "o="], nextState: "o" },
              "a": { action_: "o=", nextState: "o" }
            },
            "space A": {
              "b|p|bp": { action_: [] }
            },
            "space": {
              "a": { action_: [], nextState: "as" },
              "0": { action_: "sb=false" },
              "1|2": { action_: "sb=true" },
              "r|rt|rd|rdt|rdq": { action_: "output", nextState: "0" },
              "*": { action_: ["output", "sb=true"], nextState: "1" }
            },
            "1st-level escape": {
              "1|2": { action_: ["output", { type_: "insert+p1", option: "1st-level escape" }] },
              "*": { action_: ["output", { type_: "insert+p1", option: "1st-level escape" }], nextState: "0" }
            },
            "[(...)]": {
              "r|rt": { action_: "rd=", nextState: "rd" },
              "rd|rdt": { action_: "rq=", nextState: "rdq" }
            },
            "...": {
              "o|d|D|dq|qd|qD": { action_: ["output", { type_: "bond", option: "..." }], nextState: "3" },
              "*": { action_: [{ type_: "output", option: 1 }, { type_: "insert", option: "ellipsis" }], nextState: "1" }
            },
            ". __* ": {
              "*": { action_: ["output", { type_: "insert", option: "addition compound" }], nextState: "1" }
            },
            "state of aggregation $": {
              "*": { action_: ["output", "state of aggregation"], nextState: "1" }
            },
            "{[(": {
              "a|as|o": { action_: ["o=", "output", "parenthesisLevel++"], nextState: "2" },
              "0|1|2|3": { action_: ["o=", "output", "parenthesisLevel++"], nextState: "2" },
              "*": { action_: ["output", "o=", "output", "parenthesisLevel++"], nextState: "2" }
            },
            ")]}": {
              "0|1|2|3|b|p|bp|o": { action_: ["o=", "parenthesisLevel--"], nextState: "o" },
              "a|as|d|D|q|qd|qD|dq": { action_: ["output", "o=", "parenthesisLevel--"], nextState: "o" }
            },
            ", ": {
              "*": { action_: ["output", "comma"], nextState: "0" }
            },
            "^_": {
              "*": { action_: [] }
            },
            "^{(...)}|^($...$)": {
              "0|1|2|as": { action_: "b=", nextState: "b" },
              "p": { action_: "b=", nextState: "bp" },
              "3|o": { action_: "d= kv", nextState: "D" },
              "q": { action_: "d=", nextState: "qD" },
              "d|D|qd|qD|dq": { action_: ["output", "d="], nextState: "D" }
            },
            "^a|^\\x{}{}|^\\x{}|^\\x|'": {
              "0|1|2|as": { action_: "b=", nextState: "b" },
              "p": { action_: "b=", nextState: "bp" },
              "3|o": { action_: "d= kv", nextState: "d" },
              "q": { action_: "d=", nextState: "qd" },
              "d|qd|D|qD": { action_: "d=" },
              "dq": { action_: ["output", "d="], nextState: "d" }
            },
            "_{(state of aggregation)}$": {
              "d|D|q|qd|qD|dq": { action_: ["output", "q="], nextState: "q" }
            },
            "_{(...)}|_($...$)|_9|_\\x{}{}|_\\x{}|_\\x": {
              "0|1|2|as": { action_: "p=", nextState: "p" },
              "b": { action_: "p=", nextState: "bp" },
              "3|o": { action_: "q=", nextState: "q" },
              "d|D": { action_: "q=", nextState: "dq" },
              "q|qd|qD|dq": { action_: ["output", "q="], nextState: "q" }
            },
            "=<>": {
              "0|1|2|3|a|as|o|q|d|D|qd|qD|dq": { action_: [{ type_: "output", option: 2 }, "bond"], nextState: "3" }
            },
            "#": {
              "0|1|2|3|a|as|o": { action_: [{ type_: "output", option: 2 }, { type_: "bond", option: "#" }], nextState: "3" }
            },
            "{}^": {
              "*": { action_: [{ type_: "output", option: 1 }, { type_: "insert", option: "tinySkip" }], nextState: "1" }
            },
            "{}": {
              "*": { action_: { type_: "output", option: 1 }, nextState: "1" }
            },
            "{...}": {
              "0|1|2|3|a|as|b|p|bp": { action_: "o=", nextState: "o" },
              "o|d|D|q|qd|qD|dq": { action_: ["output", "o="], nextState: "o" }
            },
            "$...$": {
              "a": { action_: "a=" },
              "0|1|2|3|as|b|p|bp|o": { action_: "o=", nextState: "o" },
              "as|o": { action_: "o=" },
              "q|d|D|qd|qD|dq": { action_: ["output", "o="], nextState: "o" }
            },
            "\\bond{(...)}": {
              "*": { action_: [{ type_: "output", option: 2 }, "bond"], nextState: "3" }
            },
            "\\frac{(...)}": {
              "*": { action_: [{ type_: "output", option: 1 }, "frac-output"], nextState: "3" }
            },
            "\\overset{(...)}": {
              "*": { action_: [{ type_: "output", option: 2 }, "overset-output"], nextState: "3" }
            },
            "\\underset{(...)}": {
              "*": { action_: [{ type_: "output", option: 2 }, "underset-output"], nextState: "3" }
            },
            "\\underbrace{(...)}": {
              "*": { action_: [{ type_: "output", option: 2 }, "underbrace-output"], nextState: "3" }
            },
            "\\color{(...)}{(...)}": {
              "*": { action_: [{ type_: "output", option: 2 }, "color-output"], nextState: "3" }
            },
            "\\color{(...)}": {
              "*": { action_: [{ type_: "output", option: 2 }, "color0-output"] }
            },
            "\\ce{(...)}": {
              "*": { action_: [{ type_: "output", option: 2 }, "ce"], nextState: "3" }
            },
            "\\,": {
              "*": { action_: [{ type_: "output", option: 1 }, "copy"], nextState: "1" }
            },
            "\\pu{(...)}": {
              "*": { action_: ["output", { type_: "write", option: "{" }, "pu", { type_: "write", option: "}" }], nextState: "3" }
            },
            "\\x{}{}|\\x{}|\\x": {
              "0|1|2|3|a|as|b|p|bp|o|c0": { action_: ["o=", "output"], nextState: "3" },
              "*": { action_: ["output", "o=", "output"], nextState: "3" }
            },
            "others": {
              "*": { action_: [{ type_: "output", option: 1 }, "copy"], nextState: "3" }
            },
            "else2": {
              "a": { action_: "a to o", nextState: "o", revisit: true },
              "as": { action_: ["output", "sb=true"], nextState: "1", revisit: true },
              "r|rt|rd|rdt|rdq": { action_: ["output"], nextState: "0", revisit: true },
              "*": { action_: ["output", "copy"], nextState: "3" }
            }
          }),
          actions: {
            "o after d": function(buffer, m) {
              var ret;
              if ((buffer.d || "").match(/^[1-9][0-9]*$/)) {
                var tmp = buffer.d;
                buffer.d = void 0;
                ret = this["output"](buffer);
                ret.push({ type_: "tinySkip" });
                buffer.b = tmp;
              } else {
                ret = this["output"](buffer);
              }
              _mhchemParser.actions["o="](buffer, m);
              return ret;
            },
            "d= kv": function(buffer, m) {
              buffer.d = m;
              buffer.dType = "kv";
              return void 0;
            },
            "charge or bond": function(buffer, m) {
              if (buffer["beginsWithBond"]) {
                var ret = [];
                _mhchemParser.concatArray(ret, this["output"](buffer));
                _mhchemParser.concatArray(ret, _mhchemParser.actions["bond"](buffer, m, "-"));
                return ret;
              } else {
                buffer.d = m;
                return void 0;
              }
            },
            "- after o/d": function(buffer, m, isAfterD) {
              var c1 = _mhchemParser.patterns.match_("orbital", buffer.o || "");
              var c2 = _mhchemParser.patterns.match_("one lowercase greek letter $", buffer.o || "");
              var c3 = _mhchemParser.patterns.match_("one lowercase latin letter $", buffer.o || "");
              var c4 = _mhchemParser.patterns.match_("$one lowercase latin letter$ $", buffer.o || "");
              var hyphenFollows = m === "-" && (c1 && c1.remainder === "" || c2 || c3 || c4);
              if (hyphenFollows && !buffer.a && !buffer.b && !buffer.p && !buffer.d && !buffer.q && !c1 && c3) {
                buffer.o = "$" + buffer.o + "$";
              }
              var ret = [];
              if (hyphenFollows) {
                _mhchemParser.concatArray(ret, this["output"](buffer));
                ret.push({ type_: "hyphen" });
              } else {
                c1 = _mhchemParser.patterns.match_("digits", buffer.d || "");
                if (isAfterD && c1 && c1.remainder === "") {
                  _mhchemParser.concatArray(ret, _mhchemParser.actions["d="](buffer, m));
                  _mhchemParser.concatArray(ret, this["output"](buffer));
                } else {
                  _mhchemParser.concatArray(ret, this["output"](buffer));
                  _mhchemParser.concatArray(ret, _mhchemParser.actions["bond"](buffer, m, "-"));
                }
              }
              return ret;
            },
            "a to o": function(buffer) {
              buffer.o = buffer.a;
              buffer.a = void 0;
              return void 0;
            },
            "sb=true": function(buffer) {
              buffer.sb = true;
              return void 0;
            },
            "sb=false": function(buffer) {
              buffer.sb = false;
              return void 0;
            },
            "beginsWithBond=true": function(buffer) {
              buffer["beginsWithBond"] = true;
              return void 0;
            },
            "beginsWithBond=false": function(buffer) {
              buffer["beginsWithBond"] = false;
              return void 0;
            },
            "parenthesisLevel++": function(buffer) {
              buffer["parenthesisLevel"]++;
              return void 0;
            },
            "parenthesisLevel--": function(buffer) {
              buffer["parenthesisLevel"]--;
              return void 0;
            },
            "state of aggregation": function(_buffer, m) {
              return { type_: "state of aggregation", p1: _mhchemParser.go(m, "o") };
            },
            "comma": function(buffer, m) {
              var a = m.replace(/\s*$/, "");
              var withSpace = a !== m;
              if (withSpace && buffer["parenthesisLevel"] === 0) {
                return { type_: "comma enumeration L", p1: a };
              } else {
                return { type_: "comma enumeration M", p1: a };
              }
            },
            "output": function(buffer, _m, entityFollows) {
              var ret;
              if (!buffer.r) {
                ret = [];
                if (!buffer.a && !buffer.b && !buffer.p && !buffer.o && !buffer.q && !buffer.d && !entityFollows) {
                } else {
                  if (buffer.sb) {
                    ret.push({ type_: "entitySkip" });
                  }
                  if (!buffer.o && !buffer.q && !buffer.d && !buffer.b && !buffer.p && entityFollows !== 2) {
                    buffer.o = buffer.a;
                    buffer.a = void 0;
                  } else if (!buffer.o && !buffer.q && !buffer.d && (buffer.b || buffer.p)) {
                    buffer.o = buffer.a;
                    buffer.d = buffer.b;
                    buffer.q = buffer.p;
                    buffer.a = buffer.b = buffer.p = void 0;
                  } else {
                    if (buffer.o && buffer.dType === "kv" && _mhchemParser.patterns.match_("d-oxidation$", buffer.d || "")) {
                      buffer.dType = "oxidation";
                    } else if (buffer.o && buffer.dType === "kv" && !buffer.q) {
                      buffer.dType = void 0;
                    }
                  }
                  ret.push({
                    type_: "chemfive",
                    a: _mhchemParser.go(buffer.a, "a"),
                    b: _mhchemParser.go(buffer.b, "bd"),
                    p: _mhchemParser.go(buffer.p, "pq"),
                    o: _mhchemParser.go(buffer.o, "o"),
                    q: _mhchemParser.go(buffer.q, "pq"),
                    d: _mhchemParser.go(buffer.d, buffer.dType === "oxidation" ? "oxidation" : "bd"),
                    dType: buffer.dType
                  });
                }
              } else {
                var rd = void 0;
                if (buffer.rdt === "M") {
                  rd = _mhchemParser.go(buffer.rd, "tex-math");
                } else if (buffer.rdt === "T") {
                  rd = [{ type_: "text", p1: buffer.rd || "" }];
                } else {
                  rd = _mhchemParser.go(buffer.rd, "ce");
                }
                var rq = void 0;
                if (buffer.rqt === "M") {
                  rq = _mhchemParser.go(buffer.rq, "tex-math");
                } else if (buffer.rqt === "T") {
                  rq = [{ type_: "text", p1: buffer.rq || "" }];
                } else {
                  rq = _mhchemParser.go(buffer.rq, "ce");
                }
                ret = {
                  type_: "arrow",
                  r: buffer.r,
                  rd,
                  rq
                };
              }
              for (var p in buffer) {
                if (p !== "parenthesisLevel" && p !== "beginsWithBond") {
                  delete buffer[p];
                }
              }
              return ret;
            },
            "oxidation-output": function(_buffer, m) {
              var ret = ["{"];
              _mhchemParser.concatArray(ret, _mhchemParser.go(m, "oxidation"));
              ret.push("}");
              return ret;
            },
            "frac-output": function(_buffer, m) {
              return { type_: "frac-ce", p1: _mhchemParser.go(m[0], "ce"), p2: _mhchemParser.go(m[1], "ce") };
            },
            "overset-output": function(_buffer, m) {
              return { type_: "overset", p1: _mhchemParser.go(m[0], "ce"), p2: _mhchemParser.go(m[1], "ce") };
            },
            "underset-output": function(_buffer, m) {
              return { type_: "underset", p1: _mhchemParser.go(m[0], "ce"), p2: _mhchemParser.go(m[1], "ce") };
            },
            "underbrace-output": function(_buffer, m) {
              return { type_: "underbrace", p1: _mhchemParser.go(m[0], "ce"), p2: _mhchemParser.go(m[1], "ce") };
            },
            "color-output": function(_buffer, m) {
              return { type_: "color", color1: m[0], color2: _mhchemParser.go(m[1], "ce") };
            },
            "r=": function(buffer, m) {
              buffer.r = m;
              return void 0;
            },
            "rdt=": function(buffer, m) {
              buffer.rdt = m;
              return void 0;
            },
            "rd=": function(buffer, m) {
              buffer.rd = m;
              return void 0;
            },
            "rqt=": function(buffer, m) {
              buffer.rqt = m;
              return void 0;
            },
            "rq=": function(buffer, m) {
              buffer.rq = m;
              return void 0;
            },
            "operator": function(_buffer, m, p1) {
              return { type_: "operator", kind_: p1 || m };
            }
          }
        },
        "a": {
          transitions: _mhchemCreateTransitions({
            "empty": {
              "*": { action_: [] }
            },
            "1/2$": {
              "0": { action_: "1/2" }
            },
            "else": {
              "0": { action_: [], nextState: "1", revisit: true }
            },
            "${(...)}$__$(...)$": {
              "*": { action_: "tex-math tight", nextState: "1" }
            },
            ",": {
              "*": { action_: { type_: "insert", option: "commaDecimal" } }
            },
            "else2": {
              "*": { action_: "copy" }
            }
          }),
          actions: {}
        },
        "o": {
          transitions: _mhchemCreateTransitions({
            "empty": {
              "*": { action_: [] }
            },
            "1/2$": {
              "0": { action_: "1/2" }
            },
            "else": {
              "0": { action_: [], nextState: "1", revisit: true }
            },
            "letters": {
              "*": { action_: "rm" }
            },
            "\\ca": {
              "*": { action_: { type_: "insert", option: "circa" } }
            },
            "\\pu{(...)}": {
              "*": { action_: [{ type_: "write", option: "{" }, "pu", { type_: "write", option: "}" }] }
            },
            "\\x{}{}|\\x{}|\\x": {
              "*": { action_: "copy" }
            },
            "${(...)}$__$(...)$": {
              "*": { action_: "tex-math" }
            },
            "{(...)}": {
              "*": { action_: [{ type_: "write", option: "{" }, "text", { type_: "write", option: "}" }] }
            },
            "else2": {
              "*": { action_: "copy" }
            }
          }),
          actions: {}
        },
        "text": {
          transitions: _mhchemCreateTransitions({
            "empty": {
              "*": { action_: "output" }
            },
            "{...}": {
              "*": { action_: "text=" }
            },
            "${(...)}$__$(...)$": {
              "*": { action_: "tex-math" }
            },
            "\\greek": {
              "*": { action_: ["output", "rm"] }
            },
            "\\pu{(...)}": {
              "*": { action_: ["output", { type_: "write", option: "{" }, "pu", { type_: "write", option: "}" }] }
            },
            "\\,|\\x{}{}|\\x{}|\\x": {
              "*": { action_: ["output", "copy"] }
            },
            "else": {
              "*": { action_: "text=" }
            }
          }),
          actions: {
            "output": function(buffer) {
              if (buffer.text_) {
                var ret = { type_: "text", p1: buffer.text_ };
                for (var p in buffer) {
                  delete buffer[p];
                }
                return ret;
              }
              return void 0;
            }
          }
        },
        "pq": {
          transitions: _mhchemCreateTransitions({
            "empty": {
              "*": { action_: [] }
            },
            "state of aggregation $": {
              "*": { action_: "state of aggregation" }
            },
            "i$": {
              "0": { action_: [], nextState: "!f", revisit: true }
            },
            "(KV letters),": {
              "0": { action_: "rm", nextState: "0" }
            },
            "formula$": {
              "0": { action_: [], nextState: "f", revisit: true }
            },
            "1/2$": {
              "0": { action_: "1/2" }
            },
            "else": {
              "0": { action_: [], nextState: "!f", revisit: true }
            },
            "${(...)}$__$(...)$": {
              "*": { action_: "tex-math" }
            },
            "{(...)}": {
              "*": { action_: "text" }
            },
            "a-z": {
              "f": { action_: "tex-math" }
            },
            "letters": {
              "*": { action_: "rm" }
            },
            "-9.,9": {
              "*": { action_: "9,9" }
            },
            ",": {
              "*": { action_: { type_: "insert+p1", option: "comma enumeration S" } }
            },
            "\\color{(...)}{(...)}": {
              "*": { action_: "color-output" }
            },
            "\\color{(...)}": {
              "*": { action_: "color0-output" }
            },
            "\\ce{(...)}": {
              "*": { action_: "ce" }
            },
            "\\pu{(...)}": {
              "*": { action_: [{ type_: "write", option: "{" }, "pu", { type_: "write", option: "}" }] }
            },
            "\\,|\\x{}{}|\\x{}|\\x": {
              "*": { action_: "copy" }
            },
            "else2": {
              "*": { action_: "copy" }
            }
          }),
          actions: {
            "state of aggregation": function(_buffer, m) {
              return { type_: "state of aggregation subscript", p1: _mhchemParser.go(m, "o") };
            },
            "color-output": function(_buffer, m) {
              return { type_: "color", color1: m[0], color2: _mhchemParser.go(m[1], "pq") };
            }
          }
        },
        "bd": {
          transitions: _mhchemCreateTransitions({
            "empty": {
              "*": { action_: [] }
            },
            "x$": {
              "0": { action_: [], nextState: "!f", revisit: true }
            },
            "formula$": {
              "0": { action_: [], nextState: "f", revisit: true }
            },
            "else": {
              "0": { action_: [], nextState: "!f", revisit: true }
            },
            "-9.,9 no missing 0": {
              "*": { action_: "9,9" }
            },
            ".": {
              "*": { action_: { type_: "insert", option: "electron dot" } }
            },
            "a-z": {
              "f": { action_: "tex-math" }
            },
            "x": {
              "*": { action_: { type_: "insert", option: "KV x" } }
            },
            "letters": {
              "*": { action_: "rm" }
            },
            "'": {
              "*": { action_: { type_: "insert", option: "prime" } }
            },
            "${(...)}$__$(...)$": {
              "*": { action_: "tex-math" }
            },
            "{(...)}": {
              "*": { action_: "text" }
            },
            "\\color{(...)}{(...)}": {
              "*": { action_: "color-output" }
            },
            "\\color{(...)}": {
              "*": { action_: "color0-output" }
            },
            "\\ce{(...)}": {
              "*": { action_: "ce" }
            },
            "\\pu{(...)}": {
              "*": { action_: [{ type_: "write", option: "{" }, "pu", { type_: "write", option: "}" }] }
            },
            "\\,|\\x{}{}|\\x{}|\\x": {
              "*": { action_: "copy" }
            },
            "else2": {
              "*": { action_: "copy" }
            }
          }),
          actions: {
            "color-output": function(_buffer, m) {
              return { type_: "color", color1: m[0], color2: _mhchemParser.go(m[1], "bd") };
            }
          }
        },
        "oxidation": {
          transitions: _mhchemCreateTransitions({
            "empty": {
              "*": { action_: "roman-numeral" }
            },
            "pm-operator": {
              "*": { action_: { type_: "o=+p1", option: "\\pm" } }
            },
            "else": {
              "*": { action_: "o=" }
            }
          }),
          actions: {
            "roman-numeral": function(buffer) {
              return { type_: "roman numeral", p1: buffer.o || "" };
            }
          }
        },
        "tex-math": {
          transitions: _mhchemCreateTransitions({
            "empty": {
              "*": { action_: "output" }
            },
            "\\ce{(...)}": {
              "*": { action_: ["output", "ce"] }
            },
            "\\pu{(...)}": {
              "*": { action_: ["output", { type_: "write", option: "{" }, "pu", { type_: "write", option: "}" }] }
            },
            "{...}|\\,|\\x{}{}|\\x{}|\\x": {
              "*": { action_: "o=" }
            },
            "else": {
              "*": { action_: "o=" }
            }
          }),
          actions: {
            "output": function(buffer) {
              if (buffer.o) {
                var ret = { type_: "tex-math", p1: buffer.o };
                for (var p in buffer) {
                  delete buffer[p];
                }
                return ret;
              }
              return void 0;
            }
          }
        },
        "tex-math tight": {
          transitions: _mhchemCreateTransitions({
            "empty": {
              "*": { action_: "output" }
            },
            "\\ce{(...)}": {
              "*": { action_: ["output", "ce"] }
            },
            "\\pu{(...)}": {
              "*": { action_: ["output", { type_: "write", option: "{" }, "pu", { type_: "write", option: "}" }] }
            },
            "{...}|\\,|\\x{}{}|\\x{}|\\x": {
              "*": { action_: "o=" }
            },
            "-|+": {
              "*": { action_: "tight operator" }
            },
            "else": {
              "*": { action_: "o=" }
            }
          }),
          actions: {
            "tight operator": function(buffer, m) {
              buffer.o = (buffer.o || "") + "{" + m + "}";
              return void 0;
            },
            "output": function(buffer) {
              if (buffer.o) {
                var ret = { type_: "tex-math", p1: buffer.o };
                for (var p in buffer) {
                  delete buffer[p];
                }
                return ret;
              }
              return void 0;
            }
          }
        },
        "9,9": {
          transitions: _mhchemCreateTransitions({
            "empty": {
              "*": { action_: [] }
            },
            ",": {
              "*": { action_: "comma" }
            },
            "else": {
              "*": { action_: "copy" }
            }
          }),
          actions: {
            "comma": function() {
              return { type_: "commaDecimal" };
            }
          }
        },
        "pu": {
          transitions: _mhchemCreateTransitions({
            "empty": {
              "*": { action_: "output" }
            },
            "space$": {
              "*": { action_: ["output", "space"] }
            },
            "{[(|)]}": {
              "0|a": { action_: "copy" }
            },
            "(-)(9)^(-9)": {
              "0": { action_: "number^", nextState: "a" }
            },
            "(-)(9.,9)(e)(99)": {
              "0": { action_: "enumber", nextState: "a" }
            },
            "space": {
              "0|a": { action_: [] }
            },
            "pm-operator": {
              "0|a": { action_: { type_: "operator", option: "\\pm" }, nextState: "0" }
            },
            "operator": {
              "0|a": { action_: "copy", nextState: "0" }
            },
            "//": {
              "d": { action_: "o=", nextState: "/" }
            },
            "/": {
              "d": { action_: "o=", nextState: "/" }
            },
            "{...}|else": {
              "0|d": { action_: "d=", nextState: "d" },
              "a": { action_: ["space", "d="], nextState: "d" },
              "/|q": { action_: "q=", nextState: "q" }
            }
          }),
          actions: {
            "enumber": function(_buffer, m) {
              var ret = [];
              if (m[0] === "+-" || m[0] === "+/-") {
                ret.push("\\pm ");
              } else if (m[0]) {
                ret.push(m[0]);
              }
              if (m[1]) {
                _mhchemParser.concatArray(ret, _mhchemParser.go(m[1], "pu-9,9"));
                if (m[2]) {
                  if (m[2].match(/[,.]/)) {
                    _mhchemParser.concatArray(ret, _mhchemParser.go(m[2], "pu-9,9"));
                  } else {
                    ret.push(m[2]);
                  }
                }
                if (m[3] || m[4]) {
                  if (m[3] === "e" || m[4] === "*") {
                    ret.push({ type_: "cdot" });
                  } else {
                    ret.push({ type_: "times" });
                  }
                }
              }
              if (m[5]) {
                ret.push("10^{" + m[5] + "}");
              }
              return ret;
            },
            "number^": function(_buffer, m) {
              var ret = [];
              if (m[0] === "+-" || m[0] === "+/-") {
                ret.push("\\pm ");
              } else if (m[0]) {
                ret.push(m[0]);
              }
              _mhchemParser.concatArray(ret, _mhchemParser.go(m[1], "pu-9,9"));
              ret.push("^{" + m[2] + "}");
              return ret;
            },
            "operator": function(_buffer, m, p1) {
              return { type_: "operator", kind_: p1 || m };
            },
            "space": function() {
              return { type_: "pu-space-1" };
            },
            "output": function(buffer) {
              var ret;
              var md = _mhchemParser.patterns.match_("{(...)}", buffer.d || "");
              if (md && md.remainder === "") {
                buffer.d = md.match_;
              }
              var mq = _mhchemParser.patterns.match_("{(...)}", buffer.q || "");
              if (mq && mq.remainder === "") {
                buffer.q = mq.match_;
              }
              if (buffer.d) {
                buffer.d = buffer.d.replace(/\u00B0C|\^oC|\^{o}C/g, "{}^{\\circ}C");
                buffer.d = buffer.d.replace(/\u00B0F|\^oF|\^{o}F/g, "{}^{\\circ}F");
              }
              if (buffer.q) {
                buffer.q = buffer.q.replace(/\u00B0C|\^oC|\^{o}C/g, "{}^{\\circ}C");
                buffer.q = buffer.q.replace(/\u00B0F|\^oF|\^{o}F/g, "{}^{\\circ}F");
                var b5 = {
                  d: _mhchemParser.go(buffer.d, "pu"),
                  q: _mhchemParser.go(buffer.q, "pu")
                };
                if (buffer.o === "//") {
                  ret = { type_: "pu-frac", p1: b5.d, p2: b5.q };
                } else {
                  ret = b5.d;
                  if (b5.d.length > 1 || b5.q.length > 1) {
                    ret.push({ type_: " / " });
                  } else {
                    ret.push({ type_: "/" });
                  }
                  _mhchemParser.concatArray(ret, b5.q);
                }
              } else {
                ret = _mhchemParser.go(buffer.d, "pu-2");
              }
              for (var p in buffer) {
                delete buffer[p];
              }
              return ret;
            }
          }
        },
        "pu-2": {
          transitions: _mhchemCreateTransitions({
            "empty": {
              "*": { action_: "output" }
            },
            "*": {
              "*": { action_: ["output", "cdot"], nextState: "0" }
            },
            "\\x": {
              "*": { action_: "rm=" }
            },
            "space": {
              "*": { action_: ["output", "space"], nextState: "0" }
            },
            "^{(...)}|^(-1)": {
              "1": { action_: "^(-1)" }
            },
            "-9.,9": {
              "0": { action_: "rm=", nextState: "0" },
              "1": { action_: "^(-1)", nextState: "0" }
            },
            "{...}|else": {
              "*": { action_: "rm=", nextState: "1" }
            }
          }),
          actions: {
            "cdot": function() {
              return { type_: "tight cdot" };
            },
            "^(-1)": function(buffer, m) {
              buffer.rm += "^{" + m + "}";
              return void 0;
            },
            "space": function() {
              return { type_: "pu-space-2" };
            },
            "output": function(buffer) {
              var ret = [];
              if (buffer.rm) {
                var mrm = _mhchemParser.patterns.match_("{(...)}", buffer.rm || "");
                if (mrm && mrm.remainder === "") {
                  ret = _mhchemParser.go(mrm.match_, "pu");
                } else {
                  ret = { type_: "rm", p1: buffer.rm };
                }
              }
              for (var p in buffer) {
                delete buffer[p];
              }
              return ret;
            }
          }
        },
        "pu-9,9": {
          transitions: _mhchemCreateTransitions({
            "empty": {
              "0": { action_: "output-0" },
              "o": { action_: "output-o" }
            },
            ",": {
              "0": { action_: ["output-0", "comma"], nextState: "o" }
            },
            ".": {
              "0": { action_: ["output-0", "copy"], nextState: "o" }
            },
            "else": {
              "*": { action_: "text=" }
            }
          }),
          actions: {
            "comma": function() {
              return { type_: "commaDecimal" };
            },
            "output-0": function(buffer) {
              var ret = [];
              buffer.text_ = buffer.text_ || "";
              if (buffer.text_.length > 4) {
                var a = buffer.text_.length % 3;
                if (a === 0) {
                  a = 3;
                }
                for (var i = buffer.text_.length - 3; i > 0; i -= 3) {
                  ret.push(buffer.text_.substr(i, 3));
                  ret.push({ type_: "1000 separator" });
                }
                ret.push(buffer.text_.substr(0, a));
                ret.reverse();
              } else {
                ret.push(buffer.text_);
              }
              for (var p in buffer) {
                delete buffer[p];
              }
              return ret;
            },
            "output-o": function(buffer) {
              var ret = [];
              buffer.text_ = buffer.text_ || "";
              if (buffer.text_.length > 4) {
                var a = buffer.text_.length - 3;
                var i = void 0;
                for (i = 0; i < a; i += 3) {
                  ret.push(buffer.text_.substr(i, 3));
                  ret.push({ type_: "1000 separator" });
                }
                ret.push(buffer.text_.substr(i));
              } else {
                ret.push(buffer.text_);
              }
              for (var p in buffer) {
                delete buffer[p];
              }
              return ret;
            }
          }
        }
      }
    };
    var _mhchemTexify = {
      go: function(input, addOuterBraces) {
        if (!input) {
          return "";
        }
        var res = "";
        var cee = false;
        for (var i = 0; i < input.length; i++) {
          var inputi = input[i];
          if (typeof inputi === "string") {
            res += inputi;
          } else {
            res += _mhchemTexify._go2(inputi);
            if (inputi.type_ === "1st-level escape") {
              cee = true;
            }
          }
        }
        if (addOuterBraces && !cee && res) {
          res = "{" + res + "}";
        }
        return res;
      },
      _goInner: function(input) {
        return _mhchemTexify.go(input, false);
      },
      _go2: function(buf) {
        var res;
        switch (buf.type_) {
          case "chemfive":
            res = "";
            var b5 = {
              a: _mhchemTexify._goInner(buf.a),
              b: _mhchemTexify._goInner(buf.b),
              p: _mhchemTexify._goInner(buf.p),
              o: _mhchemTexify._goInner(buf.o),
              q: _mhchemTexify._goInner(buf.q),
              d: _mhchemTexify._goInner(buf.d)
            };
            if (b5.a) {
              if (b5.a.match(/^[+\-]/)) {
                b5.a = "{" + b5.a + "}";
              }
              res += b5.a + "\\,";
            }
            if (b5.b || b5.p) {
              res += "{\\vphantom{A}}";
              res += "^{\\hphantom{" + (b5.b || "") + "}}_{\\hphantom{" + (b5.p || "") + "}}";
              res += "\\mkern-1.5mu";
              res += "{\\vphantom{A}}";
              res += "^{\\smash[t]{\\vphantom{2}}\\llap{" + (b5.b || "") + "}}";
              res += "_{\\vphantom{2}\\llap{\\smash[t]{" + (b5.p || "") + "}}}";
            }
            if (b5.o) {
              if (b5.o.match(/^[+\-]/)) {
                b5.o = "{" + b5.o + "}";
              }
              res += b5.o;
            }
            if (buf.dType === "kv") {
              if (b5.d || b5.q) {
                res += "{\\vphantom{A}}";
              }
              if (b5.d) {
                res += "^{" + b5.d + "}";
              }
              if (b5.q) {
                res += "_{\\smash[t]{" + b5.q + "}}";
              }
            } else if (buf.dType === "oxidation") {
              if (b5.d) {
                res += "{\\vphantom{A}}";
                res += "^{" + b5.d + "}";
              }
              if (b5.q) {
                res += "{\\vphantom{A}}";
                res += "_{\\smash[t]{" + b5.q + "}}";
              }
            } else {
              if (b5.q) {
                res += "{\\vphantom{A}}";
                res += "_{\\smash[t]{" + b5.q + "}}";
              }
              if (b5.d) {
                res += "{\\vphantom{A}}";
                res += "^{" + b5.d + "}";
              }
            }
            break;
          case "rm":
            res = "\\mathrm{" + buf.p1 + "}";
            break;
          case "text":
            if (buf.p1.match(/[\^_]/)) {
              buf.p1 = buf.p1.replace(" ", "~").replace("-", "\\text{-}");
              res = "\\mathrm{" + buf.p1 + "}";
            } else {
              res = "\\text{" + buf.p1 + "}";
            }
            break;
          case "roman numeral":
            res = "\\mathrm{" + buf.p1 + "}";
            break;
          case "state of aggregation":
            res = "\\mskip2mu " + _mhchemTexify._goInner(buf.p1);
            break;
          case "state of aggregation subscript":
            res = "\\mskip1mu " + _mhchemTexify._goInner(buf.p1);
            break;
          case "bond":
            res = _mhchemTexify._getBond(buf.kind_);
            if (!res) {
              throw ["MhchemErrorBond", "mhchem Error. Unknown bond type (" + buf.kind_ + ")"];
            }
            break;
          case "frac":
            var c = "\\frac{" + buf.p1 + "}{" + buf.p2 + "}";
            res = "\\mathchoice{\\textstyle" + c + "}{" + c + "}{" + c + "}{" + c + "}";
            break;
          case "pu-frac":
            var d = "\\frac{" + _mhchemTexify._goInner(buf.p1) + "}{" + _mhchemTexify._goInner(buf.p2) + "}";
            res = "\\mathchoice{\\textstyle" + d + "}{" + d + "}{" + d + "}{" + d + "}";
            break;
          case "tex-math":
            res = buf.p1 + " ";
            break;
          case "frac-ce":
            res = "\\frac{" + _mhchemTexify._goInner(buf.p1) + "}{" + _mhchemTexify._goInner(buf.p2) + "}";
            break;
          case "overset":
            res = "\\overset{" + _mhchemTexify._goInner(buf.p1) + "}{" + _mhchemTexify._goInner(buf.p2) + "}";
            break;
          case "underset":
            res = "\\underset{" + _mhchemTexify._goInner(buf.p1) + "}{" + _mhchemTexify._goInner(buf.p2) + "}";
            break;
          case "underbrace":
            res = "\\underbrace{" + _mhchemTexify._goInner(buf.p1) + "}_{" + _mhchemTexify._goInner(buf.p2) + "}";
            break;
          case "color":
            res = "{\\color{" + buf.color1 + "}{" + _mhchemTexify._goInner(buf.color2) + "}}";
            break;
          case "color0":
            res = "\\color{" + buf.color + "}";
            break;
          case "arrow":
            var b6 = {
              rd: _mhchemTexify._goInner(buf.rd),
              rq: _mhchemTexify._goInner(buf.rq)
            };
            var arrow = _mhchemTexify._getArrow(buf.r);
            if (b6.rd || b6.rq) {
              if (buf.r === "<=>" || buf.r === "<=>>" || buf.r === "<<=>" || buf.r === "<-->") {
                arrow = "\\long" + arrow;
                if (b6.rd) {
                  arrow = "\\overset{" + b6.rd + "}{" + arrow + "}";
                }
                if (b6.rq) {
                  if (buf.r === "<-->") {
                    arrow = "\\underset{\\lower2mu{" + b6.rq + "}}{" + arrow + "}";
                  } else {
                    arrow = "\\underset{\\lower6mu{" + b6.rq + "}}{" + arrow + "}";
                  }
                }
                arrow = " {}\\mathrel{" + arrow + "}{} ";
              } else {
                if (b6.rq) {
                  arrow += "[{" + b6.rq + "}]";
                }
                arrow += "{" + b6.rd + "}";
                arrow = " {}\\mathrel{\\x" + arrow + "}{} ";
              }
            } else {
              arrow = " {}\\mathrel{\\long" + arrow + "}{} ";
            }
            res = arrow;
            break;
          case "operator":
            res = _mhchemTexify._getOperator(buf.kind_);
            break;
          case "1st-level escape":
            res = buf.p1 + " ";
            break;
          case "space":
            res = " ";
            break;
          case "tinySkip":
            res = "\\mkern2mu";
            break;
          case "entitySkip":
            res = "~";
            break;
          case "pu-space-1":
            res = "~";
            break;
          case "pu-space-2":
            res = "\\mkern3mu ";
            break;
          case "1000 separator":
            res = "\\mkern2mu ";
            break;
          case "commaDecimal":
            res = "{,}";
            break;
          case "comma enumeration L":
            res = "{" + buf.p1 + "}\\mkern6mu ";
            break;
          case "comma enumeration M":
            res = "{" + buf.p1 + "}\\mkern3mu ";
            break;
          case "comma enumeration S":
            res = "{" + buf.p1 + "}\\mkern1mu ";
            break;
          case "hyphen":
            res = "\\text{-}";
            break;
          case "addition compound":
            res = "\\,{\\cdot}\\,";
            break;
          case "electron dot":
            res = "\\mkern1mu \\bullet\\mkern1mu ";
            break;
          case "KV x":
            res = "{\\times}";
            break;
          case "prime":
            res = "\\prime ";
            break;
          case "cdot":
            res = "\\cdot ";
            break;
          case "tight cdot":
            res = "\\mkern1mu{\\cdot}\\mkern1mu ";
            break;
          case "times":
            res = "\\times ";
            break;
          case "circa":
            res = "{\\sim}";
            break;
          case "^":
            res = "uparrow";
            break;
          case "v":
            res = "downarrow";
            break;
          case "ellipsis":
            res = "\\ldots ";
            break;
          case "/":
            res = "/";
            break;
          case " / ":
            res = "\\,/\\,";
            break;
          default:
            assertNever(buf);
            throw ["MhchemBugT", "mhchem bug T. Please report."];
        }
        return res;
      },
      _getArrow: function(a) {
        switch (a) {
          case "->":
            return "rightarrow";
          case "→":
            return "rightarrow";
          case "⟶":
            return "rightarrow";
          case "<-":
            return "leftarrow";
          case "<->":
            return "leftrightarrow";
          case "<-->":
            return "leftrightarrows";
          case "<=>":
            return "rightleftharpoons";
          case "⇌":
            return "rightleftharpoons";
          case "<=>>":
            return "Rightleftharpoons";
          case "<<=>":
            return "Leftrightharpoons";
          default:
            assertNever(a);
            throw ["MhchemBugT", "mhchem bug T. Please report."];
        }
      },
      _getBond: function(a) {
        switch (a) {
          case "-":
            return "{-}";
          case "1":
            return "{-}";
          case "=":
            return "{=}";
          case "2":
            return "{=}";
          case "#":
            return "{\\equiv}";
          case "3":
            return "{\\equiv}";
          case "~":
            return "{\\tripledash}";
          case "~-":
            return "{\\rlap{\\lower.1em{-}}\\raise.1em{\\tripledash}}";
          case "~=":
            return "{\\rlap{\\lower.2em{-}}\\rlap{\\raise.2em{\\tripledash}}-}";
          case "~--":
            return "{\\rlap{\\lower.2em{-}}\\rlap{\\raise.2em{\\tripledash}}-}";
          case "-~-":
            return "{\\rlap{\\lower.2em{-}}\\rlap{\\raise.2em{-}}\\tripledash}";
          case "...":
            return "{{\\cdot}{\\cdot}{\\cdot}}";
          case "....":
            return "{{\\cdot}{\\cdot}{\\cdot}{\\cdot}}";
          case "->":
            return "{\\rightarrow}";
          case "<-":
            return "{\\leftarrow}";
          case "<":
            return "{<}";
          case ">":
            return "{>}";
          default:
            assertNever(a);
            throw ["MhchemBugT", "mhchem bug T. Please report."];
        }
      },
      _getOperator: function(a) {
        switch (a) {
          case "+":
            return " {}+{} ";
          case "-":
            return " {}-{} ";
          case "=":
            return " {}={} ";
          case "<":
            return " {}<{} ";
          case ">":
            return " {}>{} ";
          case "<<":
            return " {}\\ll{} ";
          case ">>":
            return " {}\\gg{} ";
          case "\\pm":
            return " {}\\pm{} ";
          case "\\approx":
            return " {}\\approx{} ";
          case "$\\approx$":
            return " {}\\approx{} ";
          case "v":
            return " \\downarrow{} ";
          case "(v)":
            return " \\downarrow{} ";
          case "^":
            return " \\uparrow{} ";
          case "(^)":
            return " \\uparrow{} ";
          default:
            assertNever(a);
            throw ["MhchemBugT", "mhchem bug T. Please report."];
        }
      }
    };
    function assertNever(a) {
    }
  }
});

// node_modules/mathjax-full/js/input/tex/mhchem/MhchemConfiguration.js
var require_MhchemConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/mhchem/MhchemConfiguration.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.MhchemConfiguration = void 0;
    var Configuration_js_1 = require_Configuration();
    var SymbolMap_js_1 = require_SymbolMap();
    var TexError_js_1 = __importDefault(require_TexError());
    var BaseMethods_js_1 = __importDefault(require_BaseMethods());
    var AmsMethods_js_1 = require_AmsMethods();
    var mhchemParser_js_1 = require_mhchemParser();
    var MhchemMethods = {};
    MhchemMethods.Macro = BaseMethods_js_1.default.Macro;
    MhchemMethods.xArrow = AmsMethods_js_1.AmsMethods.xArrow;
    MhchemMethods.Machine = function(parser, name, machine) {
      var arg = parser.GetArgument(name);
      var tex;
      try {
        tex = mhchemParser_js_1.mhchemParser.toTex(arg, machine);
      } catch (err) {
        throw new TexError_js_1.default(err[0], err[1]);
      }
      parser.string = tex + parser.string.substr(parser.i);
      parser.i = 0;
    };
    new SymbolMap_js_1.CommandMap("mhchem", {
      ce: ["Machine", "ce"],
      pu: ["Machine", "pu"],
      longrightleftharpoons: [
        "Macro",
        "\\stackrel{\\textstyle{-}\\!\\!{\\rightharpoonup}}{\\smash{{\\leftharpoondown}\\!\\!{-}}}"
      ],
      longRightleftharpoons: [
        "Macro",
        "\\stackrel{\\textstyle{-}\\!\\!{\\rightharpoonup}}{\\smash{\\leftharpoondown}}"
      ],
      longLeftrightharpoons: [
        "Macro",
        "\\stackrel{\\textstyle\\vphantom{{-}}{\\rightharpoonup}}{\\smash{{\\leftharpoondown}\\!\\!{-}}}"
      ],
      longleftrightarrows: [
        "Macro",
        "\\stackrel{\\longrightarrow}{\\smash{\\longleftarrow}\\Rule{0px}{.25em}{0px}}"
      ],
      tripledash: [
        "Macro",
        "\\vphantom{-}\\raise2mu{\\kern2mu\\tiny\\text{-}\\kern1mu\\text{-}\\kern1mu\\text{-}\\kern2mu}"
      ],
      xleftrightarrow: ["xArrow", 8596, 6, 6],
      xrightleftharpoons: ["xArrow", 8652, 5, 7],
      xRightleftharpoons: ["xArrow", 8652, 5, 7],
      xLeftrightharpoons: ["xArrow", 8652, 5, 7]
    }, MhchemMethods);
    exports.MhchemConfiguration = Configuration_js_1.Configuration.create("mhchem", { handler: { macro: ["mhchem"] } });
  }
});

// node_modules/mathjax-full/js/input/tex/physics/PhysicsItems.js
var require_PhysicsItems = __commonJS({
  "node_modules/mathjax-full/js/input/tex/physics/PhysicsItems.js"(exports) {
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
    exports.AutoOpen = void 0;
    var StackItem_js_1 = require_StackItem();
    var ParseUtil_js_1 = __importDefault(require_ParseUtil());
    var NodeUtil_js_1 = __importDefault(require_NodeUtil());
    var TexParser_js_1 = __importDefault(require_TexParser());
    var AutoOpen = (function(_super) {
      __extends(AutoOpen2, _super);
      function AutoOpen2() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.openCount = 0;
        return _this;
      }
      Object.defineProperty(AutoOpen2.prototype, "kind", {
        get: function() {
          return "auto open";
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(AutoOpen2.prototype, "isOpen", {
        get: function() {
          return true;
        },
        enumerable: false,
        configurable: true
      });
      AutoOpen2.prototype.toMml = function() {
        var parser = this.factory.configuration.parser;
        var right = this.getProperty("right");
        if (this.getProperty("smash")) {
          var mml_1 = _super.prototype.toMml.call(this);
          var smash = parser.create("node", "mpadded", [mml_1], { height: 0, depth: 0 });
          this.Clear();
          this.Push(parser.create("node", "TeXAtom", [smash]));
        }
        if (right) {
          this.Push(new TexParser_js_1.default(right, parser.stack.env, parser.configuration).mml());
        }
        var mml = ParseUtil_js_1.default.fenced(this.factory.configuration, this.getProperty("open"), _super.prototype.toMml.call(this), this.getProperty("close"), this.getProperty("big"));
        NodeUtil_js_1.default.removeProperties(mml, "open", "close", "texClass");
        return mml;
      };
      AutoOpen2.prototype.checkItem = function(item) {
        if (item.isKind("mml") && item.Size() === 1) {
          var mml = item.toMml();
          if (mml.isKind("mo") && mml.getText() === this.getProperty("open")) {
            this.openCount++;
          }
        }
        var close = item.getProperty("autoclose");
        if (close && close === this.getProperty("close") && !this.openCount--) {
          if (this.getProperty("ignore")) {
            this.Clear();
            return [[], true];
          }
          return [[this.toMml()], true];
        }
        return _super.prototype.checkItem.call(this, item);
      };
      AutoOpen2.errors = Object.assign(Object.create(StackItem_js_1.BaseItem.errors), {
        "stop": ["ExtraOrMissingDelims", "Extra open or missing close delimiter"]
      });
      return AutoOpen2;
    })(StackItem_js_1.BaseItem);
    exports.AutoOpen = AutoOpen;
  }
});

// node_modules/mathjax-full/js/input/tex/physics/PhysicsMethods.js
var require_PhysicsMethods = __commonJS({
  "node_modules/mathjax-full/js/input/tex/physics/PhysicsMethods.js"(exports) {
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
    var BaseMethods_js_1 = __importDefault(require_BaseMethods());
    var TexParser_js_1 = __importDefault(require_TexParser());
    var TexError_js_1 = __importDefault(require_TexError());
    var MmlNode_js_1 = require_MmlNode();
    var ParseUtil_js_1 = __importDefault(require_ParseUtil());
    var NodeUtil_js_1 = __importDefault(require_NodeUtil());
    var NodeFactory_js_1 = require_NodeFactory();
    var PhysicsMethods = {};
    var pairs = {
      "(": ")",
      "[": "]",
      "{": "}",
      "|": "|"
    };
    var biggs = /^(b|B)i(g{1,2})$/;
    PhysicsMethods.Quantity = function(parser, name, open, close, arg, named, variant) {
      if (open === void 0) {
        open = "(";
      }
      if (close === void 0) {
        close = ")";
      }
      if (arg === void 0) {
        arg = false;
      }
      if (named === void 0) {
        named = "";
      }
      if (variant === void 0) {
        variant = "";
      }
      var star = arg ? parser.GetStar() : false;
      var next = parser.GetNext();
      var position = parser.i;
      var big = null;
      if (next === "\\") {
        parser.i++;
        big = parser.GetCS();
        if (!big.match(biggs)) {
          var empty = parser.create("node", "mrow");
          parser.Push(ParseUtil_js_1.default.fenced(parser.configuration, open, empty, close));
          parser.i = position;
          return;
        }
        next = parser.GetNext();
      }
      var right = pairs[next];
      if (arg && next !== "{") {
        throw new TexError_js_1.default("MissingArgFor", "Missing argument for %1", parser.currentCS);
      }
      if (!right) {
        var empty = parser.create("node", "mrow");
        parser.Push(ParseUtil_js_1.default.fenced(parser.configuration, open, empty, close));
        parser.i = position;
        return;
      }
      if (named) {
        var mml = parser.create("token", "mi", { texClass: MmlNode_js_1.TEXCLASS.OP }, named);
        if (variant) {
          NodeUtil_js_1.default.setAttribute(mml, "mathvariant", variant);
        }
        parser.Push(parser.itemFactory.create("fn", mml));
      }
      if (next === "{") {
        var argument = parser.GetArgument(name);
        next = arg ? open : "\\{";
        right = arg ? close : "\\}";
        argument = star ? next + " " + argument + " " + right : big ? "\\" + big + "l" + next + " " + argument + " \\" + big + "r" + right : "\\left" + next + " " + argument + " \\right" + right;
        parser.Push(new TexParser_js_1.default(argument, parser.stack.env, parser.configuration).mml());
        return;
      }
      if (arg) {
        next = open;
        right = close;
      }
      parser.i++;
      parser.Push(parser.itemFactory.create("auto open").setProperties({ open: next, close: right, big }));
    };
    PhysicsMethods.Eval = function(parser, name) {
      var star = parser.GetStar();
      var next = parser.GetNext();
      if (next === "{") {
        var arg = parser.GetArgument(name);
        var replace = "\\left. " + (star ? "\\smash{" + arg + "}" : arg) + " \\vphantom{\\int}\\right|";
        parser.string = parser.string.slice(0, parser.i) + replace + parser.string.slice(parser.i);
        return;
      }
      if (next === "(" || next === "[") {
        parser.i++;
        parser.Push(parser.itemFactory.create("auto open").setProperties({
          open: next,
          close: "|",
          smash: star,
          right: "\\vphantom{\\int}"
        }));
        return;
      }
      throw new TexError_js_1.default("MissingArgFor", "Missing argument for %1", parser.currentCS);
    };
    PhysicsMethods.Commutator = function(parser, name, open, close) {
      if (open === void 0) {
        open = "[";
      }
      if (close === void 0) {
        close = "]";
      }
      var star = parser.GetStar();
      var next = parser.GetNext();
      var big = null;
      if (next === "\\") {
        parser.i++;
        big = parser.GetCS();
        if (!big.match(biggs)) {
          throw new TexError_js_1.default("MissingArgFor", "Missing argument for %1", parser.currentCS);
        }
        next = parser.GetNext();
      }
      if (next !== "{") {
        throw new TexError_js_1.default("MissingArgFor", "Missing argument for %1", parser.currentCS);
      }
      var arg1 = parser.GetArgument(name);
      var arg2 = parser.GetArgument(name);
      var argument = arg1 + "," + arg2;
      argument = star ? open + " " + argument + " " + close : big ? "\\" + big + "l" + open + " " + argument + " \\" + big + "r" + close : "\\left" + open + " " + argument + " \\right" + close;
      parser.Push(new TexParser_js_1.default(argument, parser.stack.env, parser.configuration).mml());
    };
    var latinCap = [65, 90];
    var latinSmall = [97, 122];
    var greekCap = [913, 937];
    var greekSmall = [945, 969];
    var digits = [48, 57];
    function inRange(value, range) {
      return value >= range[0] && value <= range[1];
    }
    function createVectorToken(factory, kind, def, text) {
      var parser = factory.configuration.parser;
      var token = NodeFactory_js_1.NodeFactory.createToken(factory, kind, def, text);
      var code = text.codePointAt(0);
      if (text.length === 1 && !parser.stack.env.font && parser.stack.env.vectorFont && (inRange(code, latinCap) || inRange(code, latinSmall) || inRange(code, greekCap) || inRange(code, digits) || inRange(code, greekSmall) && parser.stack.env.vectorStar || NodeUtil_js_1.default.getAttribute(token, "accent"))) {
        NodeUtil_js_1.default.setAttribute(token, "mathvariant", parser.stack.env.vectorFont);
      }
      return token;
    }
    PhysicsMethods.VectorBold = function(parser, name) {
      var star = parser.GetStar();
      var arg = parser.GetArgument(name);
      var oldToken = parser.configuration.nodeFactory.get("token");
      var oldFont = parser.stack.env.font;
      delete parser.stack.env.font;
      parser.configuration.nodeFactory.set("token", createVectorToken);
      parser.stack.env.vectorFont = star ? "bold-italic" : "bold";
      parser.stack.env.vectorStar = star;
      var node = new TexParser_js_1.default(arg, parser.stack.env, parser.configuration).mml();
      if (oldFont) {
        parser.stack.env.font = oldFont;
      }
      delete parser.stack.env.vectorFont;
      delete parser.stack.env.vectorStar;
      parser.configuration.nodeFactory.set("token", oldToken);
      parser.Push(node);
    };
    PhysicsMethods.StarMacro = function(parser, name, argcount) {
      var parts = [];
      for (var _i = 3; _i < arguments.length; _i++) {
        parts[_i - 3] = arguments[_i];
      }
      var star = parser.GetStar();
      var args = [];
      if (argcount) {
        for (var i = args.length; i < argcount; i++) {
          args.push(parser.GetArgument(name));
        }
      }
      var macro = parts.join(star ? "*" : "");
      macro = ParseUtil_js_1.default.substituteArgs(parser, args, macro);
      parser.string = ParseUtil_js_1.default.addArgs(parser, macro, parser.string.slice(parser.i));
      parser.i = 0;
      ParseUtil_js_1.default.checkMaxMacros(parser);
    };
    var vectorApplication = function(parser, kind, name, operator, fences) {
      var op = new TexParser_js_1.default(operator, parser.stack.env, parser.configuration).mml();
      parser.Push(parser.itemFactory.create(kind, op));
      var left = parser.GetNext();
      var right = pairs[left];
      if (!right) {
        return;
      }
      var lfence = "", rfence = "", arg = "";
      var enlarge = fences.indexOf(left) !== -1;
      if (left === "{") {
        arg = parser.GetArgument(name);
        lfence = enlarge ? "\\left\\{" : "";
        rfence = enlarge ? "\\right\\}" : "";
        var macro = lfence + " " + arg + " " + rfence;
        parser.string = macro + parser.string.slice(parser.i);
        parser.i = 0;
        return;
      }
      if (!enlarge) {
        return;
      }
      parser.i++;
      parser.Push(parser.itemFactory.create("auto open").setProperties({ open: left, close: right }));
    };
    PhysicsMethods.OperatorApplication = function(parser, name, operator) {
      var fences = [];
      for (var _i = 3; _i < arguments.length; _i++) {
        fences[_i - 3] = arguments[_i];
      }
      vectorApplication(parser, "fn", name, operator, fences);
    };
    PhysicsMethods.VectorOperator = function(parser, name, operator) {
      var fences = [];
      for (var _i = 3; _i < arguments.length; _i++) {
        fences[_i - 3] = arguments[_i];
      }
      vectorApplication(parser, "mml", name, operator, fences);
    };
    PhysicsMethods.Expression = function(parser, name, opt, id) {
      if (opt === void 0) {
        opt = true;
      }
      if (id === void 0) {
        id = "";
      }
      id = id || name.slice(1);
      var exp = opt ? parser.GetBrackets(name) : null;
      var mml = parser.create("token", "mi", { texClass: MmlNode_js_1.TEXCLASS.OP }, id);
      if (exp) {
        var sup = new TexParser_js_1.default(exp, parser.stack.env, parser.configuration).mml();
        mml = parser.create("node", "msup", [mml, sup]);
      }
      parser.Push(parser.itemFactory.create("fn", mml));
      if (parser.GetNext() !== "(") {
        return;
      }
      parser.i++;
      parser.Push(parser.itemFactory.create("auto open").setProperties({ open: "(", close: ")" }));
    };
    PhysicsMethods.Qqtext = function(parser, name, text) {
      var star = parser.GetStar();
      var arg = text ? text : parser.GetArgument(name);
      var replace = (star ? "" : "\\quad") + "\\text{" + arg + "}\\quad ";
      parser.string = parser.string.slice(0, parser.i) + replace + parser.string.slice(parser.i);
    };
    PhysicsMethods.Differential = function(parser, name, op) {
      var optArg = parser.GetBrackets(name);
      var power = optArg != null ? "^{" + optArg + "}" : " ";
      var parens = parser.GetNext() === "(";
      var braces = parser.GetNext() === "{";
      var macro = op + power;
      if (!(parens || braces)) {
        macro += parser.GetArgument(name, true) || "";
        var mml = new TexParser_js_1.default(macro, parser.stack.env, parser.configuration).mml();
        parser.Push(mml);
        return;
      }
      if (braces) {
        macro += parser.GetArgument(name);
        var mml = new TexParser_js_1.default(macro, parser.stack.env, parser.configuration).mml();
        parser.Push(parser.create("node", "TeXAtom", [mml], { texClass: MmlNode_js_1.TEXCLASS.OP }));
        return;
      }
      parser.Push(new TexParser_js_1.default(macro, parser.stack.env, parser.configuration).mml());
      parser.i++;
      parser.Push(parser.itemFactory.create("auto open").setProperties({ open: "(", close: ")" }));
    };
    PhysicsMethods.Derivative = function(parser, name, argMax, op) {
      var star = parser.GetStar();
      var optArg = parser.GetBrackets(name);
      var argCounter = 1;
      var args = [];
      args.push(parser.GetArgument(name));
      while (parser.GetNext() === "{" && argCounter < argMax) {
        args.push(parser.GetArgument(name));
        argCounter++;
      }
      var ignore = false;
      var power1 = " ";
      var power2 = " ";
      if (argMax > 2 && args.length > 2) {
        power1 = "^{" + (args.length - 1) + "}";
        ignore = true;
      } else if (optArg != null) {
        if (argMax > 2 && args.length > 1) {
          ignore = true;
        }
        power1 = "^{" + optArg + "}";
        power2 = power1;
      }
      var frac = star ? "\\flatfrac" : "\\frac";
      var first = args.length > 1 ? args[0] : "";
      var second = args.length > 1 ? args[1] : args[0];
      var rest = "";
      for (var i = 2, arg = void 0; arg = args[i]; i++) {
        rest += op + " " + arg;
      }
      var macro = frac + "{" + op + power1 + first + "}{" + op + " " + second + power2 + " " + rest + "}";
      parser.Push(new TexParser_js_1.default(macro, parser.stack.env, parser.configuration).mml());
      if (parser.GetNext() === "(") {
        parser.i++;
        parser.Push(parser.itemFactory.create("auto open").setProperties({ open: "(", close: ")", ignore }));
      }
    };
    PhysicsMethods.Bra = function(parser, name) {
      var starBra = parser.GetStar();
      var bra = parser.GetArgument(name);
      var ket = "";
      var hasKet = false;
      var starKet = false;
      if (parser.GetNext() === "\\") {
        var saveI = parser.i;
        parser.i++;
        var cs = parser.GetCS();
        var symbol = parser.lookup("macro", cs);
        if (symbol && symbol.symbol === "ket") {
          hasKet = true;
          saveI = parser.i;
          starKet = parser.GetStar();
          if (parser.GetNext() === "{") {
            ket = parser.GetArgument(cs, true);
          } else {
            parser.i = saveI;
            starKet = false;
          }
        } else {
          parser.i = saveI;
        }
      }
      var macro = "";
      if (hasKet) {
        macro = starBra || starKet ? "\\langle{".concat(bra, "}\\vert{").concat(ket, "}\\rangle") : "\\left\\langle{".concat(bra, "}\\middle\\vert{").concat(ket, "}\\right\\rangle");
      } else {
        macro = starBra || starKet ? "\\langle{".concat(bra, "}\\vert") : "\\left\\langle{".concat(bra, "}\\right\\vert{").concat(ket, "}");
      }
      parser.Push(new TexParser_js_1.default(macro, parser.stack.env, parser.configuration).mml());
    };
    PhysicsMethods.Ket = function(parser, name) {
      var star = parser.GetStar();
      var ket = parser.GetArgument(name);
      var macro = star ? "\\vert{".concat(ket, "}\\rangle") : "\\left\\vert{".concat(ket, "}\\right\\rangle");
      parser.Push(new TexParser_js_1.default(macro, parser.stack.env, parser.configuration).mml());
    };
    PhysicsMethods.BraKet = function(parser, name) {
      var star = parser.GetStar();
      var bra = parser.GetArgument(name);
      var ket = null;
      if (parser.GetNext() === "{") {
        ket = parser.GetArgument(name, true);
      }
      var macro = "";
      if (ket == null) {
        macro = star ? "\\langle{".concat(bra, "}\\vert{").concat(bra, "}\\rangle") : "\\left\\langle{".concat(bra, "}\\middle\\vert{").concat(bra, "}\\right\\rangle");
      } else {
        macro = star ? "\\langle{".concat(bra, "}\\vert{").concat(ket, "}\\rangle") : "\\left\\langle{".concat(bra, "}\\middle\\vert{").concat(ket, "}\\right\\rangle");
      }
      parser.Push(new TexParser_js_1.default(macro, parser.stack.env, parser.configuration).mml());
    };
    PhysicsMethods.KetBra = function(parser, name) {
      var star = parser.GetStar();
      var ket = parser.GetArgument(name);
      var bra = null;
      if (parser.GetNext() === "{") {
        bra = parser.GetArgument(name, true);
      }
      var macro = "";
      if (bra == null) {
        macro = star ? "\\vert{".concat(ket, "}\\rangle\\!\\langle{").concat(ket, "}\\vert") : "\\left\\vert{".concat(ket, "}\\middle\\rangle\\!\\middle\\langle{").concat(ket, "}\\right\\vert");
      } else {
        macro = star ? "\\vert{".concat(ket, "}\\rangle\\!\\langle{").concat(bra, "}\\vert") : "\\left\\vert{".concat(ket, "}\\middle\\rangle\\!\\middle\\langle{").concat(bra, "}\\right\\vert");
      }
      parser.Push(new TexParser_js_1.default(macro, parser.stack.env, parser.configuration).mml());
    };
    function outputBraket(_a, star1, star2) {
      var _b = __read(_a, 3), arg1 = _b[0], arg2 = _b[1], arg3 = _b[2];
      return star1 && star2 ? "\\left\\langle{".concat(arg1, "}\\middle\\vert{").concat(arg2, "}\\middle\\vert{").concat(arg3, "}\\right\\rangle") : star1 ? "\\langle{".concat(arg1, "}\\vert{").concat(arg2, "}\\vert{").concat(arg3, "}\\rangle") : "\\left\\langle{".concat(arg1, "}\\right\\vert{").concat(arg2, "}\\left\\vert{").concat(arg3, "}\\right\\rangle");
    }
    PhysicsMethods.Expectation = function(parser, name) {
      var star1 = parser.GetStar();
      var star2 = star1 && parser.GetStar();
      var arg1 = parser.GetArgument(name);
      var arg2 = null;
      if (parser.GetNext() === "{") {
        arg2 = parser.GetArgument(name, true);
      }
      var macro = arg1 && arg2 ? outputBraket([arg2, arg1, arg2], star1, star2) : star1 ? "\\langle {".concat(arg1, "} \\rangle") : "\\left\\langle {".concat(arg1, "} \\right\\rangle");
      parser.Push(new TexParser_js_1.default(macro, parser.stack.env, parser.configuration).mml());
    };
    PhysicsMethods.MatrixElement = function(parser, name) {
      var star1 = parser.GetStar();
      var star2 = star1 && parser.GetStar();
      var arg1 = parser.GetArgument(name);
      var arg2 = parser.GetArgument(name);
      var arg3 = parser.GetArgument(name);
      var macro = outputBraket([arg1, arg2, arg3], star1, star2);
      parser.Push(new TexParser_js_1.default(macro, parser.stack.env, parser.configuration).mml());
    };
    PhysicsMethods.MatrixQuantity = function(parser, name, small) {
      var star = parser.GetStar();
      var next = parser.GetNext();
      var array = small ? "smallmatrix" : "array";
      var arg = "";
      var open = "";
      var close = "";
      switch (next) {
        case "{":
          arg = parser.GetArgument(name);
          break;
        case "(":
          parser.i++;
          open = star ? "\\lgroup" : "(";
          close = star ? "\\rgroup" : ")";
          arg = parser.GetUpTo(name, ")");
          break;
        case "[":
          parser.i++;
          open = "[";
          close = "]";
          arg = parser.GetUpTo(name, "]");
          break;
        case "|":
          parser.i++;
          open = "|";
          close = "|";
          arg = parser.GetUpTo(name, "|");
          break;
        default:
          open = "(";
          close = ")";
          break;
      }
      var macro = (open ? "\\left" : "") + open + "\\begin{" + array + "}{} " + arg + "\\end{" + array + "}" + (open ? "\\right" : "") + close;
      parser.Push(new TexParser_js_1.default(macro, parser.stack.env, parser.configuration).mml());
    };
    PhysicsMethods.IdentityMatrix = function(parser, name) {
      var arg = parser.GetArgument(name);
      var size = parseInt(arg, 10);
      if (isNaN(size)) {
        throw new TexError_js_1.default("InvalidNumber", "Invalid number");
      }
      if (size <= 1) {
        parser.string = "1" + parser.string.slice(parser.i);
        parser.i = 0;
        return;
      }
      var zeros = Array(size).fill("0");
      var columns = [];
      for (var i = 0; i < size; i++) {
        var row = zeros.slice();
        row[i] = "1";
        columns.push(row.join(" & "));
      }
      parser.string = columns.join("\\\\ ") + parser.string.slice(parser.i);
      parser.i = 0;
    };
    PhysicsMethods.XMatrix = function(parser, name) {
      var star = parser.GetStar();
      var arg1 = parser.GetArgument(name);
      var arg2 = parser.GetArgument(name);
      var arg3 = parser.GetArgument(name);
      var n = parseInt(arg2, 10);
      var m = parseInt(arg3, 10);
      if (isNaN(n) || isNaN(m) || m.toString() !== arg3 || n.toString() !== arg2) {
        throw new TexError_js_1.default("InvalidNumber", "Invalid number");
      }
      n = n < 1 ? 1 : n;
      m = m < 1 ? 1 : m;
      if (!star) {
        var row = Array(m).fill(arg1).join(" & ");
        var matrix_1 = Array(n).fill(row).join("\\\\ ");
        parser.string = matrix_1 + parser.string.slice(parser.i);
        parser.i = 0;
        return;
      }
      var matrix = "";
      if (n === 1 && m === 1) {
        matrix = arg1;
      } else if (n === 1) {
        var row = [];
        for (var i = 1; i <= m; i++) {
          row.push("".concat(arg1, "_{").concat(i, "}"));
        }
        matrix = row.join(" & ");
      } else if (m === 1) {
        var row = [];
        for (var i = 1; i <= n; i++) {
          row.push("".concat(arg1, "_{").concat(i, "}"));
        }
        matrix = row.join("\\\\ ");
      } else {
        var rows = [];
        for (var i = 1; i <= n; i++) {
          var row = [];
          for (var j = 1; j <= m; j++) {
            row.push("".concat(arg1, "_{{").concat(i, "}{").concat(j, "}}"));
          }
          rows.push(row.join(" & "));
        }
        matrix = rows.join("\\\\ ");
      }
      parser.string = matrix + parser.string.slice(parser.i);
      parser.i = 0;
      return;
    };
    PhysicsMethods.PauliMatrix = function(parser, name) {
      var arg = parser.GetArgument(name);
      var matrix = arg.slice(1);
      switch (arg[0]) {
        case "0":
          matrix += " 1 & 0\\\\ 0 & 1";
          break;
        case "1":
        case "x":
          matrix += " 0 & 1\\\\ 1 & 0";
          break;
        case "2":
        case "y":
          matrix += " 0 & -i\\\\ i & 0";
          break;
        case "3":
        case "z":
          matrix += " 1 & 0\\\\ 0 & -1";
          break;
        default:
      }
      parser.string = matrix + parser.string.slice(parser.i);
      parser.i = 0;
    };
    PhysicsMethods.DiagonalMatrix = function(parser, name, anti) {
      if (parser.GetNext() !== "{") {
        return;
      }
      var startI = parser.i;
      parser.GetArgument(name);
      var endI = parser.i;
      parser.i = startI + 1;
      var elements = [];
      var element = "";
      var currentI = parser.i;
      while (currentI < endI) {
        try {
          element = parser.GetUpTo(name, ",");
        } catch (e) {
          parser.i = endI;
          elements.push(parser.string.slice(currentI, endI - 1));
          break;
        }
        if (parser.i >= endI) {
          elements.push(parser.string.slice(currentI, endI));
          break;
        }
        currentI = parser.i;
        elements.push(element);
      }
      parser.string = makeDiagMatrix(elements, anti) + parser.string.slice(endI);
      parser.i = 0;
    };
    function makeDiagMatrix(elements, anti) {
      var length = elements.length;
      var matrix = [];
      for (var i = 0; i < length; i++) {
        matrix.push(Array(anti ? length - i : i + 1).join("&") + "\\mqty{" + elements[i] + "}");
      }
      return matrix.join("\\\\ ");
    }
    PhysicsMethods.AutoClose = function(parser, fence, _texclass) {
      var mo = parser.create("token", "mo", { stretchy: false }, fence);
      var item = parser.itemFactory.create("mml", mo).setProperties({ autoclose: fence });
      parser.Push(item);
    };
    PhysicsMethods.Vnabla = function(parser, _name) {
      var argument = parser.options.physics.arrowdel ? "\\vec{\\gradientnabla}" : "{\\gradientnabla}";
      return parser.Push(new TexParser_js_1.default(argument, parser.stack.env, parser.configuration).mml());
    };
    PhysicsMethods.DiffD = function(parser, _name) {
      var argument = parser.options.physics.italicdiff ? "d" : "{\\rm d}";
      return parser.Push(new TexParser_js_1.default(argument, parser.stack.env, parser.configuration).mml());
    };
    PhysicsMethods.Macro = BaseMethods_js_1.default.Macro;
    PhysicsMethods.NamedFn = BaseMethods_js_1.default.NamedFn;
    PhysicsMethods.Array = BaseMethods_js_1.default.Array;
    exports.default = PhysicsMethods;
  }
});

// node_modules/mathjax-full/js/input/tex/physics/PhysicsMappings.js
var require_PhysicsMappings = __commonJS({
  "node_modules/mathjax-full/js/input/tex/physics/PhysicsMappings.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    var SymbolMap_js_1 = require_SymbolMap();
    var PhysicsMethods_js_1 = __importDefault(require_PhysicsMethods());
    var TexConstants_js_1 = require_TexConstants();
    var ParseMethods_js_1 = __importDefault(require_ParseMethods());
    var MmlNode_js_1 = require_MmlNode();
    new SymbolMap_js_1.CommandMap("Physics-automatic-bracing-macros", {
      "quantity": "Quantity",
      "qty": "Quantity",
      "pqty": ["Quantity", "(", ")", true],
      "bqty": ["Quantity", "[", "]", true],
      "vqty": ["Quantity", "|", "|", true],
      "Bqty": ["Quantity", "\\{", "\\}", true],
      "absolutevalue": ["Quantity", "|", "|", true],
      "abs": ["Quantity", "|", "|", true],
      "norm": ["Quantity", "\\|", "\\|", true],
      "evaluated": "Eval",
      "eval": "Eval",
      "order": [
        "Quantity",
        "(",
        ")",
        true,
        "O",
        TexConstants_js_1.TexConstant.Variant.CALLIGRAPHIC
      ],
      "commutator": "Commutator",
      "comm": "Commutator",
      "anticommutator": ["Commutator", "\\{", "\\}"],
      "acomm": ["Commutator", "\\{", "\\}"],
      "poissonbracket": ["Commutator", "\\{", "\\}"],
      "pb": ["Commutator", "\\{", "\\}"]
    }, PhysicsMethods_js_1.default);
    new SymbolMap_js_1.CharacterMap("Physics-vector-mo", ParseMethods_js_1.default.mathchar0mo, {
      dotproduct: ["⋅", { mathvariant: TexConstants_js_1.TexConstant.Variant.BOLD }],
      vdot: ["⋅", { mathvariant: TexConstants_js_1.TexConstant.Variant.BOLD }],
      crossproduct: "×",
      cross: "×",
      cp: "×",
      gradientnabla: ["∇", { mathvariant: TexConstants_js_1.TexConstant.Variant.BOLD }]
    });
    new SymbolMap_js_1.CharacterMap("Physics-vector-mi", ParseMethods_js_1.default.mathchar0mi, {
      real: ["ℜ", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }],
      imaginary: ["ℑ", { mathvariant: TexConstants_js_1.TexConstant.Variant.NORMAL }]
    });
    new SymbolMap_js_1.CommandMap("Physics-vector-macros", {
      "vnabla": "Vnabla",
      "vectorbold": "VectorBold",
      "vb": "VectorBold",
      "vectorarrow": ["StarMacro", 1, "\\vec{\\vb", "{#1}}"],
      "va": ["StarMacro", 1, "\\vec{\\vb", "{#1}}"],
      "vectorunit": ["StarMacro", 1, "\\hat{\\vb", "{#1}}"],
      "vu": ["StarMacro", 1, "\\hat{\\vb", "{#1}}"],
      "gradient": ["OperatorApplication", "\\vnabla", "(", "["],
      "grad": ["OperatorApplication", "\\vnabla", "(", "["],
      "divergence": ["VectorOperator", "\\vnabla\\vdot", "(", "["],
      "div": ["VectorOperator", "\\vnabla\\vdot", "(", "["],
      "curl": ["VectorOperator", "\\vnabla\\crossproduct", "(", "["],
      "laplacian": ["OperatorApplication", "\\nabla^2", "(", "["]
    }, PhysicsMethods_js_1.default);
    new SymbolMap_js_1.CommandMap("Physics-expressions-macros", {
      "sin": "Expression",
      "sinh": "Expression",
      "arcsin": "Expression",
      "asin": "Expression",
      "cos": "Expression",
      "cosh": "Expression",
      "arccos": "Expression",
      "acos": "Expression",
      "tan": "Expression",
      "tanh": "Expression",
      "arctan": "Expression",
      "atan": "Expression",
      "csc": "Expression",
      "csch": "Expression",
      "arccsc": "Expression",
      "acsc": "Expression",
      "sec": "Expression",
      "sech": "Expression",
      "arcsec": "Expression",
      "asec": "Expression",
      "cot": "Expression",
      "coth": "Expression",
      "arccot": "Expression",
      "acot": "Expression",
      "exp": ["Expression", false],
      "log": "Expression",
      "ln": "Expression",
      "det": ["Expression", false],
      "Pr": ["Expression", false],
      "tr": ["Expression", false],
      "trace": ["Expression", false, "tr"],
      "Tr": ["Expression", false],
      "Trace": ["Expression", false, "Tr"],
      "rank": "NamedFn",
      "erf": ["Expression", false],
      "Residue": ["Macro", "\\mathrm{Res}"],
      "Res": ["OperatorApplication", "\\Residue", "(", "[", "{"],
      "principalvalue": ["OperatorApplication", "{\\cal P}"],
      "pv": ["OperatorApplication", "{\\cal P}"],
      "PV": ["OperatorApplication", "{\\rm P.V.}"],
      "Re": ["OperatorApplication", "\\mathrm{Re}", "{"],
      "Im": ["OperatorApplication", "\\mathrm{Im}", "{"],
      "sine": ["NamedFn", "sin"],
      "hypsine": ["NamedFn", "sinh"],
      "arcsine": ["NamedFn", "arcsin"],
      "asine": ["NamedFn", "asin"],
      "cosine": ["NamedFn", "cos"],
      "hypcosine": ["NamedFn", "cosh"],
      "arccosine": ["NamedFn", "arccos"],
      "acosine": ["NamedFn", "acos"],
      "tangent": ["NamedFn", "tan"],
      "hyptangent": ["NamedFn", "tanh"],
      "arctangent": ["NamedFn", "arctan"],
      "atangent": ["NamedFn", "atan"],
      "cosecant": ["NamedFn", "csc"],
      "hypcosecant": ["NamedFn", "csch"],
      "arccosecant": ["NamedFn", "arccsc"],
      "acosecant": ["NamedFn", "acsc"],
      "secant": ["NamedFn", "sec"],
      "hypsecant": ["NamedFn", "sech"],
      "arcsecant": ["NamedFn", "arcsec"],
      "asecant": ["NamedFn", "asec"],
      "cotangent": ["NamedFn", "cot"],
      "hypcotangent": ["NamedFn", "coth"],
      "arccotangent": ["NamedFn", "arccot"],
      "acotangent": ["NamedFn", "acot"],
      "exponential": ["NamedFn", "exp"],
      "logarithm": ["NamedFn", "log"],
      "naturallogarithm": ["NamedFn", "ln"],
      "determinant": ["NamedFn", "det"],
      "Probability": ["NamedFn", "Pr"]
    }, PhysicsMethods_js_1.default);
    new SymbolMap_js_1.CommandMap("Physics-quick-quad-macros", {
      "qqtext": "Qqtext",
      "qq": "Qqtext",
      "qcomma": ["Macro", "\\qqtext*{,}"],
      "qc": ["Macro", "\\qqtext*{,}"],
      "qcc": ["Qqtext", "c.c."],
      "qif": ["Qqtext", "if"],
      "qthen": ["Qqtext", "then"],
      "qelse": ["Qqtext", "else"],
      "qotherwise": ["Qqtext", "otherwise"],
      "qunless": ["Qqtext", "unless"],
      "qgiven": ["Qqtext", "given"],
      "qusing": ["Qqtext", "using"],
      "qassume": ["Qqtext", "assume"],
      "qsince": ["Qqtext", "since"],
      "qlet": ["Qqtext", "let"],
      "qfor": ["Qqtext", "for"],
      "qall": ["Qqtext", "all"],
      "qeven": ["Qqtext", "even"],
      "qodd": ["Qqtext", "odd"],
      "qinteger": ["Qqtext", "integer"],
      "qand": ["Qqtext", "and"],
      "qor": ["Qqtext", "or"],
      "qas": ["Qqtext", "as"],
      "qin": ["Qqtext", "in"]
    }, PhysicsMethods_js_1.default);
    new SymbolMap_js_1.CommandMap("Physics-derivative-macros", {
      "diffd": "DiffD",
      "flatfrac": ["Macro", "\\left.#1\\middle/#2\\right.", 2],
      "differential": ["Differential", "\\diffd"],
      "dd": ["Differential", "\\diffd"],
      "variation": ["Differential", "\\delta"],
      "var": ["Differential", "\\delta"],
      "derivative": ["Derivative", 2, "\\diffd"],
      "dv": ["Derivative", 2, "\\diffd"],
      "partialderivative": ["Derivative", 3, "\\partial"],
      "pderivative": ["Derivative", 3, "\\partial"],
      "pdv": ["Derivative", 3, "\\partial"],
      "functionalderivative": ["Derivative", 2, "\\delta"],
      "fderivative": ["Derivative", 2, "\\delta"],
      "fdv": ["Derivative", 2, "\\delta"]
    }, PhysicsMethods_js_1.default);
    new SymbolMap_js_1.CommandMap("Physics-bra-ket-macros", {
      "bra": "Bra",
      "ket": "Ket",
      "innerproduct": "BraKet",
      "ip": "BraKet",
      "braket": "BraKet",
      "outerproduct": "KetBra",
      "dyad": "KetBra",
      "ketbra": "KetBra",
      "op": "KetBra",
      "expectationvalue": "Expectation",
      "expval": "Expectation",
      "ev": "Expectation",
      "matrixelement": "MatrixElement",
      "matrixel": "MatrixElement",
      "mel": "MatrixElement"
    }, PhysicsMethods_js_1.default);
    new SymbolMap_js_1.CommandMap("Physics-matrix-macros", {
      "matrixquantity": "MatrixQuantity",
      "mqty": "MatrixQuantity",
      "pmqty": ["Macro", "\\mqty(#1)", 1],
      "Pmqty": ["Macro", "\\mqty*(#1)", 1],
      "bmqty": ["Macro", "\\mqty[#1]", 1],
      "vmqty": ["Macro", "\\mqty|#1|", 1],
      "smallmatrixquantity": ["MatrixQuantity", true],
      "smqty": ["MatrixQuantity", true],
      "spmqty": ["Macro", "\\smqty(#1)", 1],
      "sPmqty": ["Macro", "\\smqty*(#1)", 1],
      "sbmqty": ["Macro", "\\smqty[#1]", 1],
      "svmqty": ["Macro", "\\smqty|#1|", 1],
      "matrixdeterminant": ["Macro", "\\vmqty{#1}", 1],
      "mdet": ["Macro", "\\vmqty{#1}", 1],
      "smdet": ["Macro", "\\svmqty{#1}", 1],
      "identitymatrix": "IdentityMatrix",
      "imat": "IdentityMatrix",
      "xmatrix": "XMatrix",
      "xmat": "XMatrix",
      "zeromatrix": ["Macro", "\\xmat{0}{#1}{#2}", 2],
      "zmat": ["Macro", "\\xmat{0}{#1}{#2}", 2],
      "paulimatrix": "PauliMatrix",
      "pmat": "PauliMatrix",
      "diagonalmatrix": "DiagonalMatrix",
      "dmat": "DiagonalMatrix",
      "antidiagonalmatrix": ["DiagonalMatrix", true],
      "admat": ["DiagonalMatrix", true]
    }, PhysicsMethods_js_1.default);
    new SymbolMap_js_1.EnvironmentMap("Physics-aux-envs", ParseMethods_js_1.default.environment, {
      smallmatrix: ["Array", null, null, null, "c", "0.333em", ".2em", "S", 1]
    }, PhysicsMethods_js_1.default);
    new SymbolMap_js_1.MacroMap("Physics-characters", {
      "|": ["AutoClose", MmlNode_js_1.TEXCLASS.ORD],
      ")": "AutoClose",
      "]": "AutoClose"
    }, PhysicsMethods_js_1.default);
  }
});

// node_modules/mathjax-full/js/input/tex/physics/PhysicsConfiguration.js
var require_PhysicsConfiguration = __commonJS({
  "node_modules/mathjax-full/js/input/tex/physics/PhysicsConfiguration.js"(exports) {
    "use strict";
    var _a;
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.PhysicsConfiguration = void 0;
    var Configuration_js_1 = require_Configuration();
    var PhysicsItems_js_1 = require_PhysicsItems();
    require_PhysicsMappings();
    exports.PhysicsConfiguration = Configuration_js_1.Configuration.create("physics", {
      handler: {
        macro: [
          "Physics-automatic-bracing-macros",
          "Physics-vector-macros",
          "Physics-vector-mo",
          "Physics-vector-mi",
          "Physics-derivative-macros",
          "Physics-expressions-macros",
          "Physics-quick-quad-macros",
          "Physics-bra-ket-macros",
          "Physics-matrix-macros"
        ],
        character: ["Physics-characters"],
        environment: ["Physics-aux-envs"]
      },
      items: (_a = {}, _a[PhysicsItems_js_1.AutoOpen.prototype.kind] = PhysicsItems_js_1.AutoOpen, _a),
      options: {
        physics: {
          italicdiff: false,
          arrowdel: false
        }
      }
    });
  }
});

export {
  require_MhchemConfiguration,
  require_PhysicsConfiguration
};
/*! Bundled license information:

mhchemparser/dist/mhchemParser.js:
  (*!
   *************************************************************************
   *
   *  mhchemParser.ts
   *  4.2.1
   *
   *  Parser for the \ce command and \pu command for MathJax and Co.
   *
   *  mhchem's \ce is a tool for writing beautiful chemical equations easily.
   *  mhchem's \pu is a tool for writing physical units easily.
   *
   *  ----------------------------------------------------------------------
   *
   *  Copyright (c) 2015-2023 Martin Hensel
   *
   *  Licensed under the Apache License, Version 2.0 (the "License");
   *  you may not use this file except in compliance with the License.
   *  You may obtain a copy of the License at
   *
   *      http://www.apache.org/licenses/LICENSE-2.0
   *
   *  Unless required by applicable law or agreed to in writing, software
   *  distributed under the License is distributed on an "AS IS" BASIS,
   *  WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   *  See the License for the specific language governing permissions and
   *  limitations under the License.
   *
   *  ----------------------------------------------------------------------
   *
   *  https://github.com/mhchem/mhchemParser
   *
   *)
*/
