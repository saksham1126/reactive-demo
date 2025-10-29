// Import required RxJS modules
const { of } = require('rxjs');
const { filter } = require('rxjs/operators');

// Create an observable stream
of(1, 2, 3, 4, 5, 6)
  .pipe(
    filter(x => x % 2 === 0) // Allow only even numbers to pass
  )
  .subscribe(result => console.log("filter →", result));
