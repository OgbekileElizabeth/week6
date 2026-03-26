// Optional chaining with nested objects:
const user = {
     address: { street: '123 Main' } 
};
    const street = user?.address?.street;
    console.log('street:', street);

// Optional chaining with functions
const User = { 
    getName: () => "Josh"
};
    const name = User?.getName?.();
    console.log('name:', name);

// Optional Chaining
const useR = {
    address: {city: 'Lagos'} 
};
    const city = useR?.address?.city;
    console.log('city:', city);



// Nullish coalescing with falsy value
    const count = 0 ?? 10;
    console.log('count:', count);

// Nullish coalesing
const desc = null ?? 'Guest';
console.log('desc:', desc);

// Nullish coaleing with function call
const getCount = () => null;
const Count = getCount() ?? 0;
console.log('count:', count);



// Combining optional chaining and nullish coalescing
const product = {
    details: { price: null } 
};
const price = product?.details?.price ?? 'N/A';
console.log('price:', price);

const userstate = {};
const state = user?. location?. state ?? 'unknown';
console.log('state:', state);
