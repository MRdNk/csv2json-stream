var assert = require('assert');
var csv2json = require('../');

function read(options) {
  var stream = csv2json(options);
  var result = [];
  stream.on('data', function (row) { result.push(JSON.parse(row)); });
  stream.write('First  Na');
  stream.write('me,Last Name\nJo Ann,Smith\nSam,Jones');
  stream.end();
  return result;
}

assert.deepStrictEqual(read({ headers: true, underscoreHeaders: true }), [
  { First_Name: 'Jo Ann', Last_Name: 'Smith' },
  { First_Name: 'Sam', Last_Name: 'Jones' }
]);
assert.strictEqual(read({ headers: true })[0]['First  Name'], 'Jo Ann');
