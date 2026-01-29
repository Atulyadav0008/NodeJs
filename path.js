const path = require('path');
console.log(path.basename(__filename));
console.log(path.basename('C:\\temp\\myfile.html'));
console.log(path.extname(__filename));
// Returns: 'C:\\temp\\myfile.html'