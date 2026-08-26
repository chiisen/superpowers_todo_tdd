# Todo List TDD Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-step. Steps use checkbox (`- [ ]` → `- [x]`) syntax for tracking.

**Goal:** 建立 Todo List CRUD 模組，完整體驗 TDD Red-Green-Refactor 流程

**Architecture:** 純 Node.js 模組，記憶體存儲，Jest測試框架，每個函數都經完整TDD循環

**Tech Stack:** Node.js, Jest, JavaScript (ES6 Class)

---

## Iron Law

```
NO PRODUCTION CODE WITHOUT A FAILING TEST FIRST
```

每個 Task都必須經過：
- **RED**: 寫測試 → `npm test` 確認 FAIL
- **GREEN**: 最小實作 → `npm test` 確認 PASS
- **REFACTOR**: 完善 → `npm test` 確認仍 PASS
- **Commit**: Git 提交

---

## 檔案結構

```
superpowers_todo_tdd/
├── package.json        # Jest配置
├── src/
│   └── todo.js         # TodoList class
├── tests/
│   └── todo.test.js    # Jest測試
└── docs/
    └── superpowers/
        ├── specs/
        │   └── 2026-03-30-todo-tdd-design.md
        └── plans/
            └── 2026-03-30-todo-tdd-plan.md
```

---

### Task 1:專案初始化 + Jest 配置

**Files:**
- Create: `package.json`
- Create: `src/todo.js` (空檔案)
- Create: `tests/todo.test.js` (空檔案)

- [x] **Step 1: 建立 package.json**

```json
{
  "name": "superpowers_todo_tdd",
  "version": "1.0.0",
  "description": "Todo List with TDD",
  "main": "src/todo.js",
  "scripts": {
    "test": "jest"
  },
  "devDependencies": {
    "jest": "^29.7.0"
  }
}
```

- [x] **Step 2: 安裝 Jest**

Run: `npm install`
Expected: Jest 安裝完成

- [x] **Step 3: 建立 src/todo.js 空檔案**

```javascript
// TodoList class will be implemented here
```

- [x] **Step 4: 建立 tests/todo.test.js 空檔案**

```javascript
// Tests will be written here
```

- [x] **Step 5: 验譯 Jest 可運行**

Run: `npm test`
Expected: "No tests found" 或 Jest 正常運行

- [x] **Step 6: Commit**

```bash
git add package.json package-lock.json src/todo.js tests/todo.test.js
git commit -m "chore: 初始化專案 + Jest配置"
```

---

### Task 2: addTodo - 完整 TDD流程

**Files:**
- Modify: `tests/todo.test.js`
- Modify: `src/todo.js`

#### RED Phase

- [x] **Step 1: 寫第一個失敗測試**

```javascript
const TodoList = require('../src/todo');

describe('TodoList', () => {
  describe('addTodo', () => {
    test('addTodo creates todo with text', () => {
      const list = new TodoList();
      const todo = list.addTodo('買牛奶');
      expect(todo.text).toBe('買牛奶');
    });
  });
});
```

- [x] **Step 2: Run test to verify it fails**

Run: `npm test`
Expected: FAIL - "TodoList is not defined" 或 "addTodo is not a function"

#### GREEN Phase (最小實作)

- [x] **Step 3: 寫最小程式碼讓測試通過**

```javascript
class TodoList {
  addTodo(text) {
    return { text };
  }
}

module.exports = TodoList;
```

- [x] **Step 4: Run test to verify it passes**

Run: `npm test`
Expected: PASS - 1 test passed

#### REFACTOR Phase

- [x] **Step 5: 完善 addTodo實作**

```javascript
class TodoList {
  constructor() {
    this.todos = [];
    this.nextId = 1;
  }

  addTodo(text) {
    const todo = {
      id: this.nextId++,
      text,
      completed: false
    };
    this.todos.push(todo);
    return todo;
  }
}

module.exports = TodoList;
```

- [x] **Step 6: Run test to verify still passes**

Run: `npm test`
Expected: PASS - 1 test passed (refactor不應改變測試結果)

