var exports = {},
  _dewExec = false;
var _global = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : global;
export function dew() {
  if (_dewExec) return exports;
  _dewExec = true;
  function update() {
    let _arguments = arguments;
    _arguments++;
    return _arguments;
  }
  function nested() {
    let _arguments2 = arguments;
    _arguments2 = 1;
    (function inner() {
      let _arguments3 = arguments;
      _arguments3 = 2;
    })();
    _arguments2++;
    return _arguments2;
  }
  function targets() {
    let _arguments4 = arguments;
    before(arguments);
    for (_arguments4 in {}) {}
    ({
      arguments: _arguments4
    } = {});
    [_arguments4 = 1] = [];
    return () => {
      _arguments4 = 5;
    };
  }
  var obj = {
    method() {
      let _arguments5 = arguments;
      _arguments5 = 1;
      return _arguments5;
    }
  };
  var arrow = () => {
    _global.arguments = 1;
  };
  return exports;
}