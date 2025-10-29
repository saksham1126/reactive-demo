// Import required RxJS modules
const { of } = require('rxjs');
const { map } = require('rxjs/operators');

// Create an observable stream
of(1, 2, 3, 4, 5)
  .pipe(
    map(x => x * 2) // Transform each emitted value
  )
  .subscribe(result => console.log("map →", result));
