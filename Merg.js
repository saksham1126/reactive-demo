// Import required RxJS modules
const { of, merge } = require('rxjs');

// Create two observables
const stream1 = of('A', 'B', 'C');
const stream2 = of('1', '2', '3');

// Merge them concurrently
merge(stream1, stream2).subscribe(result => console.log("merge →", result));
