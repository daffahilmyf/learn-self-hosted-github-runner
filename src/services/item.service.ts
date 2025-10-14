interface Item {
  id: number;
  name: string;
}

let items: Item[] = [];
let nextId: number = 1;

export function getItems(): Item[] {
  return items;
}

export function getItemById(id: number): Item | undefined {
  return items.find(item => item.id === id);
}

export function createItem(name: string): Item {
  const newItem: Item = { id: nextId++, name };
  items.push(newItem);
  return newItem;
}

export function updateItem(id: number, name: string): Item | undefined {
  const itemIndex = items.findIndex(item => item.id === id);
  if (itemIndex === -1) {
    return undefined;
  }
  items[itemIndex].name = name;
  return items[itemIndex];
}

export function deleteItem(id: number): boolean {
  const initialLength = items.length;
  items = items.filter(item => item.id !== id);
  return items.length < initialLength;
}

// For testing purposes, to reset the state
export function resetItems() {
  items = [];
  nextId = 1;
}
