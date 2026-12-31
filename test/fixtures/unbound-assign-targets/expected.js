var exports = {},
  _dewExec = false;
var _global = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : global;
export function dew() {
  if (_dewExec) return exports;
  _dewExec = true;
  var bound;
  for (_global.i in {}) {}
  for (_global.j of []) {}
  for (bound in {}) {}
  for (var k in {}) {}
  for ([_global.a, {
    b: _global.b
  }] of []) {}
  ({
    p: _global.p,
    q: _global.r = 1,
    ..._global.s
  } = {});
  [_global.t,, ..._global.u] = [];
  [bound, obj.prop] = [];
  function f() {
    for (_global.i in {}) {
      _global.v = i;
    }
    w++;
  }
  return exports;
}