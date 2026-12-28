eval = 1;
eval += 2;
eval++;
arguments = 1;
arguments++;
for (eval in {}) {}
for (arguments of []) {}
({ eval } = {});
([eval] = []);
function f() {
  eval = 1;
  return eval;
}
module.exports = eval;
