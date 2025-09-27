import { describe, test, expect } from "vitest";
import { Node, LinkedList } from "../../dataStructures/linkedList/linkedList";

describe("LinkedList Tests", () => {
  test("node class has value", () => {
    const newNode = new Node(10);
    expect(newNode.value).toEqual(10);
  });

  test("linkedList push method", () => {
    const newLinkedList = new LinkedList();

    // EMPTY LINKEDLIST
    expect(newLinkedList.head).toEqual(null);
    expect(newLinkedList.tail).toEqual(null);
    expect(newLinkedList.length).toEqual(0);

    // LINKEDLIST LENGTH 1
    newLinkedList.push(1);

    expect(newLinkedList.head?.value).toEqual(1);
    expect(newLinkedList.tail?.value).toEqual(1);
    expect(newLinkedList.length).toEqual(1);

    // LINKEDLIST LENGTH 2
    newLinkedList.push(2);

    expect(newLinkedList.head?.value).toEqual(1);
    expect(newLinkedList.tail?.value).toEqual(2);
    expect(newLinkedList.length).toEqual(2);

    // LINKEDLIST LENGTH 3
    newLinkedList.push(3);

    expect(newLinkedList.head?.value).toEqual(1);
    expect(newLinkedList.tail?.value).toEqual(3);
    expect(newLinkedList.length).toEqual(3);

    // LINKEDLIST LENGTH 10
    newLinkedList.push(4);
    newLinkedList.push(5);
    newLinkedList.push(6);
    newLinkedList.push(7);
    newLinkedList.push(8);
    newLinkedList.push(9);
    newLinkedList.push(10);

    expect(newLinkedList.head?.value).toEqual(1);
    expect(newLinkedList.tail?.value).toEqual(10);
    expect(newLinkedList.length).toEqual(10);
  });

  test("linkedList pop method", () => {
    const newLinkedList = new LinkedList();

    // EMPTY LINKEDLIST
    expect(newLinkedList.head).toEqual(null);
    expect(newLinkedList.tail).toEqual(null);
    expect(newLinkedList.length).toEqual(0);

    // POP EMPTY LINKEDLIST
    let poppedNode = newLinkedList.pop();
    expect(poppedNode).toEqual(undefined);
    expect(newLinkedList.length).toEqual(0);

    // POP LINKEDLIST LENGTH 1
    newLinkedList.push(1);
    poppedNode = newLinkedList.pop();
    console.log(poppedNode);
    expect(poppedNode?.value).toEqual(1);
    expect(poppedNode?.next).toEqual(null);
    expect(newLinkedList.length).toEqual(0);
    expect(newLinkedList.tail).not.toEqual(poppedNode);

    // POP LINKEDLIST LENGTH 2
    newLinkedList.push(1);
    newLinkedList.push(2);

    poppedNode = newLinkedList.pop();
    expect(poppedNode?.value).toEqual(2);
    expect(poppedNode?.next).toEqual(null);
    expect(newLinkedList.length).toEqual(1);
    expect(newLinkedList.tail).not.toEqual(poppedNode);

    // POP LINKEDLIST LENGTH 1
    newLinkedList.push(2);
    newLinkedList.push(3);

    poppedNode = newLinkedList.pop();
    expect(poppedNode?.value).toEqual(3);
    expect(poppedNode?.next).toEqual(null);
    expect(newLinkedList.length).toEqual(2);
    expect(newLinkedList.tail).not.toEqual(poppedNode);

    // POP LINKEDLIST LENGTH 1
    newLinkedList.push(3);
    newLinkedList.push(4);
    newLinkedList.push(5);
    newLinkedList.push(6);
    newLinkedList.push(7);
    newLinkedList.push(8);
    newLinkedList.push(9);
    newLinkedList.push(10);

    poppedNode = newLinkedList.pop();
    expect(poppedNode?.value).toEqual(10);
    expect(poppedNode?.next).toEqual(null);
    expect(newLinkedList.length).toEqual(9);
    expect(newLinkedList.tail).not.toEqual(poppedNode);
  });

  test("linkedList shift method", () => {
    const newLinkedList = new LinkedList();

    // EMPTY LINKEDLIST
    expect(newLinkedList.head).toEqual(null);
    expect(newLinkedList.tail).toEqual(null);
    expect(newLinkedList.length).toEqual(0);

    // SHIFT EMPTY LINKEDLIST
    let shiftNode = newLinkedList.shift();
    expect(shiftNode).toEqual(undefined);
    expect(newLinkedList.length).toEqual(0);

    // SHIFT LINKEDLIST LENGTH 1
    newLinkedList.push(1);
    shiftNode = newLinkedList.shift();
    console.log(shiftNode);
    expect(shiftNode?.value).toEqual(1);
    expect(shiftNode?.next).toEqual(null);
    expect(newLinkedList.length).toEqual(0);
    expect(newLinkedList.head).not.toEqual(shiftNode);

    // SHIFT LINKEDLIST LENGTH 2
    newLinkedList.push(2);
    newLinkedList.push(3);

    shiftNode = newLinkedList.shift();
    expect(shiftNode?.value).toEqual(2);
    expect(shiftNode?.next).toEqual(null);
    expect(newLinkedList.length).toEqual(1);
    expect(newLinkedList.head).not.toEqual(shiftNode);

    // SHIFT LINKEDLIST LENGTH 3
    newLinkedList.push(3);
    newLinkedList.push(4);
    newLinkedList.push(5);

    shiftNode = newLinkedList.shift();
    expect(shiftNode?.value).toEqual(3);
    expect(shiftNode?.next).toEqual(null);
    expect(newLinkedList.length).toEqual(3);
    expect(newLinkedList.head).not.toEqual(shiftNode);

    // SHIFT LINKEDLIST LENGTH 10

    newLinkedList.push(4);
    newLinkedList.push(5);
    newLinkedList.push(6);
    newLinkedList.push(7);
    newLinkedList.push(8);
    newLinkedList.push(9);
    newLinkedList.push(10);
    newLinkedList.push(11);

    shiftNode = newLinkedList.shift();
    expect(shiftNode?.value).toEqual(3);
    expect(shiftNode?.next).toEqual(null);
    expect(newLinkedList.length).toEqual(10);
    expect(newLinkedList.head).not.toEqual(shiftNode);
  });

  test("linkedList unShift method", () => {
    const newLinkedList = new LinkedList();

    // UNSHIFT EMPTY LINKEDLIST
    let shiftNode = newLinkedList.shift();
    expect(shiftNode).toEqual(undefined);
    expect(newLinkedList.length).toEqual(0);

    // UNSHIFT LINKEDLIST LENGTH 1
    newLinkedList.unShift(1);

    expect(newLinkedList.head?.value).toEqual(1);
    expect(newLinkedList.length).toEqual(1);
    expect(newLinkedList.head).toEqual(newLinkedList.tail);

    // UNSHIFT LINKEDLIST LENGTH 2
    newLinkedList.unShift(2);

    expect(newLinkedList.head?.value).toEqual(2);
    expect(newLinkedList.length).toEqual(2);
    expect(newLinkedList.head).not.toEqual(newLinkedList.tail);

    // UNSHIFT LINKEDLIST LENGTH 3
    newLinkedList.unShift(3);

    expect(newLinkedList.head?.value).toEqual(3);
    expect(newLinkedList.length).toEqual(3);
    expect(newLinkedList.head).not.toEqual(newLinkedList.tail);

    // UNSHIFT LINKEDLIST LENGTH 10
    newLinkedList.unShift(4);
    newLinkedList.unShift(5);
    newLinkedList.unShift(6);
    newLinkedList.unShift(7);
    newLinkedList.unShift(8);
    newLinkedList.unShift(9);
    newLinkedList.unShift(10);

    expect(newLinkedList.head?.value).toEqual(10);
    expect(newLinkedList.length).toEqual(10);
    expect(newLinkedList.head).not.toEqual(newLinkedList.tail);
  });

  test("linkedList get method", () => {
    const newLinkedList = new LinkedList();

    // GET EMPTY LINKEDLIST
    expect(newLinkedList.get(0)).toEqual(undefined);
    expect(newLinkedList.get(4)).toEqual(undefined);

    // GET LINKED LISTLENGTH 1
    newLinkedList.push(1);

    expect(newLinkedList.get(0)?.value).toEqual(1);
    expect(newLinkedList.get(2)?.value).toEqual(undefined);

    // GET LINKEDLIST LENGTH 2
    newLinkedList.push(2);

    expect(newLinkedList.get(0)?.value).toEqual(1);
    expect(newLinkedList.get(1)?.value).toEqual(2);
    expect(newLinkedList.get(2)?.value).toEqual(undefined);

    // GET LINKEDLIST LENGTH 3
    newLinkedList.push(3);

    console.log(newLinkedList.get(1));

    expect(newLinkedList.get(0)?.value).toEqual(1);
    expect(newLinkedList.get(1)?.value).toEqual(2);
    expect(newLinkedList.get(2)?.value).toEqual(3);

    // GET LINKEDLIST LENGTH 10
    newLinkedList.push(4);
    newLinkedList.push(5);
    newLinkedList.push(6);
    newLinkedList.push(7);
    newLinkedList.push(8);
    newLinkedList.push(9);
    newLinkedList.push(10);

    console.log(newLinkedList.get(1));

    expect(newLinkedList.get(0)?.value).toEqual(1);
    expect(newLinkedList.get(1)?.value).toEqual(2);
    expect(newLinkedList.get(2)?.value).toEqual(3);
    expect(newLinkedList.get(4)?.value).toEqual(5);
    expect(newLinkedList.get(9)?.value).toEqual(10);
    expect(newLinkedList.get(10)?.value).toEqual(undefined);
  });
});
