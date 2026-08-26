# superpowers_todo_tdd

完整體驗 Superpowers TDD流程的 Todo List專案。

---

## TDD Iron Law

```
NO PRODUCTION CODE WITHOUT A FAILING TEST FIRST
```

---

## TDD 流程記錄

### 概覽

每個函數都經過完整的 **Red-Green-Refactor** 循環：

| 函數 | RED | GREEN | REFACTOR | Tests |
|------|-----|-------|----------|-------|
| addTodo | ✅ | ✅ | ✅ | 2 |
| getTodos | ✅ | ✅ | ✅ | 2 |
| toggleTodo | ✅ | ✅ | ✅ | 2 |
| deleteTodo | ✅ | ✅ | ✅ | 2 |

**Total: 8 tests passed**

---

### Red-Green-Refactor 示例

#### addTodo 的 TDD流程

**1. RED - 寫失敗測試**

```javascript
test('addTodo creates todo with text', () => {
  const list = new TodoList();
  const todo = list.addTodo('買牛奶');
  expect(todo.text).toBe('買牛奶');
});
```

```bash
$ npm test
FAIL: TypeError: TodoList is not a constructor
```

**2. GREEN - 最小實作**

```javascript
class TodoList {
  addTodo(text) {
    return { text };
  }
}
```

```bash
$ npm test
PASS: 1 test passed
```

**3. REFACTOR - 完善實作**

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
```

```bash
$ npm test
PASS: 2 tests passed
```

---

### Git Commits 展示 TDD流程

```
245ded0 feat: toggleTodo & deleteTodo with TDD - RED/GREEN/REFACTOR
ce9a85d feat: getTodos with TDD - RED/GREEN/REFACTOR
ee2bdec feat: addTodo with TDD - RED/GREEN/REFACTOR
0602800 chore: 初始化專案 + Jest配置
```

每個 commit 都包含完整的 TDD步驟記錄。

---

## 關鍵體驗

### 1. RED 階段

- 測試先寫，程式碼不存在
- 看到測試失敗確認測試有效
- 錯誤訊息清晰："is not a function"

### 2. GREEN階段

- 寫**最小**程式碼讓測試通過
- 不急著完美，先讓測試綠燈
- 例如 getTodos 先返回 `[]` 而非 `this.todos`

### 3. REFACTOR 階段

- 測試已綠燈，安全重構
- 完善實作，補充邊界條件
- 重構後測試仍綠燈

---

## 對比：手動測試 vs TDD

| 方面 | 手動測試 | TDD |
|------|----------|-----|
| **信心** |「我測過了」 | 「測試證明它對」 |
| **可重現** | 無紀錄，改版需重測 | 自動化，每次 commit都驗 |
| **邊界案例** | 依記憶測試 | 測試先發現邊界 |
| **重構信心** |怕改壞不敢動 | 測試保護，隨時可 refactor |
| **失敗可見** |不知道測試是否有效 | RED 證明測試有效 |

---

## 執行測試

```bash
npm test
```

---

## 檔案結構

```
superpowers_todo_tdd/
├── package.json        # Jest配置
├── src/
│   └── todo.js         # TodoList class
├── tests/
│   └── todo.test.js    # Jest測試 (8 tests)
├── CHANGELOG.md        # 版本變更記錄
├── LICENSE             # MIT License
├── .editorconfig       # 編輯器統一設定
├── AI_GITHUB_PROJECT_GUIDE.md  # AI Agent SOP
└── docs/
    └── superpowers/
        ├── specs/
        │   └── 2026-03-30-todo-tdd-design.md
        └── plans/
            └── 2026-03-30-todo-tdd-plan.md
```

---

## Superpowers TDD 關鍵規範

### Iron Law

> "NO PRODUCTION CODE WITHOUT A FAILING TEST FIRST"

**如果沒看到測試失敗，不知道它測對了什麼。**

### Tests-After ≠ TDD

> "Tests-after answer 'What does this do?' Tests-first answer 'What should this do?'"

### Sunk Cost Fallacy

> "Deleting X hours of work is wasteful? No. Keeping unverified code is technical debt."

---

## 成功標準達成

- ✅ 8 tests passed
- ✅ 每個函數都經過完整的 TDD 循環
- ✅ 看過每個測試的 RED 狀態
- ✅ 寫過最小 GREEN 實作
- ✅ 執行過 REFACTOR 完善
- ✅ Git commit 記錄完整

---

## 相關連結

- [GitHub Project 看板](https://github.com/users/chiisen/projects/10)
- [CHANGELOG.md](./CHANGELOG.md)
- [AI Agent SOP](./AI_GITHUB_PROJECT_GUIDE.md)
- [LICENSE](./LICENSE)（MIT）

## 授權

本專案以 [MIT License](./LICENSE) 授權。