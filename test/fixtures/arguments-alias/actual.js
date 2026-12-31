function update () {
  arguments++;
  return arguments;
}
function nested () {
  arguments = 1;
  (function inner () {
    arguments = 2;
  })();
  arguments++;
  return arguments;
}
function targets () {
  before(arguments);
  for (arguments in {}) {}
  ({ arguments } = {});
  [arguments = 1] = [];
  return () => {
    arguments = 5;
  };
}
var obj = {
  method () {
    arguments = 1;
    return arguments;
  }
};
var arrow = () => {
  arguments = 1;
};