#### 第二個測試

- [x] **Step 7: 寫第二個失敗測試**

```javascript
test('addTodo returns todo with unique id', () => {
  const list = new TodoList();
  const todo1 = list.addTodo('買牛奶');
  const todo2 = list.addTodo('寫程式');
  expect(todo1.id).toBe(1);
  expect(todo2.id).toBe(2);
});
```

- [x] **Step 8: Run test to verify it passes**

Run: `npm test`
Expected: PASS - 2 tests passed (因為 REFACTOR 已實作 id)

- [x] **Step 9: Commit**

```bash
git add tests/todo.test.js src/todo.js
git commit -m "feat: addTodo with TDD - RED/GREEN/REFACTOR"
```

---

### Task 3: getTodos - 完整 TDD流程

**Files:**
- Modify: `tests/todo.test.js`
- Modify: `src/todo.js`

#### RED Phase

- [x] **Step 1: 寫失敗測試**

```javascript
describe('getTodos', () => {
  test('getTodos returns empty array initially', () => {
    const list = new TodoList();
    expect(list.getTodos()).toEqual([]);
  });
});
```

- [x] **Step 2: Run test to verify it fails**

Run: `npm test`
Expected: FAIL - "list.getTodos is not a function"

#### GREEN Phase (最小實作)

- [x] **Step 3:寫最小程式碼讓測試通過**

```javascript
class TodoList {
  constructor() {
    this.todos = [];
    this.nextId = 1;
  }

  addTodo(text) {
    const todo = {
      id: this.nextId++,
      text,
      completed: false
    };
    this.todos.push(todo);
    return todo;
  }

  getTodos() {
    return [];
  }
}

module.exports = TodoList;
```

- [x] **Step 4: Run test to verify it passes**

Run: `npm test`
Expected: PASS - 3 tests passed

#### REFACTOR Phase

- [x] **Step 5:完善 getTodos實作**

```javascript
getTodos() {
  return this.todos;
}
```

- [x] **Step 6: Run test to verify still passes**

Run: `npm test`
Expected: PASS - 3 tests passed

#### 第二個測試

- [x] **Step 7: 寫第二個失敗測試**

```javascript
test('getTodos returns all added todos', () => {
  const list = new TodoList();
  list.addTodo('買牛奶');
  list.addTodo('寫程式');
  const todos = list.getTodos();
  expect(todos.length).toBe(2);
  expect(todos[0].text).toBe('買牛奶');
  expect(todos[1].text).toBe('寫程式');
});
```

- [x] **Step 8: Run test to verify it passes**

Run: `npm test`
Expected: PASS - 4 tests passed

- [x] **Step 9: Commit**

```bash
git add tests/todo.test.js src/todo.js
git commit -m "feat: getTodos with TDD - RED/GREEN/REFACTOR"
```

---

### Task 4: toggleTodo - 完整 TDD流程

**Files:**
- Modify: `tests/todo.test.js`
- Modify: `src/todo.js`

#### RED Phase

- [x] **Step 1: 寫失敗測試**

```javascript
describe('toggleTodo', () => {
  test('toggleTodo changes completed status', () => {
    const list = new TodoList();
    const todo = list.addTodo('買牛奶');
    expect(todo.completed).toBe(false);
    list.toggleTodo(todo.id);
    const updatedTodo = list.getTodos().find(t => t.id === todo.id);
    expect(updatedTodo.completed).toBe(true);
  });
});
```

- [x] **Step 2: Run test to verify it fails**

Run: `npm test`
Expected: FAIL - "list.toggleTodo is not a function"

#### GREEN Phase (最小實作)

- [x] **Step 3: 寫最小程式碼讓測試通過**

```javascript
toggleTodo(id) {
  const todo = this.todos.find(t => t.id === id);
  if (todo) {
    todo.completed = true;
  }
}
```

- [x] **Step 4: Run test to verify it passes**

Run: `npm test`
Expected: PASS - 5 tests passed

#### REFACTOR Phase

