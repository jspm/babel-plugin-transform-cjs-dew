var exports = {},
  _dewExec = false;
var _global = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : global;
export function dew() {
  if (_dewExec) return exports;
  _dewExec = true;
  _global.eval = 1;
  _global.eval += 2;
  _global.eval++;
  _global.arguments = 1;
  _global.arguments++;
  for (_global.eval in {}) {}
  for (_global.arguments of []) {}
  ({
    eval: _global.eval
  } = {});
  [_global.eval] = [];
  function f() {
    _global.eval = 1;
    return eval;
  }
  exports = eval;
  return exports;
}