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
});