- [x] **Step 5: 完善 toggleTodo (支援切換回 false)**

```javascript
toggleTodo(id) {
  const todo = this.todos.find(t => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
  }
  return todo;
}
```

- [x] **Step 6: Run test to verify still passes**

Run: `npm test`
Expected: PASS - 5 tests passed

#### 第二個測試

- [x] **Step 7: 寫第二個失敗測試**

```javascript
test('toggleTodo returns updated todo', () => {
  const list = new TodoList();
  const todo = list.addTodo('買牛奶');
  const updated = list.toggleTodo(todo.id);
  expect(updated.id).toBe(todo.id);
  expect(updated.completed).toBe(true);
});
```

- [x] **Step 8: Run test to verify it passes**

Run: `npm test`
Expected: PASS - 6 tests passed (REFACTOR 已返回 todo)

- [x] **Step 9: Commit**

```bash
git add tests/todo.test.js src/todo.js
git commit -m "feat: toggleTodo with TDD - RED/GREEN/REFACTOR"
```

---

### Task 5: deleteTodo - 完整 TDD流程

**Files:**
- Modify: `tests/todo.test.js`
- Modify: `src/todo.js`

#### RED Phase

- [x] **Step 1:寫失敗測試**

```javascript
describe('deleteTodo', () => {
  test('deleteTodo removes todo', () => {
    const list = new TodoList();
    list.addTodo('買牛奶');
    list.addTodo('寫程式');
    list.deleteTodo(1);
    const todos = list.getTodos();
    expect(todos.length).toBe(1);
    expect(todos[0].text).toBe('寫程式');
  });
});
```

- [x] **Step 2: Run test to verify it fails**

Run: `npm test`
Expected: FAIL - "list.deleteTodo is not a function"

#### GREEN Phase (最小實作)

- [x] **Step 3:寫最小程式碼讓測試通過**

```javascript
deleteTodo(id) {
  const index = this.todos.findIndex(t => t.id === id);
  if (index !== -1) {
    this.todos.splice(index, 1);
  }
}
```

- [x] **Step 4: Run test to verify it passes**

Run: `npm test`
Expected: PASS - 7 tests passed

#### REFACTOR Phase

- [x] **Step 5: 完善 deleteTodo (返回 boolean)**

```javascript
deleteTodo(id) {
  const index = this.todos.findIndex(t => t.id === id);
  if (index === -1) {
    return false;
  }
  this.todos.splice(index, 1);
  return true;
}
```

- [x] **Step 6: Run test to verify still passes**

Run: `npm test`
Expected: PASS - 7 tests passed

#### 第二個測試

- [x] **Step 7: 寫第二個失敗測試**

```javascript
test('deleteTodo on non-existent id returns false', () => {
  const list = new TodoList();
  list.addTodo('買牛奶');
  const result = list.deleteTodo(999);
  expect(result).toBe(false);
  expect(list.getTodos().length).toBe(1);
});
```

- [x] **Step 8: Run test to verify it passes**

Run: `npm test`
Expected: PASS - 8 tests passed

- [x] **Step 9: Commit**

```bash
git add tests/todo.test.js src/todo.js
git commit -m "feat: deleteTodo with TDD - RED/GREEN/REFACTOR"
```

---

### Task 6: 最終驗收

**Files:**
- None

- [x] **Step 1: Run all tests**

Run: `npm test`
Expected: 8 tests passed, all green

- [x] **Step 2: 验譯 TDD流程記錄**

檢查每個函數的 Git commit 是否包含：
- RED: 測試先寫
- GREEN: 最小實作
- REFACTOR: 完善

- [x] **Step 3: 更新 README記錄 TDD流程**

記錄每個 Task 的 Red-Green-Refactor 步骤。

---

## 成功標準

- ✅ 8 tests passed
- ✅ 每個函數都經過完整的 TDD 循環
- ✅ 看過每個測試的 RED狀態
- ✅寫過最小 GREEN實作
- ✅ 執行過 REFACTOR完善
- ✅ Git commit記錄完整