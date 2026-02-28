import {add as a} from './mathUtils.js' // this is a named export they have to be always written inside curly braces 
import foo from "./mathUtils.js"
import * as utils from './mathUtils.js'
// use it as utils.add(2,3)
console.log(add(4,5));
foo()
