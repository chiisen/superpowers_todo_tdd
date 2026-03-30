const TodoList = require('../src/todo');

describe('TodoList', () => {
  describe('addTodo', () => {
    test('addTodo creates todo with text', () => {
      const list = new TodoList();
      const todo = list.addTodo('買牛奶');
      expect(todo.text).toBe('買牛奶');
    });

    test('addTodo returns todo with unique id', () => {
      const list = new TodoList();
      const todo1 = list.addTodo('買牛奶');
      const todo2 = list.addTodo('寫程式');
      expect(todo1.id).toBe(1);
      expect(todo2.id).toBe(2);
    });
  });

  describe('getTodos', () => {
    test('getTodos returns empty array initially', () => {
      const list = new TodoList();
      expect(list.getTodos()).toEqual([]);
    });

    test('getTodos returns all added todos', () => {
      const list = new TodoList();
      list.addTodo('買牛奶');
      list.addTodo('寫程式');
      const todos = list.getTodos();
      expect(todos.length).toBe(2);
      expect(todos[0].text).toBe('買牛奶');
      expect(todos[1].text).toBe('寫程式');
    });
  });
});