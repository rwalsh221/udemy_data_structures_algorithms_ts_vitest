export class Node {
  value: number;
  next: Node | null;
  constructor(value: number) {
    this.value = value;
    this.next = null;
  }
}

export class LinkedList {
  head: Node | null;
  tail: Node | null;
  length: number;

  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  push(value: number) {
    const newNode = new Node(value);

    if (this.head === null || this.tail === null) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }
    this.length += 1;
    return true;
  }

  pop() {
    if (this.head === null || this.tail === null) {
      return undefined;
    }

    let temp = this.head;
    let pre = this.head;
    while (temp.next) {
      pre = temp;
      temp = temp.next;
    }
    this.tail = pre;
    this.tail.next = null;
    this.length -= 1;
    if (this.length === 0) {
      this.head = null;
      this.tail = null;
    }
    return temp;
  }

  shift() {
    if (this.head === null) {
      return undefined;
    }
    let temp;
    if (this.length === 1) {
      temp = this.head;
      this.head = null;
      this.tail = null;
    } else {
      temp = this.head;
      this.head = temp.next;
      temp.next = null;
    }
    this.length -= 1;
    return temp;
  }

  unShift(value: number) {
    const newNode = new Node(value);
    if (this.head === null || this.tail === null) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head = newNode;
    }
    this.length += 1;
    return true;
  }

  get(index: number) {
    if (index < 0 || index >= this.length) {
      return undefined;
    }
    if (index === 0) {
      return this.head as Node;
    }
    if (index === this.length - 1) {
      return this.tail as Node;
    }

    let temp = this.head as Node;
    for (let i = 0; i < index; i++) {
      temp = temp.next as Node;
    }
    return temp;
  }

  set(index: number, value: number) {
    const nodeAtIndex = this.get(index);

    if (nodeAtIndex) {
      nodeAtIndex.value = value;
      return true;
    }
    return false;
  }

  insert(index: number, value: number) {
    if (index < 0 || index > this.length) {
      return false;
    }
    if (index === 0) {
      return this.unShift(value);
    }
    if (index === this.length) {
      return this.push(value);
    }

    const newNode = new Node(value);
    const nodeAtIndex = this.get(index - 1) as Node;

    newNode.next = nodeAtIndex?.next;
    nodeAtIndex.next = newNode;

    this.length += 1;

    return true;
  }

  remove(index: number) {
    if (index < 0 || index > this.length - 1) {
      return false;
    }
    if (index === 0) {
      return this.shift();
    }
    if (index === this.length - 1) {
      return this.pop();
    }

    const pre = this.get(index - 1) as Node;
    const temp = pre.next as Node;

    pre.next = temp?.next as Node;
    temp.next = null;

    this.length -= 1;
    return temp;
  }

  reverse() {
    if (this.head === null || this.tail === null) {
      return false;
    }

    let temp = this.head;
    let pre = null;
    let next = temp;

    this.head = this.tail;
    this.tail = temp;

    for (let i = 0; i < this.length; i++) {
      next = temp.next;
      temp.next = pre;
      pre = temp;

      temp = next;
    }
  }
}
