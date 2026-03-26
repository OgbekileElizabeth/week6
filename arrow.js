// object return
const getUser = ( ) => ({name: 'jane', age: 30 });
console.log('user:', getUser());

// Arrow
const add = (a, b) => a + b;
console.log('add(1, 2):', add(1, 2));

//practice synax, No params
const salute = ( ) => 'Hello';
console.log('salute():', salute());

// One param
const double = x => x * 2;
console.log('double(25):', double(25));

// Arrow function as a call back
const obj = {
    name: 'Lizzybest',
    respond: ( ) => console.log('this.name:', this.name)
};
obj.respond( );

// Arrow function returning a function:
const greet = name => ( ) => `Hi, ${name}`;
console.log('greet:', greet('Ruth')());