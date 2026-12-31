var bound;
for (i in {}) {}
for (j of []) {}
for (bound in {}) {}
for (var k in {}) {}
for ([a, { b }] of []) {}
({ p, q: r = 1, ...s } = {});
[t, , ...u] = [];
[bound, obj.prop] = [];
function f () {
  for (i in {}) {
    v = i;
  }
  w++;
}
