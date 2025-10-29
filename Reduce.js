// Import required RxJS modules
const { of } = require('rxjs');
const { reduce } = require('rxjs/operators');

// Create an observable stream
of(1, 2, 3, 4, 5)
  .pipe(
    reduce((acc, val) => acc + val, 0) // Accumulate sum of all emitted values
  )
  .subscribe(result => console.log("reduce →", result));
