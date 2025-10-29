// Import required RxJS modules
const { of, zip } = require("rxjs");

// Create two observables
const letters = of("A", "B", "C");
const numbers = of(1, 2, 3);

// Zip them together (pair each emission by index)
zip(letters, numbers).subscribe(([a, b]) => console.log("zip →", a + b));
