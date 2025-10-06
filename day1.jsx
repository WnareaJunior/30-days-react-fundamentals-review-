
let a = 4; // regular var 
const b = 4; //cant change

function add(a, b) {return a + b} //explicit type not needed?

const multiply = (a,b) => a*b;
//arrow function for simple stuff
// const add = (a,b) => a + b
//standard might be horizontal not just like entering

if (true) { return 0;} else { return 1;}
//how does array behaviour differ from C#
//map push etc..
if(true) return 0; else return 1;

//horizontal if else? or enter key

//creating object

const person = {name: "wasa",age: 3};//can it only be const or can it be let as well
const {name, age} = person;//what does this mean are we just declaring the person object



const myName = "Wilson";
<p> Hello, {myName}</p>

//okay just using consts or lets to plug into html stuff

function Greeting({ myName }) {
    return <p>Hello {myName}</p>
}

//why would we use functions to return html text are these just reusable components

const [count, setCount] = useState(0);
<button onClick={() => setCount(count + 1)}>Add</button>

// this is a long way of declaring variable whos state is being watched
// so button can have an onclick, () => means like defining a role 
// setCount is just by default taking the param and setting the count equal to it?
//