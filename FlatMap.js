// Import required RxJS modules
const { of, from } = require('rxjs');
const { mergeMap } = require('rxjs/operators');

// Create an observable stream
of("Hello", "RxJS")
  .pipe(
    // mergeMap (a.k.a flatMap) flattens inner observables
    mergeMap(word => from(word.split('')))
  )
  .subscribe(result => console.log("flatMap →", result));
