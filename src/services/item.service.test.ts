import { getItems, getItemById, createItem, updateItem, deleteItem, resetItems } from './item.service';

describe('Item Service', () => {
  beforeEach(() => {
    resetItems(); // Reset state before each test
  });

  it('should return an empty array initially', () => {
    expect(getItems()).toEqual([]);
  });

  it('should create a new item', () => {
    const newItem = createItem('Test Item');
    expect(newItem).toEqual({ id: 1, name: 'Test Item' });
    expect(getItems()).toEqual([{ id: 1, name: 'Test Item' }]);
  });

  it('should get an item by ID', () => {
    createItem('Item One');
    const item = createItem('Item Two');
    expect(getItemById(item.id)).toEqual({ id: 2, name: 'Item Two' });
  });

  it('should return undefined if item not found by ID', () => {
    expect(getItemById(999)).toBeUndefined();
  });

  it('should update an existing item', () => {
    const item = createItem('Old Name');
    const updatedItem = updateItem(item.id, 'New Name');
    expect(updatedItem).toEqual({ id: 1, name: 'New Name' });
    expect(getItems()).toEqual([{ id: 1, name: 'New Name' }]);
  });

  it('should return undefined if trying to update a non-existent item', () => {
    const updatedItem = updateItem(999, 'Non Existent');
    expect(updatedItem).toBeUndefined();
  });

  it('should delete an item', () => {
    const item = createItem('Item to Delete');
    const deleted = deleteItem(item.id);
    expect(deleted).toBe(true);
    expect(getItems()).toEqual([]);
  });

  it('should return false if trying to delete a non-existent item', () => {
    const deleted = deleteItem(999);
    expect(deleted).toBe(false);
    expect(getItems()).toEqual([]);
  });
});
