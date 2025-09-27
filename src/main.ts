import TestClass from "./testClass";
import { Node, LinkedList } from "./dataStructures/linkedList/linkedList";

const testClass = new TestClass();

testClass.add();

console.log("hello");

const newNode = new Node(10);
console.log(newNode);
console.log(newNode.value);

const newLinkedList = new LinkedList();

newLinkedList.push(1);
newLinkedList.push(2);

const test = newLinkedList.pop();
const test2 = newLinkedList.pop();
console.log(test);
console.log(test2);
console.log(newLinkedList);
