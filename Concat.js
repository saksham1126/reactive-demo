// Import required RxJS modules
const { of, concat } = require('rxjs');

// Create two observables
const first = of('A', 'B', 'C');
const second = of('D', 'E', 'F');

// Concatenate them sequentially
concat(first, second).subscribe(result => console.log("concat →", result));
