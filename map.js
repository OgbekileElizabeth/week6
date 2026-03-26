// Map with object keys:  
const cache = new Map();
const user = {id: 1 
};
cache.set(user, 'data');
console.log('cache:', Object.fromEntries(cache));  

const phoneBook = new Map();
phoneBook.set('Babatunde', '1234');
console.log('phonebook:', Object.fromEntries(phoneBook));

// Set with array methods:
const nums = new Set([1, 2, 3]);
nums.add(4);
console.log('nums:', [...nums]);

const wm = new WeakMap();
const obj = {
};
wm.set(obj, 'secret');
console.log('wm has obj:', wm.has(obj));

// Removing duplicate with set
const figs = [1, 2, 2, 3];
const unique = [...new Set(figs)];
console.log('unique:', unique);

// Set Operation(Union)
const a = new Set([1,2]);
const b = new Set([2, 3]);
const union = new Set([...a, ...b]);
const intersection = new Set([...a]. filter(x => b.has(x)));
const difference = new Set([...a].filter(x => !b.has(x)));
console.log('union:', [...union]);
console.log('difference:', [...difference]);
console.log('intersection:', [...intersection]);

const tech = new Set(['Js', 'Python']);
const design = new Set(['Python', 'UI'])
const Union = new Set([...tech, ...design]);
console.log('Union:', [...Union]);


