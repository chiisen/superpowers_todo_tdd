# Todo List TDD設計規格

**目的**: 完整體驗 Superpowers TDD流程

## 1.架構

```
superpowers_todo_tdd/
├── package.json        # Jest配置
├── src/
│   └── todo.js         # Todo CRUD函數
├── tests/
│   └── todo.test.js    # Jest測試
└── docs/
    └── superpowers/
        └── specs/
            └── 2026-03-30-todo-tdd-design.md
```

純 Node.js模組，無前端，用 Jest測試純函數邏輯。

## 2. 組件

### TodoList Class

```javascript
class TodoList {
  constructor()     // 初始化空陣列 + nextId計數器
  addTodo(text)     // 新增，返回todo物件
  getTodos()        // 取得所有 todos
  toggleTodo(id)    // 切換完成狀態
  deleteTodo(id)    // 刪除
}
```

### 測試檔案

```javascript
describe('TodoList', () => {
  test('addTodo creates todo with text')
  test('addTodo returns todo with id')
  test('getTodos returns empty array initially')
  test('getTodos returns all added todos')
  test('toggleTodo changes completed status')
  test('toggleTodo returns updated todo')
  test('deleteTodo removes todo')
  test('deleteTodo on non-existent id returns false')
})
```

## 3.資料流

```
用戶呼叫 addTodo(text)
        ↓
    new Todo {id: nextId++, text, completed: false}
        ↓
    this.todos.push(todo)
        ↓
    返回 todo物件
```

### 資料結構

```javascript
todos = [
  { id: 1, text: "買牛奶", completed: false }
]
```

`id` 用簡單計數器 (this.nextId++)，無需 timestamp。

## 4. TDD流程 (核心)

### Iron Law

```
NO PRODUCTION CODE WITHOUT A FAILING TEST FIRST
```

### Red-Green-Refactor循環

每個函數必須經過：

**RED**: 寫失敗測試 → `npm test` 確認 FAIL
**GREEN**: 寫最小程式碼 → `npm test` 確認 PASS
**REFACTOR**: 完善實作 → `npm test` 確認仍 PASS

### 示例：addTodo 的 TDD流程

#### RED

```javascript
test('addTodo creates todo with text', () => {
  const list = new TodoList();
  const todo = list.addTodo('買牛奶');
  expect(todo.text).toBe('買牛奶');
});
```

```bash
$ npm test
FAIL: TodoList is not defined
```

#### GREEN (最小)

```javascript
class TodoList {
  addTodo(text) {
    return { text };
  }
}
```

```bash
$ npm test
PASS
```

#### REFACTOR

```javascript
class TodoList {
  constructor() {
    this.todos = [];
    this.nextId = 1;
  }
  
  addTodo(text) {
    const todo = { id: this.nextId++, text, completed: false };
    this.todos.push(todo);
    return todo;
  }
}
```

```bash
$ npm test
PASS
```

## 5. 成功標準

### TDD驗收檢查表

| 檢查項 | 說明 |
|--------|------|
| ✅ 每個函數有測試 | addTodo, getTodos, toggleTodo, deleteTodo |
| ✅ 看過每個測試失敗 | RED階段執行 `npm test` 確認 FAIL |
| ✅ 測試失敗原因正確 | 「函數不存在」或「返回undefined」，不是 typo |
| ✅ 寫最小程式碼通過 | GREEN階段只寫剛好足夠的程式碼 |
| ✅ 所有測試通過 | 最後 `npm test` 全PASS |
| ✅ REFACTOR至少一次 | 每個函數至少 refactor一次 |

## 技術栈

- **Node.js**:純 JS模組
- **Jest**: 測試框架
- **記憶體存儲**: JavaScript陣列，無外部依賴