/* 21CSC201J DSA Interactive Visual Lab — Engines, Simulators & Visual Sheets */

(function (globalScope) {
  'use strict';

  /* =========================================================================
   * 1. SHARED UTILITIES
   * ========================================================================= */

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function cloneVal(v) {
    return JSON.parse(JSON.stringify(v));
  }

  function typesetMath(el) {
    if (typeof window !== 'undefined' && window.MathJax && typeof window.MathJax.typesetPromise === 'function') {
      window.MathJax.typesetPromise(el ? [el] : undefined).catch(function () {});
    }
  }

  /* =========================================================================
   * 2. SIMULATOR 1 ENGINE: INFIX -> POSTFIX & POSTFIX EVALUATION
   * ========================================================================= */

  var INFIX_PRESETS = [
    {
      id: 'jun2025',
      label: 'Jun 2025: (A+B)*(C+D)',
      mode: 'infix2postfix',
      expr: '(A+B)*(C+D)',
      note: 'Jun 2025 Q10: Convert (A+B)*(C+D) to postfix -> AB+CD+*'
    },
    {
      id: 'nov2025',
      label: 'Nov 2025: A+B*C-(D*E)+F',
      mode: 'infix2postfix',
      expr: 'A+B*C-(D*E)+F',
      note: 'Nov 2025 Q23b: Precedence (* before +,-) and left-to-right associativity -> ABC*+DE*-F+'
    },
    {
      id: 'jul2025_18',
      label: 'Jul 2025 18JA3: (A+B/C*(D+E)-F)',
      mode: 'infix2postfix',
      expr: '(A+B/C*(D+E)-F)',
      note: 'Jul 2025 (18JA3) Q23a: / and * have equal precedence, left-to-right -> ABC/DE+*+F-'
    },
    {
      id: 'dec2023',
      label: 'Dec 2023: A+(B*C-(D/E^F)*G)*H',
      mode: 'infix2postfix',
      expr: 'A+(B*C-(D/E^F)*G)*H',
      note: 'Dec 2023 Q23: ^ has highest precedence (right-associative) -> ABC*DEF^/G*-H*+'
    },
    {
      id: 'nov2024',
      label: 'Nov 2024 Eval: 10+((7-5)+10)/2',
      mode: 'eval',
      infix: '10+((7-5)+10)/2',
      expr: '10 7 5 - 10 + 2 / +',
      note: 'Nov 2024 Q23a: Postfix is 10 7 5 - 10 + 2 / +, which evaluates to 16.'
    },
    {
      id: 'jul2025_26',
      label: 'Jul 2025 26JA3 Eval: 12+3*14-(5*16)+7',
      mode: 'eval',
      infix: '12+3*14-(5*16)+7',
      expr: '12 3 14 * + 5 16 * - 7 +',
      note: 'Jul 2025 (26JA3) / May 2024 Q23a: Postfix 12 3 14 * + 5 16 * - 7 + evaluates to -19.'
    },
    {
      id: 'jul2023',
      label: 'Jul 2023 Eval: 5 5 + 60 6 / * 10 -',
      mode: 'eval',
      expr: '5 5 + 60 6 / * 10 -',
      note: 'Jul 2023 Q10: Evaluates (5+5) * (60/6) - 10 = 10 * 10 - 10 = 90.'
    }
  ];

  function opPrecedence(op) {
    if (op === '^') return 3;
    if (op === '*' || op === '/' || op === '%') return 2;
    if (op === '+' || op === '-') return 1;
    return 0;
  }

  function isOperator(tok) {
    return tok === '+' || tok === '-' || tok === '*' || tok === '/' || tok === '%' || tok === '^';
  }

  function tokenizeInfix(raw) {
    var tokens = [];
    var s = String(raw || '').trim();
    var i = 0;
    while (i < s.length) {
      var ch = s[i];
      if (/\s/.test(ch)) {
        i++;
        continue;
      }
      // Unary minus detection
      if (ch === '-' && (tokens.length === 0 || tokens[tokens.length - 1] === '(' || isOperator(tokens[tokens.length - 1]))) {
        var j = i + 1;
        while (j < s.length && /\s/.test(s[j])) j++;
        if (j < s.length && /[0-9]/.test(s[j])) {
          var numStr = '-';
          while (j < s.length && /[0-9.]/.test(s[j])) {
            numStr += s[j];
            j++;
          }
          tokens.push(numStr);
          i = j;
          continue;
        }
      }
      if (/[0-9]/.test(ch)) {
        var n = '';
        while (i < s.length && /[0-9.]/.test(s[i])) {
          n += s[i];
          i++;
        }
        tokens.push(n);
        continue;
      }
      if (/[A-Za-z_]/.test(ch)) {
        var id = '';
        while (i < s.length && /[A-Za-z0-9_]/.test(s[i])) {
          id += s[i];
          i++;
        }
        tokens.push(id);
        continue;
      }
      if (ch === '(' || ch === ')' || isOperator(ch)) {
        tokens.push(ch);
        i++;
        continue;
      }
      return { ok: false, error: 'Unsupported character "' + ch + '" in infix expression.' };
    }
    return { ok: true, tokens: tokens };
  }

  function tokenizePostfix(raw) {
    var s = String(raw || '').trim();
    if (!s) return { ok: false, error: 'Please enter a postfix expression.' };
    var tokens = [];
    if (/\s/.test(s)) {
      var parts = s.split(/\s+/);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        if (!p) continue;
        // Split trailing/embedded operators if user wrote e.g. 10+
        if (/^-?\d+(?:\.\d+)?$/.test(p) || /^[A-Za-z_][A-Za-z0-9_]*$/.test(p) || isOperator(p)) {
          tokens.push(p);
        } else {
          var sub = p.match(/-?\d+(?:\.\d+)?|[A-Za-z]|[+\-*/%^]/g);
          if (!sub || sub.join('') !== p) {
            return { ok: false, error: 'Invalid postfix token "' + p + '".' };
          }
          for (var k = 0; k < sub.length; k++) tokens.push(sub[k]);
        }
      }
    } else {
      // Compact string without spaces: treat digits individually (e.g. 823^/23*+51*-)
      for (var c = 0; c < s.length; c++) {
        var ch = s[c];
        if (/[0-9A-Za-z]/.test(ch) || isOperator(ch)) {
          tokens.push(ch);
        } else {
          return { ok: false, error: 'Unsupported character "' + ch + '" in compact postfix.' };
        }
      }
    }
    return { ok: true, tokens: tokens };
  }

  function runInfixToPostfix(rawExpr) {
    var tokRes = tokenizeInfix(rawExpr);
    if (!tokRes.ok) return tokRes;
    var tokens = tokRes.tokens;
    if (tokens.length === 0) return { ok: false, error: 'Expression is empty.' };

    var stack = [];
    var output = [];
    var steps = [{
      stepNum: 0,
      tokenIdx: -1,
      symbol: 'INIT',
      action: 'Initialize empty operator stack and empty postfix output.',
      stack: [],
      output: [],
      opDetail: ''
    }];

    for (var i = 0; i < tokens.length; i++) {
      var tok = tokens[i];
      if (tok === '(') {
        stack.push(tok);
        steps.push({
          stepNum: steps.length,
          tokenIdx: i,
          symbol: tok,
          action: 'Push "(" onto operator stack.',
          stack: stack.slice(),
          output: output.slice(),
          opDetail: 'PUSH ('
        });
      } else if (tok === ')') {
        var popped = [];
        while (stack.length > 0 && stack[stack.length - 1] !== '(') {
          var op = stack.pop();
          output.push(op);
          popped.push(op);
        }
        if (stack.length === 0) {
          return { ok: false, error: 'Unmatched closing parenthesis ")" at token #' + (i + 1) + '.' };
        }
        stack.pop(); // discard '('
        steps.push({
          stepNum: steps.length,
          tokenIdx: i,
          symbol: tok,
          action: popped.length
            ? 'Pop [' + popped.join(', ') + '] to output until "(" is popped and discarded.'
            : 'Pop matching "(" and discard.',
          stack: stack.slice(),
          output: output.slice(),
          opDetail: 'MATCH )'
        });
      } else if (isOperator(tok)) {
        var poppedOps = [];
        var pCur = opPrecedence(tok);
        while (stack.length > 0 && stack[stack.length - 1] !== '(') {
          var top = stack[stack.length - 1];
          var pTop = opPrecedence(top);
          var shouldPop = tok === '^' ? pTop > pCur : pTop >= pCur;
          if (!shouldPop) break;
          stack.pop();
          output.push(top);
          poppedOps.push(top);
        }
        stack.push(tok);
        steps.push({
          stepNum: steps.length,
          tokenIdx: i,
          symbol: tok,
          action: poppedOps.length
            ? 'Pop higher/equal precedence [' + poppedOps.join(', ') + '] to output, then push "' + tok + '".'
            : 'Push operator "' + tok + '" (precedence ' + pCur + ') onto stack.',
          stack: stack.slice(),
          output: output.slice(),
          opDetail: 'OP ' + tok
        });
      } else {
        output.push(tok);
        steps.push({
          stepNum: steps.length,
          tokenIdx: i,
          symbol: tok,
          action: 'Operand "' + tok + '" -> append directly to output.',
          stack: stack.slice(),
          output: output.slice(),
          opDetail: 'OUT ' + tok
        });
      }
    }

    var rem = [];
    while (stack.length > 0) {
      var topOp = stack.pop();
      if (topOp === '(') {
        return { ok: false, error: 'Unclosed opening parenthesis "(" in expression.' };
      }
      output.push(topOp);
      rem.push(topOp);
    }
    if (rem.length > 0) {
      steps.push({
        stepNum: steps.length,
        tokenIdx: tokens.length,
        symbol: 'END',
        action: 'End of scan -> pop remaining operators [' + rem.join(', ') + '] to output.',
        stack: [],
        output: output.slice(),
        opDetail: 'FLUSH STACK'
      });
    } else {
      steps.push({
        stepNum: steps.length,
        tokenIdx: tokens.length,
        symbol: 'END',
        action: 'End of scan -> stack is empty. Final postfix expression ready.',
        stack: [],
        output: output.slice(),
        opDetail: 'DONE'
      });
    }

    var allSingleChars = output.every(function (t) { return t.length === 1; });
    return {
      ok: true,
      mode: 'infix2postfix',
      tokens: tokens,
      steps: steps,
      postfixTokens: output.slice(),
      postfixCompact: allSingleChars ? output.join('') : output.join(' '),
      postfixSpaced: output.join(' ')
    };
  }

  function applyArithmeticOp(a, b, op) {
    if (op === '+') return a + b;
    if (op === '-') return a - b;
    if (op === '*') return a * b;
    if (op === '/') return b === 0 ? NaN : a / b;
    if (op === '%') return b === 0 ? NaN : a % b;
    if (op === '^') return Math.pow(a, b);
    return NaN;
  }

  function fmtNum(v) {
    if (!Number.isFinite(v)) return 'NaN';
    return Number.isInteger(v) ? String(v) : String(Math.round(v * 10000) / 10000);
  }

  function runPostfixEval(rawExpr) {
    var tokRes = tokenizePostfix(rawExpr);
    if (!tokRes.ok) return tokRes;
    var tokens = tokRes.tokens;
    var stack = [];
    var steps = [{
      stepNum: 0,
      tokenIdx: -1,
      symbol: 'INIT',
      action: 'Initialize empty operand stack.',
      stack: [],
      output: [],
      opDetail: ''
    }];

    for (var i = 0; i < tokens.length; i++) {
      var tok = tokens[i];
      if (isOperator(tok)) {
        if (stack.length < 2) {
          return { ok: false, error: 'Stack underflow on operator "' + tok + '" at token #' + (i + 1) + '. Did you enter an infix expression? Use "Convert Infix & Eval".' };
        }
        var op2 = stack.pop();
        var op1 = stack.pop();
        var res = applyArithmeticOp(op1, op2, tok);
        if (!Number.isFinite(res)) {
          return { ok: false, error: 'Arithmetic error (e.g. division by zero) on ' + op1 + ' ' + tok + ' ' + op2 + '.' };
        }
        stack.push(res);
        var calcText = fmtNum(op1) + ' ' + tok + ' ' + fmtNum(op2) + ' = ' + fmtNum(res);
        steps.push({
          stepNum: steps.length,
          tokenIdx: i,
          symbol: tok,
          action: 'Pop op2=' + fmtNum(op2) + ', op1=' + fmtNum(op1) + ' -> compute ' + calcText + ' -> push ' + fmtNum(res) + '.',
          stack: stack.map(fmtNum),
          output: [calcText],
          opDetail: calcText
        });
      } else {
        var num = Number(tok);
        if (!Number.isFinite(num)) {
          return { ok: false, error: 'Cannot numerically evaluate symbolic operand "' + tok + '". Switch to "Infix -> Postfix" mode or enter numbers.' };
        }
        stack.push(num);
        steps.push({
          stepNum: steps.length,
          tokenIdx: i,
          symbol: tok,
          action: 'Operand ' + fmtNum(num) + ' -> push onto operand stack.',
          stack: stack.map(fmtNum),
          output: ['Stack Top = ' + fmtNum(num)],
          opDetail: 'PUSH ' + fmtNum(num)
        });
      }
    }

    if (stack.length !== 1) {
      return { ok: false, error: 'Evaluation finished with ' + stack.length + ' items on stack (expected 1). Check expression spacing or operators.' };
    }

    var finalVal = stack[0];
    steps.push({
      stepNum: steps.length,
      tokenIdx: tokens.length,
      symbol: 'DONE',
      action: 'Pop final result from top of stack = ' + fmtNum(finalVal) + '.',
      stack: [fmtNum(finalVal)],
      output: ['Result = ' + fmtNum(finalVal)],
      opDetail: 'ANS = ' + fmtNum(finalVal)
    });

    return {
      ok: true,
      mode: 'eval',
      tokens: tokens,
      steps: steps,
      result: finalVal,
      resultFormatted: fmtNum(finalVal)
    };
  }

  /* =========================================================================
   * 3. SIMULATOR 2 ENGINE: CIRCULAR QUEUE TRACE
   * ========================================================================= */

  var CQUEUE_PRESETS = [
    {
      id: 'jun2026_q12',
      label: 'Nov 2025 / Jun 2026 Q12 (Size 5)',
      size: 5,
      initFront: -1,
      initRear: -1,
      initItems: [null, null, null, null, null],
      opsText: 'Enq(1), Enq(2), Enq(3), Deq, Enq(4), Enq(5), Deq, Enq(6)',
      note: 'Jun 2026 Q12: Starts empty (F=-1, R=-1). Enq(6) wraps rear via (4+1)%5 = 0 -> final Front = 2, Rear = 0.'
    },
    {
      id: 'jul2025_q26',
      label: 'Jul 2025 18JA3 Q26 (Size 5, F=2 R=4)',
      size: 5,
      initFront: 2,
      initRear: 4,
      initItems: [null, null, 10, 20, 40],
      opsText: 'Enq(50), Enq(60), Enq(30), Deq, Deq, Enq(70), Enq(80), Enq(90)',
      note: 'Jul 2025 18JA3 Q26: Enq(30) and Enq(90) hit FULL condition (rear+1)%5 == front -> Overflow!'
    },
    {
      id: 'dec2023_q11',
      label: 'Dec 2023 Q11 (Size 10, F=6 R=9)',
      size: 10,
      initFront: 6,
      initRear: 9,
      initItems: [null, null, null, null, null, null, 'A', 'B', 'C', 'D'],
      opsText: 'Enq(X)',
      note: 'Dec 2023 Q11: Front=6, Rear=9 in size 10 array -> next Enqueue lands at index (9+1)%10 = 0.'
    }
  ];

  function parseQueueOps(opsText) {
    var ops = [];
    var s = String(opsText || '').trim();
    if (!s) return ops;
    // Match Enq(1,2,3) / Enqueue(10) / Ins 50,60 / Deq() / Del
    var chunks = s.match(/(?:enq(?:ueue)?|ins(?:ert)?|e|i)\s*\([^)]+\)|(?:enq(?:ueue)?|ins(?:ert)?|e|i)\s+[A-Za-z0-9_.-]+|(?:deq(?:ueue)?|del(?:ete)?|d)(?:\s*\(\s*\))?/gi);
    if (!chunks) return ops;
    for (var idx = 0; idx < chunks.length; idx++) {
      var c = chunks[idx].trim();
      if (/^(?:deq|del|d)/i.test(c)) {
        ops.push({ type: 'deq' });
      } else {
        var inner = c.replace(/^[^(\s]+/, '').replace(/[()]/g, '').trim();
        var vals = inner.split(/[,\s]+/).filter(Boolean);
        for (var v = 0; v < vals.length; v++) {
          ops.push({ type: 'enq', val: vals[v] });
        }
      }
    }
    return ops;
  }

  function countQueueItems(arr, front, rear) {
    if (front === -1) return 0;
    var size = arr.length;
    if (rear >= front) return rear - front + 1;
    return size - front + rear + 1;
  }

  function runCircularQueue(cfg) {
    var size = Math.max(3, Math.min(12, parseInt(cfg.size, 10) || 5));
    var front = cfg.initFront !== undefined ? parseInt(cfg.initFront, 10) : -1;
    var rear = cfg.initRear !== undefined ? parseInt(cfg.initRear, 10) : -1;
    var arr = new Array(size).fill(null);
    if (Array.isArray(cfg.initItems)) {
      for (var i = 0; i < Math.min(size, cfg.initItems.length); i++) {
        arr[i] = cfg.initItems[i] === undefined ? null : cfg.initItems[i];
      }
    }
    var ops = parseQueueOps(cfg.opsText);

    var steps = [{
      stepNum: 0,
      opLabel: 'INIT',
      formulaCheck: front === -1 ? 'Empty: front == -1' : 'Next rear = (' + rear + '+1)% ' + size + ' = ' + ((rear + 1) % size),
      front: front,
      rear: rear,
      count: countQueueItems(arr, front, rear),
      arr: arr.slice(),
      activeIdx: -1,
      status: 'init',
      detail: 'Initial state: size=' + size + ', front=' + front + ', rear=' + rear + '.'
    }];

    for (var k = 0; k < ops.length; k++) {
      var op = ops[k];
      if (op.type === 'enq') {
        var nextRear = front === -1 ? 0 : (rear + 1) % size;
        var isFull = front !== -1 && nextRear === front;
        if (isFull) {
          steps.push({
            stepNum: steps.length,
            opLabel: 'Enq(' + op.val + ')',
            formulaCheck: '(' + rear + '+1)%' + size + ' == ' + front + ' (FULL)',
            front: front,
            rear: rear,
            count: countQueueItems(arr, front, rear),
            arr: arr.slice(),
            activeIdx: nextRear,
            status: 'overflow',
            detail: 'OVERFLOW! Cannot enqueue ' + op.val + ' because (rear+1)%size == front (' + nextRear + ' == ' + front + ').'
          });
        } else {
          if (front === -1) {
            front = 0;
            rear = 0;
          } else {
            rear = nextRear;
          }
          arr[rear] = op.val;
          steps.push({
            stepNum: steps.length,
            opLabel: 'Enq(' + op.val + ')',
            formulaCheck: steps[steps.length - 1].front === -1 ? 'Empty -> F=0, R=0' : 'rear = (' + ((rear - 1 + size) % size) + '+1)%' + size + ' = ' + rear,
            front: front,
            rear: rear,
            count: countQueueItems(arr, front, rear),
            arr: arr.slice(),
            activeIdx: rear,
            status: 'ok',
            detail: 'Inserted ' + op.val + ' at index ' + rear + '. Front=' + front + ', Rear=' + rear + '.'
          });
        }
      } else {
        if (front === -1) {
          steps.push({
            stepNum: steps.length,
            opLabel: 'Deq()',
            formulaCheck: 'front == -1 (EMPTY)',
            front: front,
            rear: rear,
            count: 0,
            arr: arr.slice(),
            activeIdx: -1,
            status: 'underflow',
            detail: 'UNDERFLOW! Cannot dequeue from empty circular queue (front == -1).'
          });
        } else {
          var removed = arr[front];
          var oldFront = front;
          arr[front] = null;
          if (front === rear) {
            front = -1;
            rear = -1;
          } else {
            front = (front + 1) % size;
          }
          steps.push({
            stepNum: steps.length,
            opLabel: 'Deq()',
            formulaCheck: front === -1 ? 'Last item -> F=-1, R=-1' : 'front = (' + oldFront + '+1)%' + size + ' = ' + front,
            front: front,
            rear: rear,
            count: countQueueItems(arr, front, rear),
            arr: arr.slice(),
            activeIdx: oldFront,
            status: 'ok',
            detail: 'Deleted ' + removed + ' from index ' + oldFront + '. Front=' + front + ', Rear=' + rear + '.'
          });
        }
      }
    }

    var last = steps[steps.length - 1];
    return {
      ok: true,
      size: size,
      steps: steps,
      finalFront: last.front,
      finalRear: last.rear,
      finalArray: last.arr.slice()
    };
  }

  /* =========================================================================
   * 4. SIMULATOR 3 ENGINE: BST & AVL TREE + ROTATIONS
   * ========================================================================= */

  var TREE_PRESETS = [
    {
      id: 'nov2024_q27',
      label: 'Nov 2024 Q27 (11..88)',
      defaultMode: 'avl',
      keysText: '11, 22, 33, 44, 55, 66, 77, 88',
      note: 'Nov 2024 Q27: In BST mode forms a right-skewed chain (h=7). In AVL mode triggers 4 RR (Left) rotations.'
    },
    {
      id: 'jul2025_26_q24a',
      label: 'Jul 2025 26JA3 Q24a (AVL 13 keys)',
      defaultMode: 'avl',
      keysText: '22, 25, 31, 10, 5, 15, 29, 19, 16, 11, 3, 4, 8',
      note: 'Jul 2025 26JA3 Q24a: Multi-rotation AVL construction (triggers RR, LL, RL, LR).'
    },
    {
      id: 'jul2025_18_q24a',
      label: 'Jul 2025 18JA3 Q24a (63..81)',
      defaultMode: 'avl',
      keysText: '63, 9, 19, 27, 18, 108, 99, 81',
      note: 'Jul 2025 18JA3 Q24a: LR rotation on 19 (at 63) and LL rotation on 81 (at 108).'
    },
    {
      id: 'dec2023_q24',
      label: 'Dec 2023 Q24 BST (45..16)',
      defaultMode: 'bst',
      keysText: '45, 39, 56, 12, 34, 78, 32, 10, 89, 54, 67, 81, 93, 16',
      note: 'Dec 2023 Q24: Build BST for 12 keys, then insert 93 and 16. Toggle AVL to see how rotations balance it.'
    }
  ];

  function treeH(node) {
    return node ? node.height : 0;
  }

  function updateNodeHeight(node) {
    if (!node) return 0;
    node.height = 1 + Math.max(treeH(node.left), treeH(node.right));
    node.bf = treeH(node.left) - treeH(node.right);
    return node.height;
  }

  function recomputeHeights(node) {
    if (!node) return 0;
    recomputeHeights(node.left);
    recomputeHeights(node.right);
    return updateNodeHeight(node);
  }

  function cloneTree(node) {
    if (!node) return null;
    return {
      val: node.val,
      height: node.height,
      bf: node.bf,
      left: cloneTree(node.left),
      right: cloneTree(node.right)
    };
  }

  function rightRotate(y) {
    var x = y.left;
    var T2 = x.right;
    x.right = y;
    y.left = T2;
    updateNodeHeight(y);
    updateNodeHeight(x);
    return x;
  }

  function leftRotate(x) {
    var y = x.right;
    var T2 = y.left;
    y.left = x;
    x.right = T2;
    updateNodeHeight(x);
    updateNodeHeight(y);
    return y;
  }

  function bstInsertRaw(node, val, stats) {
    if (!node) {
      stats.inserted = true;
      return { val: val, height: 1, bf: 0, left: null, right: null };
    }
    if (val < node.val) {
      node.left = bstInsertRaw(node.left, val, stats);
    } else if (val > node.val) {
      node.right = bstInsertRaw(node.right, val, stats);
    } else {
      stats.duplicate = true;
    }
    updateNodeHeight(node);
    return node;
  }

  function bstDeleteRaw(node, val, stats) {
    if (!node) return null;
    if (val < node.val) {
      node.left = bstDeleteRaw(node.left, val, stats);
    } else if (val > node.val) {
      node.right = bstDeleteRaw(node.right, val, stats);
    } else {
      stats.deleted = true;
      if (!node.left && !node.right) return null;
      if (!node.left) return node.right;
      if (!node.right) return node.left;
      var succ = node.right;
      while (succ.left) succ = succ.left;
      node.val = succ.val;
      node.right = bstDeleteRaw(node.right, succ.val, { deleted: false });
    }
    updateNodeHeight(node);
    return node;
  }

  function findLowestImbalance(node) {
    if (!node) return null;
    var leftImb = findLowestImbalance(node.left);
    if (leftImb) return leftImb;
    var rightImb = findLowestImbalance(node.right);
    if (rightImb) return rightImb;
    if (Math.abs(node.bf) > 1) return node;
    return null;
  }

  function classifyRotation(z) {
    if (z.bf > 1) {
      if ((z.left ? z.left.bf : 0) >= 0) return 'LL';
      return 'LR';
    }
    if (z.bf < -1) {
      if ((z.right ? z.right.bf : 0) <= 0) return 'RR';
      return 'RL';
    }
    return null;
  }

  function rebalanceAtNode(root, targetVal, rotType) {
    if (!root) return null;
    if (root.val === targetVal) {
      if (rotType === 'LL') return rightRotate(root);
      if (rotType === 'RR') return leftRotate(root);
      if (rotType === 'LR') {
        root.left = leftRotate(root.left);
        return rightRotate(root);
      }
      if (rotType === 'RL') {
        root.right = rightRotate(root.right);
        return leftRotate(root);
      }
    }
    if (targetVal < root.val) {
      root.left = rebalanceAtNode(root.left, targetVal, rotType);
    } else {
      root.right = rebalanceAtNode(root.right, targetVal, rotType);
    }
    updateNodeHeight(root);
    return root;
  }

  function getTraversals(node) {
    var pre = [];
    var ino = [];
    var post = [];
    function walk(n) {
      if (!n) return;
      pre.push(n.val);
      walk(n.left);
      ino.push(n.val);
      walk(n.right);
      post.push(n.val);
    }
    walk(node);
    return { pre: pre, ino: ino, post: post };
  }

  function countNodes(node) {
    if (!node) return 0;
    return 1 + countNodes(node.left) + countNodes(node.right);
  }

  function parseTreeOps(rawText) {
    var parts = String(rawText || '').split(/[,\s]+/).filter(Boolean);
    var ops = [];
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i].trim();
      var delMatch = p.match(/^del:(-?\d+)$/i);
      if (delMatch) {
        ops.push({ type: 'del', val: parseInt(delMatch[1], 10) });
      } else if (/^-?\d+$/.test(p)) {
        ops.push({ type: 'ins', val: parseInt(p, 10) });
      } else {
        return { ok: false, error: 'Invalid tree token "' + p + '". Use integers separated by commas (optional del:X).' };
      }
    }
    if (ops.length === 0) return { ok: false, error: 'Please enter at least one integer key.' };
    return { ok: true, ops: ops };
  }

  function runTreeSequence(rawInput, mode) {
    var parsed = Array.isArray(rawInput)
      ? { ok: true, ops: rawInput.map(function (v) { return typeof v === 'object' ? v : { type: 'ins', val: Number(v) }; }) }
      : parseTreeOps(rawInput);
    if (!parsed.ok) return parsed;

    var ops = parsed.ops;
    var root = null;
    var rotationLog = [];
    var steps = [{
      stepNum: 0,
      action: 'INIT',
      detail: 'Empty ' + (mode === 'avl' ? 'AVL Tree' : 'Binary Search Tree') + ' initialized.',
      root: null,
      highlightVal: null,
      unbalancedVal: null,
      rotationType: null,
      rotationAt: null,
      traversals: { pre: [], ino: [], post: [] },
      height: 0,
      nodeCount: 0
    }];

    for (var i = 0; i < ops.length; i++) {
      var op = ops[i];
      if (op.type === 'ins') {
        var insStats = { inserted: false, duplicate: false };
        root = bstInsertRaw(root, op.val, insStats);
        recomputeHeights(root);
        var trav = getTraversals(root);
        var imb = mode === 'avl' ? findLowestImbalance(root) : null;
        var rType = imb ? classifyRotation(imb) : null;

        steps.push({
          stepNum: steps.length,
          action: 'Insert ' + op.val,
          detail: insStats.duplicate
            ? 'Key ' + op.val + ' already exists (skipped).'
            : imb
              ? 'Inserted ' + op.val + '. Imbalance at node ' + imb.val + ' (BF = ' + (imb.bf > 0 ? '+' + imb.bf : imb.bf) + ') -> ' + rType + ' case!'
              : 'Inserted ' + op.val + (mode === 'avl' ? ' (tree remains balanced, |BF| <= 1).' : ' into BST.'),
          root: cloneTree(root),
          highlightVal: op.val,
          unbalancedVal: imb ? imb.val : null,
          rotationType: rType,
          rotationAt: imb ? imb.val : null,
          traversals: trav,
          height: treeH(root),
          nodeCount: countNodes(root)
        });

        while (mode === 'avl' && imb) {
          var rotLabel = rType === 'LL'
            ? 'LL -> Single Right Rotate at ' + imb.val
            : rType === 'RR'
              ? 'RR -> Single Left Rotate at ' + imb.val
              : rType === 'LR'
                ? 'LR -> Left Rotate ' + imb.left.val + ', then Right Rotate ' + imb.val
                : 'RL -> Right Rotate ' + imb.right.val + ', then Left Rotate ' + imb.val;

          rotationLog.push({
            afterKey: op.val,
            nodeVal: imb.val,
            bfBefore: imb.bf,
            type: rType,
            desc: rotLabel
          });

          root = rebalanceAtNode(root, imb.val, rType);
          recomputeHeights(root);
          var postTrav = getTraversals(root);
          var nextImb = findLowestImbalance(root);

          steps.push({
            stepNum: steps.length,
            action: rType + ' Rotate (' + imb.val + ')',
            detail: 'Applied ' + rotLabel + '. Subtree balanced!',
            root: cloneTree(root),
            highlightVal: op.val,
            unbalancedVal: null,
            rotationType: rType,
            rotationAt: imb.val,
            traversals: postTrav,
            height: treeH(root),
            nodeCount: countNodes(root)
          });

          imb = nextImb;
          rType = imb ? classifyRotation(imb) : null;
        }
      } else {
        var delStats = { deleted: false };
        root = bstDeleteRaw(root, op.val, delStats);
        recomputeHeights(root);
        var dTrav = getTraversals(root);
        var dImb = mode === 'avl' ? findLowestImbalance(root) : null;
        var drType = dImb ? classifyRotation(dImb) : null;

        steps.push({
          stepNum: steps.length,
          action: 'Delete ' + op.val,
          detail: !delStats.deleted
            ? 'Key ' + op.val + ' not found in tree.'
            : dImb
              ? 'Deleted ' + op.val + '. Imbalance at ' + dImb.val + ' (BF=' + dImb.bf + ') -> ' + drType + ' case!'
              : 'Deleted ' + op.val + '.',
          root: cloneTree(root),
          highlightVal: null,
          unbalancedVal: dImb ? dImb.val : null,
          rotationType: drType,
          rotationAt: dImb ? dImb.val : null,
          traversals: dTrav,
          height: treeH(root),
          nodeCount: countNodes(root)
        });

        while (mode === 'avl' && dImb) {
          var dRotLabel = drType + ' rotation at ' + dImb.val;
          rotationLog.push({
            afterKey: 'del:' + op.val,
            nodeVal: dImb.val,
            bfBefore: dImb.bf,
            type: drType,
            desc: dRotLabel
          });
          root = rebalanceAtNode(root, dImb.val, drType);
          recomputeHeights(root);
          var postDTrav = getTraversals(root);
          var nextDImb = findLowestImbalance(root);

          steps.push({
            stepNum: steps.length,
            action: drType + ' Rotate (' + dImb.val + ')',
            detail: 'Rebalanced after delete via ' + dRotLabel + '.',
            root: cloneTree(root),
            highlightVal: null,
            unbalancedVal: null,
            rotationType: drType,
            rotationAt: dImb.val,
            traversals: postDTrav,
            height: treeH(root),
            nodeCount: countNodes(root)
          });
          dImb = nextDImb;
          drType = dImb ? classifyRotation(dImb) : null;
        }
      }
    }

    var finalStep = steps[steps.length - 1];
    return {
      ok: true,
      mode: mode,
      steps: steps,
      rotationLog: rotationLog,
      finalTraversals: finalStep.traversals,
      finalHeight: finalStep.height
    };
  }

  /* =========================================================================
   * 5. SIMULATOR 4 ENGINE: HASHING & COLLISION RESOLUTION
   * ========================================================================= */

  var HASH_PRESETS = [
    {
      id: 'nov2025_q24a',
      label: 'Nov 2025 Q24a (mod 5 Linear)',
      keysText: '13, 1, 6, 11, 10',
      size: 5,
      method: 'linear',
      h2R: 3,
      note: 'Nov 2025 Q24a: Keys 13, 1, 6, 11, 10 into size 5 using Linear Probing -> [10, 1, 6, 13, 11].'
    },
    {
      id: 'jun2026_q15',
      label: 'Jun 2026 Q15 (mod 7 Linear)',
      keysText: '10, 20, 30, 17',
      size: 7,
      method: 'linear',
      h2R: 5,
      note: 'Jun 2026 Q15: h(k) = k mod 7 Linear Probing -> [-, -, 30, 10, 17, -, 20] (1 collision at slot 3).'
    },
    {
      id: 'may2023_q26',
      label: 'May 2023 Q26 (mod 9, h2=7-(x%7))',
      keysText: '5, 28, 19, 15, 20, 33, 12, 17, 10',
      size: 9,
      method: 'double',
      h2R: 7,
      note: 'May 2023 Q26: Switch between Chaining, Linear Probing, and Double Hashing h2(x) = 7 - (x % 7).'
    },
    {
      id: 'may2024_q26',
      label: 'May 2024 Q26 (mod 10 Quad/Lin/Chain)',
      keysText: '4371, 1323, 6173, 4199, 4344, 9679, 1989',
      size: 10,
      method: 'quadratic',
      h2R: 7,
      note: 'May 2024 Q26 & Jul 2025 18JA3 Q24b: Compare Open Hashing (Chaining), Linear, and Quadratic Probing mod 10.'
    },
    {
      id: 'dec2023_q28',
      label: 'Dec 2023 Q28 (69..19 mod 10)',
      keysText: '69, 8, 39, 48, 15, 77, 19',
      size: 10,
      method: 'linear',
      h2R: 7,
      note: 'Dec 2023 Q28 & Nov 2024 Q25b: Book IDs {69, 8, 39, 48, 15, 77, 19} mod 10.'
    }
  ];

  function parseIntList(raw) {
    var parts = String(raw || '').split(/[,\s]+/).filter(Boolean);
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      if (!/^-?\d+$/.test(parts[i])) {
        return { ok: false, error: 'Invalid integer key "' + parts[i] + '".' };
      }
      out.push(parseInt(parts[i], 10));
    }
    if (out.length === 0) return { ok: false, error: 'Please enter at least one key.' };
    return { ok: true, keys: out };
  }

  function runHashing(cfg) {
    var parsed = Array.isArray(cfg.keys) ? { ok: true, keys: cfg.keys.map(Number) } : parseIntList(cfg.keysText);
    if (!parsed.ok) return parsed;
    var keys = parsed.keys;
    var size = Math.max(2, Math.min(23, parseInt(cfg.size, 10) || 10));
    var method = cfg.method || 'linear';
    var h2R = Math.max(2, Math.min(size - 1, parseInt(cfg.h2R, 10) || (size > 7 ? 7 : size - 1)));

    var table = method === 'chaining'
      ? Array.from({ length: size }, function () { return []; })
      : new Array(size).fill(null);

    var totalCollisions = 0;
    var totalProbes = 0;
    var insertedCount = 0;

    var steps = [{
      stepNum: 0,
      key: null,
      h1: null,
      h2: null,
      probeSeq: [],
      placedIdx: null,
      collisionsThisKey: 0,
      totalCollisions: 0,
      totalProbes: 0,
      loadFactor: '0.00',
      table: cloneVal(table),
      failed: false,
      detail: 'Initialized empty hash table of size ' + size + ' (' + method + ').'
    }];

    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var h1 = ((k % size) + size) % size;
      var h2Val = method === 'double' ? (h2R - (((k % h2R) + h2R) % h2R)) : null;
      if (method === 'double' && h2Val === 0) h2Val = 1;

      if (method === 'chaining') {
        var collided = table[h1].length > 0 ? 1 : 0;
        totalCollisions += collided;
        totalProbes += 1;
        table[h1].push(k);
        insertedCount++;
        steps.push({
          stepNum: steps.length,
          key: k,
          h1: h1,
          h2: null,
          probeSeq: [h1],
          placedIdx: h1,
          collisionsThisKey: collided,
          totalCollisions: totalCollisions,
          totalProbes: totalProbes,
          loadFactor: (insertedCount / size).toFixed(2),
          table: cloneVal(table),
          failed: false,
          detail: collided
            ? 'h(' + k + ') = ' + k + ' % ' + size + ' = ' + h1 + '. Collision -> append to chain at bucket ' + h1 + '.'
            : 'h(' + k + ') = ' + k + ' % ' + size + ' = ' + h1 + '. Bucket empty -> inserted at head of bucket ' + h1 + '.'
        });
      } else {
        var probes = [];
        var placed = -1;
        for (var p = 0; p < size; p++) {
          var idx;
          if (method === 'linear') {
            idx = (h1 + p) % size;
          } else if (method === 'quadratic') {
            idx = (h1 + p * p) % size;
          } else {
            idx = (h1 + p * h2Val) % size;
          }
          probes.push(idx);
          totalProbes++;
          if (table[idx] === null) {
            table[idx] = k;
            placed = idx;
            insertedCount++;
            break;
          }
        }
        var colls = placed === -1 ? probes.length : probes.length - 1;
        totalCollisions += colls;

        var formulaNote = method === 'double'
          ? 'h1=' + h1 + ', h2=' + h2R + '-(' + k + '%' + h2R + ')=' + h2Val
          : 'h(' + k + ')=' + h1;

        steps.push({
          stepNum: steps.length,
          key: k,
          h1: h1,
          h2: h2Val,
          probeSeq: probes,
          placedIdx: placed,
          collisionsThisKey: colls,
          totalCollisions: totalCollisions,
          totalProbes: totalProbes,
          loadFactor: (insertedCount / size).toFixed(2),
          table: cloneVal(table),
          failed: placed === -1,
          detail: placed === -1
            ? formulaNote + '. FAILED after probes [' + probes.join(' -> ') + '] (table full or probe cycle).'
            : colls === 0
              ? formulaNote + '. Slot ' + placed + ' empty -> placed directly at index ' + placed + '.'
              : formulaNote + '. Collided! Probed [' + probes.join(' -> ') + '] -> placed at index ' + placed + '.'
        });
      }
    }

    var last = steps[steps.length - 1];
    return {
      ok: true,
      method: method,
      size: size,
      h2R: h2R,
      steps: steps,
      finalTable: last.table,
      totalCollisions: totalCollisions,
      totalProbes: totalProbes
    };
  }

  /* =========================================================================
   * 6. SIMULATOR 5 ENGINE: GRAPH TRAVERSALS (BFS / DFS) & TOPOLOGICAL SORT
   * ========================================================================= */

  var GRAPH_PRESETS = [
    {
      id: 'jul2025_18_q25a',
      label: 'Jul 2025 18JA3 Q25a (0..8 BFS/DFS)',
      directed: true,
      weighted: false,
      defaultAlgo: 'bfs',
      defaultStart: '0',
      nodes: [
        { id: '0', x: 100, y: 65 },  { id: '1', x: 240, y: 65 },  { id: '2', x: 380, y: 65 },
        { id: '3', x: 100, y: 165 }, { id: '4', x: 240, y: 165 }, { id: '5', x: 380, y: 165 },
        { id: '6', x: 100, y: 265 }, { id: '7', x: 240, y: 265 }, { id: '8', x: 380, y: 265 }
      ],
      edges: [
        { from: '0', to: '1' }, { from: '0', to: '3' }, { from: '0', to: '4' },
        { from: '1', to: '2' }, { from: '1', to: '4' },
        { from: '2', to: '5' },
        { from: '3', to: '4' }, { from: '3', to: '6' },
        { from: '4', to: '5' }, { from: '4', to: '7' },
        { from: '6', to: '4' }, { from: '6', to: '7' },
        { from: '7', to: '5' }, { from: '7', to: '8' }
      ],
      note: 'Jul 2025 (18JA3) Q25a: Directed graph 0..8 starting at 0. BFS: 0,1,3,4,2,6,5,7,8 | DFS: 0,1,2,5,4,7,8,3,6.'
    },
    {
      id: 'jul2024_q25b',
      label: 'Jul 2024 / Jul 2025 Q25b DAG (A..G Topo)',
      directed: true,
      weighted: false,
      defaultAlgo: 'topo',
      defaultStart: 'A',
      nodes: [
        { id: 'A', x: 75, y: 105 },
        { id: 'G', x: 75, y: 235 },
        { id: 'B', x: 190, y: 105 },
        { id: 'C', x: 295, y: 50 },
        { id: 'D', x: 305, y: 235 },
        { id: 'E', x: 345, y: 130 },
        { id: 'F', x: 455, y: 130 }
      ],
      edges: [
        { from: 'A', to: 'B' },
        { from: 'B', to: 'C' }, { from: 'B', to: 'E' }, { from: 'B', to: 'D' },
        { from: 'C', to: 'E' },
        { from: 'D', to: 'E' },
        { from: 'G', to: 'D' },
        { from: 'E', to: 'F' }
      ],
      note: 'Jul 2024 & Jul 2025 (26JA3) Q25b: Kahn Topological Sort (lexicographic queue) -> A, G, B, C, D, E, F.'
    },
    {
      id: 'nov2025_q25a',
      label: 'Nov 2025 Q25a (Weighted A..F Matrix)',
      directed: true,
      weighted: true,
      defaultAlgo: 'bfs',
      defaultStart: 'A',
      nodes: [
        { id: 'A', x: 75, y: 165 },
        { id: 'B', x: 190, y: 75 },
        { id: 'C', x: 190, y: 255 },
        { id: 'D', x: 320, y: 75 },
        { id: 'E', x: 320, y: 255 },
        { id: 'F', x: 435, y: 165 }
      ],
      edges: [
        { from: 'A', to: 'B', weight: 4 }, { from: 'A', to: 'C', weight: 5 },
        { from: 'B', to: 'D', weight: 9 }, { from: 'B', to: 'C', weight: 11 }, { from: 'B', to: 'E', weight: 7 },
        { from: 'C', to: 'E', weight: 3 },
        { from: 'D', to: 'E', weight: 13 }, { from: 'D', to: 'F', weight: 2 },
        { from: 'E', to: 'F', weight: 6 }
      ],
      note: 'Nov 2025 Q25a: Inspect the weighted Adjacency Matrix below and trace BFS/DFS/Topological Sort (left-to-right orientation).'
    },
    {
      id: 'may2024_q18',
      label: 'May 2024 Q18 DAG (A..F Topo)',
      directed: true,
      weighted: false,
      defaultAlgo: 'topo',
      defaultStart: 'A',
      nodes: [
        { id: 'A', x: 175, y: 70 },
        { id: 'B', x: 300, y: 70 },
        { id: 'C', x: 415, y: 195 },
        { id: 'D', x: 285, y: 195 },
        { id: 'E', x: 190, y: 195 },
        { id: 'F', x: 75, y: 105 }
      ],
      edges: [
        { from: 'A', to: 'B' },
        { from: 'B', to: 'C' },
        { from: 'B', to: 'E' },
        { from: 'C', to: 'D' },
        { from: 'E', to: 'F' }
      ],
      note: 'May 2024 Q18 MCQ: Valid topological sorts keep A before B, B before {C,E}, C before D, E before F (FIFO Kahn order: A, B, C, E, D, F).'
    }
  ];

  function buildAdjacency(graph) {
    var adj = {};
    var inDeg = {};
    graph.nodes.forEach(function (n) {
      adj[n.id] = [];
      inDeg[n.id] = 0;
    });
    graph.edges.forEach(function (e) {
      if (adj[e.from] && adj[e.to]) {
        adj[e.from].push({ to: e.to, weight: e.weight !== undefined ? e.weight : 1 });
        inDeg[e.to]++;
        if (!graph.directed && e.from !== e.to) {
          adj[e.to].push({ to: e.from, weight: e.weight !== undefined ? e.weight : 1 });
        }
      }
    });
    Object.keys(adj).forEach(function (k) {
      adj[k].sort(function (a, b) {
        return a.to.localeCompare(b.to, undefined, { numeric: true });
      });
    });
    return { adj: adj, inDeg: inDeg };
  }

  function runGraphTraversal(graph, algo, startNode) {
    var ids = graph.nodes.map(function (n) { return n.id; });
    if (ids.indexOf(startNode) === -1) startNode = ids[0];
    var built = buildAdjacency(graph);
    var adj = built.adj;

    if (algo === 'topo') {
      if (!graph.directed) {
        return {
          ok: false,
          error: 'Topological Sort requires a Directed Acyclic Graph (DAG). Switch direction to Directed or choose BFS / DFS.'
        };
      }
      var inDeg = cloneVal(built.inDeg);
      var queue = ids.filter(function (id) { return inDeg[id] === 0; });
      queue.sort(function (a, b) { return a.localeCompare(b, undefined, { numeric: true }); });
      var order = [];
      var activeEdges = [];
      var steps = [{
        stepNum: 0,
        current: null,
        queue: queue.slice(),
        order: [],
        inDeg: cloneVal(inDeg),
        activeEdges: [],
        currentEdge: null,
        detail: 'Compute in-degrees. Initial zero-indegree queue: [' + queue.join(', ') + '].'
      }];

      while (queue.length > 0) {
        var u = queue.shift();
        order.push(u);
        var decList = [];
        adj[u].forEach(function (nbr) {
          inDeg[nbr.to]--;
          activeEdges.push(u + '->' + nbr.to);
          if (inDeg[nbr.to] === 0) {
            queue.push(nbr.to);
            decList.push(nbr.to + '(0 -> enqueued)');
          } else {
            decList.push(nbr.to + '(' + inDeg[nbr.to] + ')');
          }
        });
        steps.push({
          stepNum: steps.length,
          current: u,
          queue: queue.slice(),
          order: order.slice(),
          inDeg: cloneVal(inDeg),
          activeEdges: activeEdges.slice(),
          currentEdge: null,
          detail: 'Dequeue "' + u + '" -> append to output. ' + (decList.length ? 'Updated in-degrees: ' + decList.join(', ') + '.' : 'No outgoing edges.')
        });
      }

      var hasCycle = order.length < ids.length;
      if (hasCycle) {
        steps.push({
          stepNum: steps.length,
          current: null,
          queue: [],
          order: order.slice(),
          inDeg: cloneVal(inDeg),
          activeEdges: activeEdges.slice(),
          currentEdge: null,
          cycleDetected: true,
          detail: 'CYCLE DETECTED! ' + (ids.length - order.length) + ' vertex(es) still have in-degree > 0.'
        });
      }
      return { ok: true, algo: 'topo', steps: steps, order: order, hasCycle: hasCycle };
    }

    if (algo === 'bfs') {
      var visited = {};
      visited[startNode] = true;
      var q = [startNode];
      var bfsOrder = [];
      var treeEdges = [];
      var bfsSteps = [{
        stepNum: 0,
        current: null,
        queue: q.slice(),
        visited: cloneVal(visited),
        order: [],
        treeEdges: [],
        detail: 'Mark "' + startNode + '" visited and enqueue it. Queue: [' + startNode + '].'
      }];

      while (q.length > 0) {
        var cur = q.shift();
        bfsOrder.push(cur);
        var newlyAdded = [];
        adj[cur].forEach(function (nbr) {
          if (!visited[nbr.to]) {
            visited[nbr.to] = true;
            q.push(nbr.to);
            treeEdges.push(cur + '->' + nbr.to);
            newlyAdded.push(nbr.to);
          }
        });
        bfsSteps.push({
          stepNum: bfsSteps.length,
          current: cur,
          queue: q.slice(),
          visited: cloneVal(visited),
          order: bfsOrder.slice(),
          treeEdges: treeEdges.slice(),
          detail: 'Dequeue & visit "' + cur + '". ' + (newlyAdded.length ? 'Discover & enqueue: [' + newlyAdded.join(', ') + '].' : 'No unvisited neighbors.')
        });
      }
      return { ok: true, algo: 'bfs', steps: bfsSteps, order: bfsOrder };
    }

    // DFS (stack-based matching ascending recursive DFS order)
    var dfsVisited = {};
    var stack = [startNode];
    var dfsOrder = [];
    var dfsEdges = [];
    var parentMap = {};
    var dfsSteps = [{
      stepNum: 0,
      current: null,
      stack: stack.slice(),
      visited: {},
      order: [],
      treeEdges: [],
      detail: 'Push start vertex "' + startNode + '" onto DFS stack.'
    }];

    while (stack.length > 0) {
      var nodeId = stack.pop();
      if (dfsVisited[nodeId]) {
        dfsSteps.push({
          stepNum: dfsSteps.length,
          current: nodeId,
          stack: stack.slice(),
          visited: cloneVal(dfsVisited),
          order: dfsOrder.slice(),
          treeEdges: dfsEdges.slice(),
          detail: 'Pop "' + nodeId + '" -> already visited, skip.'
        });
        continue;
      }
      dfsVisited[nodeId] = true;
      dfsOrder.push(nodeId);
      if (parentMap[nodeId]) dfsEdges.push(parentMap[nodeId] + '->' + nodeId);

      var unvis = adj[nodeId].filter(function (nbr) { return !dfsVisited[nbr.to]; }).map(function (nbr) { return nbr.to; });
      // Push in reverse so smallest neighbor sits on TOP of stack
      for (var r = unvis.length - 1; r >= 0; r--) {
        parentMap[unvis[r]] = nodeId;
        stack.push(unvis[r]);
      }
      dfsSteps.push({
        stepNum: dfsSteps.length,
        current: nodeId,
        stack: stack.slice(),
        visited: cloneVal(dfsVisited),
        order: dfsOrder.slice(),
        treeEdges: dfsEdges.slice(),
        detail: 'Pop & visit "' + nodeId + '". ' + (unvis.length ? 'Push unvisited neighbors [' + unvis.slice().reverse().join(', ') + '] (top=' + unvis[0] + ').' : 'Dead end, backtrack via stack.')
      });
    }

    return { ok: true, algo: 'dfs', steps: dfsSteps, order: dfsOrder };
  }

  function parseCustomGraph(text, directed) {
    var tokens = String(text || '').split(/[,\n]+/).map(function (t) { return t.trim(); }).filter(Boolean);
    if (tokens.length === 0) return { ok: false, error: 'Enter edges such as A->B, B->C or A-B:4.' };
    var nodeSet = [];
    var edges = [];
    function ensureNode(id) {
      if (nodeSet.indexOf(id) === -1) nodeSet.push(id);
    }
    for (var i = 0; i < tokens.length; i++) {
      var m = tokens[i].match(/^([A-Za-z0-9_]+)\s*(->|-)\s*([A-Za-z0-9_]+)(?:\s*:\s*(-?\d+))?$/);
      if (!m) return { ok: false, error: 'Cannot parse edge "' + tokens[i] + '". Format: u->v or u-v:w.' };
      var u = m[1], arrow = m[2], v = m[3], w = m[4] !== undefined ? parseInt(m[4], 10) : 1;
      if (arrow === '->') directed = true;
      ensureNode(u);
      ensureNode(v);
      edges.push({ from: u, to: v, weight: w });
    }
    var n = nodeSet.length;
    var cx = 250, cy = 165, rad = Math.min(125, 55 + n * 10);
    var nodes = nodeSet.map(function (id, idx) {
      var ang = -Math.PI / 2 + (2 * Math.PI * idx) / n;
      return { id: id, x: Math.round(cx + rad * Math.cos(ang)), y: Math.round(cy + rad * Math.sin(ang)) };
    });
    return {
      ok: true,
      graph: {
        id: 'custom',
        label: 'Custom Graph',
        directed: directed,
        weighted: edges.some(function (e) { return e.weight !== 1; }),
        defaultStart: nodes[0].id,
        nodes: nodes,
        edges: edges
      }
    };
  }

  /* =========================================================================
   * 7. SIMULATOR 6 ENGINE: DIJKSTRA, KRUSKAL & PRIM
   * ========================================================================= */

  var MST_PRESETS = [
    {
      id: 'nov2025_q27',
      label: 'Nov 2025 Q27 (Dijkstra 0..8)',
      algo: 'dijkstra',
      directed: false,
      start: '0',
      target: '4',
      nodes: [
        { id: '0', x: 65, y: 165 },
        { id: '1', x: 155, y: 70 },  { id: '2', x: 265, y: 70 },  { id: '3', x: 375, y: 70 },
        { id: '4', x: 465, y: 165 },
        { id: '5', x: 375, y: 260 }, { id: '6', x: 265, y: 260 }, { id: '7', x: 155, y: 260 },
        { id: '8', x: 265, y: 165 }
      ],
      edges: [
        { from: '0', to: '1', weight: 4 }, { from: '0', to: '7', weight: 8 },
        { from: '1', to: '2', weight: 8 }, { from: '1', to: '7', weight: 11 },
        { from: '2', to: '3', weight: 7 }, { from: '2', to: '8', weight: 2 }, { from: '2', to: '5', weight: 4 },
        { from: '3', to: '4', weight: 9 }, { from: '3', to: '5', weight: 14 },
        { from: '4', to: '5', weight: 10 },
        { from: '5', to: '6', weight: 2 },
        { from: '6', to: '7', weight: 1 }, { from: '6', to: '8', weight: 6 },
        { from: '7', to: '8', weight: 7 }
      ],
      note: 'Nov 2025 Q27: Dijkstra from source 0 gives dist = {0:0, 1:4, 2:12, 3:19, 4:21, 5:11, 6:9, 7:8, 8:14}.'
    },
    {
      id: 'dec2023_q26',
      label: 'Dec 2023 Q26 (Dijkstra A->C)',
      algo: 'dijkstra',
      directed: false,
      start: 'A',
      target: 'C',
      nodes: [
        { id: 'A', x: 65, y: 165 },
        { id: 'B', x: 185, y: 75 },
        { id: 'D', x: 185, y: 255 },
        { id: 'E', x: 325, y: 75 },
        { id: 'F', x: 325, y: 255 },
        { id: 'C', x: 445, y: 165 }
      ],
      edges: [
        { from: 'A', to: 'B', weight: 2 }, { from: 'A', to: 'D', weight: 8 },
        { from: 'B', to: 'D', weight: 5 }, { from: 'B', to: 'E', weight: 6 },
        { from: 'D', to: 'E', weight: 3 }, { from: 'D', to: 'F', weight: 2 },
        { from: 'E', to: 'F', weight: 1 }, { from: 'E', to: 'C', weight: 9 },
        { from: 'F', to: 'C', weight: 3 }
      ],
      note: 'Dec 2023 Q26: Shortest path from A to C is A -> B -> D -> F -> C with total cost 2+5+2+3 = 12.'
    },
    {
      id: 'may2023_q27',
      label: 'May 2023 Q27 (Dijkstra A..E)',
      algo: 'dijkstra',
      directed: true,
      start: 'A',
      target: 'E',
      nodes: [
        { id: 'A', x: 255, y: 55 },
        { id: 'B', x: 155, y: 155 },
        { id: 'D', x: 355, y: 155 },
        { id: 'C', x: 155, y: 265 },
        { id: 'E', x: 355, y: 265 }
      ],
      edges: [
        { from: 'A', to: 'B', weight: 3 },
        { from: 'B', to: 'D', weight: 1 },
        { from: 'B', to: 'C', weight: 6 },
        { from: 'B', to: 'E', weight: 5 },
        { from: 'D', to: 'E', weight: 1 },
        { from: 'C', to: 'E', weight: 6 }
      ],
      note: 'May 2023 Q27 / Jul 2025 26JA3 Q27: Shortest distances from A -> A:0, B:3, D:4, E:5, C:9.'
    },
    {
      id: 'jul2024_q26',
      label: 'Jul 2024 Q26 (Dijkstra A..H)',
      algo: 'dijkstra',
      directed: true,
      start: 'A',
      target: 'D',
      nodes: [
        { id: 'A', x: 75, y: 165 },
        { id: 'B', x: 235, y: 65 },
        { id: 'H', x: 235, y: 165 },
        { id: 'E', x: 235, y: 265 },
        { id: 'C', x: 425, y: 95 },
        { id: 'D', x: 425, y: 265 }
      ],
      edges: [
        { from: 'A', to: 'B', weight: 2 },
        { from: 'A', to: 'H', weight: 4 },
        { from: 'A', to: 'E', weight: 5 },
        { from: 'B', to: 'C', weight: 5 },
        { from: 'B', to: 'H', weight: 2 },
        { from: 'H', to: 'C', weight: 2 },
        { from: 'H', to: 'E', weight: 6 },
        { from: 'C', to: 'D', weight: 2 },
        { from: 'D', to: 'H', weight: 1 },
        { from: 'E', to: 'D', weight: 3 }
      ],
      note: 'Jul 2024 Q26: Directed Dijkstra from A -> A:0, B:2, H:4, E:5, C:6, D:8.'
    },
    {
      id: 'nov2024_q24b',
      label: 'Nov 2024 Q24b (MST a..i, cost=36)',
      algo: 'kruskal',
      directed: false,
      start: 'a',
      nodes: [
        { id: 'b', x: 65, y: 165 },
        { id: 'a', x: 135, y: 70 },  { id: 'c', x: 135, y: 260 },
        { id: 'd', x: 245, y: 70 },  { id: 'e', x: 245, y: 260 },
        { id: 'f', x: 305, y: 165 },
        { id: 'g', x: 385, y: 70 },  { id: 'h', x: 385, y: 260 },
        { id: 'i', x: 465, y: 165 }
      ],
      edges: [
        { from: 'a', to: 'b', weight: 1 }, { from: 'a', to: 'c', weight: 6 }, { from: 'a', to: 'd', weight: 5 },
        { from: 'b', to: 'c', weight: 6 },
        { from: 'c', to: 'f', weight: 3 }, { from: 'c', to: 'e', weight: 7 },
        { from: 'd', to: 'f', weight: 2 }, { from: 'd', to: 'g', weight: 10 },
        { from: 'e', to: 'h', weight: 12 },
        { from: 'f', to: 'h', weight: 8 },
        { from: 'g', to: 'h', weight: 7 }, { from: 'g', to: 'i', weight: 3 },
        { from: 'h', to: 'i', weight: 8 }
      ],
      note: 'Nov 2024 Q24b: 9 vertices, 8 MST edges {a-b(1), d-f(2), c-f(3), g-i(3), a-d(5), c-e(7), g-h(7), f-h(8)} -> Total MST cost = 36.'
    },
    {
      id: 'jul2025_18_q25b',
      label: 'Jul 2025 18JA3 Q25b (Prim 1..5, cost=10)',
      algo: 'prim',
      directed: false,
      start: '1',
      nodes: [
        { id: '1', x: 95, y: 80 },
        { id: '2', x: 255, y: 80 },
        { id: '3', x: 95, y: 245 },
        { id: '4', x: 255, y: 245 },
        { id: '5', x: 415, y: 245 }
      ],
      edges: [
        { from: '1', to: '2', weight: 7 },
        { from: '1', to: '3', weight: 5 },
        { from: '2', to: '3', weight: 1 },
        { from: '2', to: '4', weight: 6 },
        { from: '2', to: '5', weight: 1 },
        { from: '3', to: '4', weight: 3 },
        { from: '4', to: '5', weight: 5 }
      ],
      note: 'Jul 2025 (18JA3) Q25b: Prim from 1 selects 1-3(5), 2-3(1), 2-5(1), 3-4(3) -> Total MST cost = 10.'
    },
    {
      id: 'may2024_q25b',
      label: 'May 2024 Q25b (Kruskal 1..5, cost=9)',
      algo: 'kruskal',
      directed: false,
      start: '1',
      nodes: [
        { id: '1', x: 115, y: 80 },
        { id: '2', x: 265, y: 80 },
        { id: '3', x: 115, y: 245 },
        { id: '4', x: 265, y: 245 },
        { id: '5', x: 405, y: 162 }
      ],
      edges: [
        { from: '1', to: '2', weight: 7 },
        { from: '1', to: '3', weight: 5 },
        { from: '2', to: '3', weight: 1 },
        { from: '2', to: '4', weight: 2 },
        { from: '2', to: '5', weight: 1 },
        { from: '3', to: '4', weight: 3 },
        { from: '4', to: '5', weight: 5 }
      ],
      note: 'May 2024 Q25b (notice 2-4 has weight 2): Kruskal selects 2-3(1), 2-5(1), 2-4(2), 1-3(5) -> Total MST cost = 9.'
    }
  ];

  function edgeKey(u, v, directed) {
    if (directed) return u + '->' + v;
    return u < v ? u + '--' + v : v + '--' + u;
  }

  function runDijkstra(graph, startNode) {
    var ids = graph.nodes.map(function (n) { return n.id; });
    if (ids.indexOf(startNode) === -1) startNode = ids[0];
    for (var ei = 0; ei < graph.edges.length; ei++) {
      if (graph.edges[ei].weight < 0) {
        return { ok: false, error: 'Dijkstra cannot guarantee shortest paths with negative edge weight (' + graph.edges[ei].weight + ').' };
      }
    }
    var built = buildAdjacency(graph);
    var adj = built.adj;

    var dist = {};
    var parent = {};
    var visited = {};
    ids.forEach(function (id) {
      dist[id] = id === startNode ? 0 : Infinity;
      parent[id] = null;
      visited[id] = false;
    });

    var treeEdges = [];
    var steps = [{
      stepNum: 0,
      picked: null,
      dist: cloneVal(dist),
      parent: cloneVal(parent),
      visited: cloneVal(visited),
      treeEdges: [],
      relaxedEdges: [],
      detail: 'Initialize dist[' + startNode + '] = 0, all others = INF, visited = empty.'
    }];

    for (var iter = 0; iter < ids.length; iter++) {
      var u = null;
      var best = Infinity;
      for (var j = 0; j < ids.length; j++) {
        var cand = ids[j];
        if (!visited[cand] && dist[cand] < best) {
          best = dist[cand];
          u = cand;
        }
      }
      if (u === null) break;
      visited[u] = true;
      if (parent[u] !== null) {
        treeEdges.push(edgeKey(parent[u], u, graph.directed));
      }

      var relaxed = [];
      var notes = [];
      adj[u].forEach(function (nbr) {
        if (visited[nbr.to]) return;
        var alt = dist[u] + nbr.weight;
        if (alt < dist[nbr.to]) {
          var prevD = dist[nbr.to] === Infinity ? 'INF' : dist[nbr.to];
          dist[nbr.to] = alt;
          parent[nbr.to] = u;
          relaxed.push(edgeKey(u, nbr.to, graph.directed));
          notes.push(nbr.to + ': ' + prevD + ' -> ' + alt);
        }
      });

      steps.push({
        stepNum: steps.length,
        picked: u,
        pickedDist: dist[u],
        dist: cloneVal(dist),
        parent: cloneVal(parent),
        visited: cloneVal(visited),
        treeEdges: treeEdges.slice(),
        relaxedEdges: relaxed,
        detail: 'Extract min unvisited "' + u + '" (dist=' + dist[u] + '). ' + (notes.length ? 'Relaxed: ' + notes.join(', ') + '.' : 'No distances improved.')
      });
    }

    var paths = {};
    ids.forEach(function (id) {
      if (dist[id] === Infinity) {
        paths[id] = 'Unreachable';
      } else {
        var p = [];
        var cur = id;
        while (cur !== null) {
          p.unshift(cur);
          cur = parent[cur];
        }
        paths[id] = p.join(' -> ');
      }
    });

    return { ok: true, algo: 'dijkstra', steps: steps, dist: dist, parent: parent, paths: paths };
  }

  function runKruskal(graph) {
    var ids = graph.nodes.map(function (n) { return n.id; });
    var sorted = graph.edges.slice().sort(function (a, b) {
      if (a.weight !== b.weight) return a.weight - b.weight;
      if (a.from !== b.from) return a.from.localeCompare(b.from, undefined, { numeric: true });
      return a.to.localeCompare(b.to, undefined, { numeric: true });
    });

    var ufParent = {};
    ids.forEach(function (id) { ufParent[id] = id; });
    function find(x) {
      while (ufParent[x] !== x) x = ufParent[x];
      return x;
    }
    function groupsSnapshot() {
      var groups = {};
      ids.forEach(function (id) {
        var r = find(id);
        if (!groups[r]) groups[r] = [];
        groups[r].push(id);
      });
      return Object.values(groups).map(function (g) { return '{' + g.join(',') + '}'; }).join(' ');
    }

    var acceptedEdges = [];
    var rejectedEdges = [];
    var totalCost = 0;

    var steps = [{
      stepNum: 0,
      inspectEdge: null,
      decision: 'init',
      acceptedEdges: [],
      rejectedEdges: [],
      totalCost: 0,
      components: groupsSnapshot(),
      detail: 'Sorted ' + sorted.length + ' edges by ascending weight. Each vertex starts in its own set.'
    }];

    for (var i = 0; i < sorted.length; i++) {
      var e = sorted[i];
      var ru = find(e.from);
      var rv = find(e.to);
      var k = edgeKey(e.from, e.to, graph.directed);
      if (ru !== rv) {
        ufParent[rv] = ru;
        acceptedEdges.push(k);
        totalCost += e.weight;
        steps.push({
          stepNum: steps.length,
          inspectEdge: k,
          edgeLabel: e.from + '-' + e.to + ' (' + e.weight + ')',
          decision: 'accept',
          acceptedEdges: acceptedEdges.slice(),
          rejectedEdges: rejectedEdges.slice(),
          totalCost: totalCost,
          components: groupsSnapshot(),
          detail: 'Edge ' + e.from + '-' + e.to + ' (w=' + e.weight + '): different components -> ACCEPT! Cost = ' + totalCost + '.'
        });
        if (acceptedEdges.length === ids.length - 1) break;
      } else {
        rejectedEdges.push(k);
        steps.push({
          stepNum: steps.length,
          inspectEdge: k,
          edgeLabel: e.from + '-' + e.to + ' (' + e.weight + ')',
          decision: 'reject',
          acceptedEdges: acceptedEdges.slice(),
          rejectedEdges: rejectedEdges.slice(),
          totalCost: totalCost,
          components: groupsSnapshot(),
          detail: 'Edge ' + e.from + '-' + e.to + ' (w=' + e.weight + '): forms cycle (' + ru + ' == ' + rv + ') -> REJECT.'
        });
      }
    }

    return {
      ok: true,
      algo: 'kruskal',
      steps: steps,
      mstEdges: acceptedEdges,
      totalCost: totalCost
    };
  }

  function runPrim(graph, startNode) {
    var ids = graph.nodes.map(function (n) { return n.id; });
    if (ids.indexOf(startNode) === -1) startNode = ids[0];
    // Prim requires undirected connectivity view
    var uGraph = { nodes: graph.nodes, edges: graph.edges, directed: false };
    var built = buildAdjacency(uGraph);
    var adj = built.adj;

    var key = {};
    var parent = {};
    var inMST = {};
    ids.forEach(function (id) {
      key[id] = id === startNode ? 0 : Infinity;
      parent[id] = null;
      inMST[id] = false;
    });

    var mstEdges = [];
    var totalCost = 0;

    var steps = [{
      stepNum: 0,
      picked: null,
      key: cloneVal(key),
      parent: cloneVal(parent),
      inMST: cloneVal(inMST),
      mstEdges: [],
      frontierEdges: [],
      totalCost: 0,
      detail: 'Start Prim at "' + startNode + '" with key[' + startNode + '] = 0, others = INF.'
    }];

    for (var i = 0; i < ids.length; i++) {
      var u = null;
      var minKey = Infinity;
      for (var j = 0; j < ids.length; j++) {
        var cand = ids[j];
        if (!inMST[cand] && key[cand] < minKey) {
          minKey = key[cand];
          u = cand;
        }
      }
      if (u === null) break;
      inMST[u] = true;
      if (parent[u] !== null) {
        mstEdges.push(edgeKey(parent[u], u, graph.directed));
        totalCost += key[u];
      }

      var updated = [];
      var frontier = [];
      adj[u].forEach(function (nbr) {
        if (!inMST[nbr.to]) {
          frontier.push(edgeKey(u, nbr.to, graph.directed));
          if (nbr.weight < key[nbr.to]) {
            key[nbr.to] = nbr.weight;
            parent[nbr.to] = u;
            updated.push(nbr.to + ':' + nbr.weight);
          }
        }
      });

      steps.push({
        stepNum: steps.length,
        picked: u,
        pickedEdge: parent[u] ? parent[u] + '-' + u + ' (' + key[u] + ')' : 'Start (' + u + ')',
        key: cloneVal(key),
        parent: cloneVal(parent),
        inMST: cloneVal(inMST),
        mstEdges: mstEdges.slice(),
        frontierEdges: frontier,
        totalCost: totalCost,
        detail: (parent[u]
          ? 'Add vertex "' + u + '" via edge ' + parent[u] + '-' + u + ' (w=' + key[u] + '). Total MST = ' + totalCost + '.'
          : 'Add start vertex "' + u + '" to MST.') + (updated.length ? ' Updated keys: ' + updated.join(', ') + '.' : '')
      });
    }

    return {
      ok: true,
      algo: 'prim',
      steps: steps,
      mstEdges: mstEdges,
      totalCost: totalCost
    };
  }

  /* =========================================================================
   * 8. SVG VISUALIZATION RENDERERS FOR ALL 6 SIMULATORS
   * ========================================================================= */

  function renderStackSvg(step, mode, tokens) {
    var stack = step.stack || [];
    var sym = step.symbol || '';
    var w = 540, h = 250;
    var boxX = 215, boxW = 120, baseY = 222, slotH = 30;
    var parts = [];
    parts.push('<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="Stack state diagram">');
    parts.push('<rect x="12" y="14" width="165" height="90" rx="10" fill="var(--svg-node-bg)" stroke="var(--svg-node-stroke)" stroke-width="1.5"/>');
    parts.push('<text x="94" y="38" text-anchor="middle" fill="var(--svg-muted)" font-size="11" font-weight="700">CURRENT TOKEN</text>');
    parts.push('<text x="94" y="72" text-anchor="middle" fill="var(--warn)" font-size="24" font-weight="800" font-family="monospace">' + esc(sym) + '</text>');
    parts.push('<text x="94" y="94" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="700">' + esc(step.opDetail || '') + '</text>');

    // Stack vessel U-shape
    parts.push('<path d="M ' + boxX + ' 24 L ' + boxX + ' ' + (baseY + 4) + ' L ' + (boxX + boxW) + ' ' + (baseY + 4) + ' L ' + (boxX + boxW) + ' 24" fill="none" stroke="var(--accent)" stroke-width="2.5"/>');
    parts.push('<text x="' + (boxX + boxW / 2) + '" y="242" text-anchor="middle" fill="var(--svg-muted)" font-size="11" font-weight="700">STACK (LIFO)</text>');

    var maxDraw = 6;
    var startIdx = Math.max(0, stack.length - maxDraw);
    if (stack.length === 0) {
      parts.push('<text x="' + (boxX + boxW / 2) + '" y="140" text-anchor="middle" fill="var(--svg-muted)" font-size="12">EMPTY</text>');
    } else {
      for (var i = startIdx; i < stack.length; i++) {
        var row = i - startIdx;
        var y = baseY - (row + 1) * slotH;
        var isTop = i === stack.length - 1;
        parts.push('<rect x="' + (boxX + 6) + '" y="' + (y + 3) + '" width="' + (boxW - 12) + '" height="' + (slotH - 5) + '" rx="6" fill="' + (isTop ? 'var(--accent-bg)' : 'var(--svg-node-bg)') + '" stroke="' + (isTop ? 'var(--accent)' : 'var(--svg-node-stroke)') + '" stroke-width="' + (isTop ? '2' : '1.4') + '"/>');
        parts.push('<text x="' + (boxX + boxW / 2) + '" y="' + (y + 20) + '" text-anchor="middle" fill="var(--svg-text)" font-size="13" font-weight="700" font-family="monospace">' + esc(stack[i]) + '</text>');
        if (isTop) {
          parts.push('<text x="' + (boxX + boxW + 10) + '" y="' + (y + 20) + '" fill="var(--accent)" font-size="11" font-weight="800">&lt;- TOP</text>');
        }
      }
    }

    // Output box on right
    var outLabel = mode === 'infix2postfix' ? 'POSTFIX OUTPUT' : 'EVALUATION TRACE';
    var outStr = (step.output || []).join(mode === 'infix2postfix' ? ' ' : ' | ');
    if (outStr.length > 26 && mode === 'infix2postfix') {
      outStr = outStr.slice(0, 26) + '...';
    }
    parts.push('<rect x="372" y="14" width="156" height="120" rx="10" fill="var(--svg-node-bg)" stroke="var(--success)" stroke-width="1.5"/>');
    parts.push('<text x="450" y="38" text-anchor="middle" fill="var(--success)" font-size="11" font-weight="700">' + outLabel + '</text>');
    parts.push('<text x="450" y="75" text-anchor="middle" fill="var(--svg-text)" font-size="13" font-weight="700" font-family="monospace">' + esc(outStr || '(empty)') + '</text>');
    parts.push('<text x="450" y="114" text-anchor="middle" fill="var(--svg-muted)" font-size="11">Tokens: ' + (tokens ? tokens.length : 0) + '</text>');
    parts.push('</svg>');
    return parts.join('');
  }

  function renderCQueueSvg(step, size) {
    var w = 440, h = 340, cx = 220, cy = 170;
    var rOuter = 128, rInner = 68, rMid = (rOuter + rInner) / 2;
    var parts = [];
    parts.push('<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="Circular Queue Ring Diagram">');

    for (var i = 0; i < size; i++) {
      var a0 = -Math.PI / 2 + (2 * Math.PI * i) / size;
      var a1 = -Math.PI / 2 + (2 * Math.PI * (i + 1)) / size;
      var aMid = (a0 + a1) / 2;
      var x1 = cx + rOuter * Math.cos(a0), y1 = cy + rOuter * Math.sin(a0);
      var x2 = cx + rOuter * Math.cos(a1), y2 = cy + rOuter * Math.sin(a1);
      var x3 = cx + rInner * Math.cos(a1), y3 = cy + rInner * Math.sin(a1);
      var x4 = cx + rInner * Math.cos(a0), y4 = cy + rInner * Math.sin(a0);
      var largeArc = (a1 - a0) > Math.PI ? 1 : 0;

      var val = step.arr[i];
      var hasVal = val !== null && val !== undefined;
      var isActive = step.activeIdx === i;
      var fill = isActive && step.status === 'overflow'
        ? 'var(--danger-bg)'
        : isActive && step.status === 'ok'
          ? 'var(--accent-bg)'
          : hasVal
            ? 'var(--warn-bg)'
            : 'var(--svg-node-bg)';
      var stroke = isActive && step.status === 'overflow'
        ? 'var(--danger)'
        : isActive
          ? 'var(--accent)'
          : hasVal
            ? 'var(--warn)'
            : 'var(--svg-node-stroke)';

      var pathD = [
        'M', x1.toFixed(1), y1.toFixed(1),
        'A', rOuter, rOuter, 0, largeArc, 1, x2.toFixed(1), y2.toFixed(1),
        'L', x3.toFixed(1), y3.toFixed(1),
        'A', rInner, rInner, 0, largeArc, 0, x4.toFixed(1), y4.toFixed(1),
        'Z'
      ].join(' ');
      parts.push('<path d="' + pathD + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.8"/>');

      var tx = cx + rMid * Math.cos(aMid), ty = cy + rMid * Math.sin(aMid);
      parts.push('<text x="' + tx.toFixed(1) + '" y="' + (ty - 4).toFixed(1) + '" text-anchor="middle" fill="var(--svg-muted)" font-size="10" font-weight="700">[' + i + ']</text>');
      parts.push('<text x="' + tx.toFixed(1) + '" y="' + (ty + 13).toFixed(1) + '" text-anchor="middle" fill="var(--svg-text)" font-size="13" font-weight="800" font-family="monospace">' + (hasVal ? esc(val) : '-') + '</text>');

      // Front / Rear pointer tags outside ring
      var isF = step.front === i;
      var isR = step.rear === i;
      if (isF || isR) {
        var rTag = rOuter + 24;
        var px = cx + rTag * Math.cos(aMid);
        var py = cy + rTag * Math.sin(aMid);
        var tagText = isF && isR ? 'F & R' : isF ? 'FRONT' : 'REAR';
        var tagColor = isF && isR ? 'var(--accent)' : isF ? 'var(--success)' : 'var(--warn)';
        parts.push('<rect x="' + (px - 24).toFixed(1) + '" y="' + (py - 10).toFixed(1) + '" width="48" height="20" rx="5" fill="var(--svg-label-bg)" stroke="' + tagColor + '" stroke-width="1.5"/>');
        parts.push('<text x="' + px.toFixed(1) + '" y="' + (py + 4).toFixed(1) + '" text-anchor="middle" fill="' + tagColor + '" font-size="10" font-weight="800">' + tagText + '</text>');
      }
    }

    // Center badge
    parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + (rInner - 6) + '" fill="var(--svg-node-bg)" stroke="var(--border-strong)" stroke-width="1.5"/>');
    var centerStatus = step.status === 'overflow' ? 'OVERFLOW' : step.status === 'underflow' ? 'UNDERFLOW' : step.front === -1 ? 'EMPTY' : step.count + ' / ' + size;
    var statusColor = step.status === 'overflow' || step.status === 'underflow' ? 'var(--danger)' : 'var(--accent)';
    parts.push('<text x="' + cx + '" y="' + (cy - 10) + '" text-anchor="middle" fill="' + statusColor + '" font-size="13" font-weight="800">' + centerStatus + '</text>');
    parts.push('<text x="' + cx + '" y="' + (cy + 9) + '" text-anchor="middle" fill="var(--svg-text)" font-size="11" font-weight="700">F=' + step.front + ' | R=' + step.rear + '</text>');
    parts.push('<text x="' + cx + '" y="' + (cy + 25) + '" text-anchor="middle" fill="var(--svg-muted)" font-size="10">Size ' + size + '</text>');
    parts.push('</svg>');
    return parts.join('');
  }

  function renderTreeSvg(step, mode) {
    var root = step.root;
    if (!root) {
      return '<svg viewBox="0 0 480 200" width="480" height="200" role="img" aria-label="Empty Tree"><rect x="130" y="70" width="220" height="54" rx="10" fill="var(--svg-node-bg)" stroke="var(--svg-node-stroke)" stroke-width="1.5"/><text x="240" y="102" text-anchor="middle" fill="var(--svg-muted)" font-size="13" font-weight="700">Empty Tree (Step 0)</text></svg>';
    }

    var coords = [];
    var inorderCount = 0;
    var maxDepth = 0;
    function assignPos(node, depth, parentId) {
      if (!node) return null;
      var leftId = assignPos(node.left, depth + 1, null);
      var myIdx = inorderCount++;
      if (depth > maxDepth) maxDepth = depth;
      var me = {
        id: coords.length,
        val: node.val,
        bf: node.bf,
        h: node.height,
        x: 42 + myIdx * 54,
        y: 44 + depth * 68,
        leftId: leftId,
        rightId: null
      };
      coords.push(me);
      me.rightId = assignPos(node.right, depth + 1, me.id);
      return me.id;
    }
    assignPos(root, 0, null);

    var width = Math.max(480, 84 + inorderCount * 54);
    var height = Math.max(220, 96 + maxDepth * 68);
    var parts = [];
    parts.push('<svg viewBox="0 0 ' + width + ' ' + height + '" width="' + width + '" height="' + height + '" role="img" aria-label="' + (mode === 'avl' ? 'AVL' : 'BST') + ' Tree Diagram">');

    // Edges first
    coords.forEach(function (n) {
      if (n.leftId !== null) {
        var lc = coords[n.leftId];
        parts.push('<line x1="' + n.x + '" y1="' + n.y + '" x2="' + lc.x + '" y2="' + lc.y + '" stroke="var(--svg-edge)" stroke-width="2"/>');
      }
      if (n.rightId !== null) {
        var rc = coords[n.rightId];
        parts.push('<line x1="' + n.x + '" y1="' + n.y + '" x2="' + rc.x + '" y2="' + rc.y + '" stroke="var(--svg-edge)" stroke-width="2"/>');
      }
    });

    // Nodes + BF badges
    coords.forEach(function (n) {
      var isUnbal = step.unbalancedVal === n.val;
      var isHigh = step.highlightVal === n.val;
      var isRot = step.rotationAt === n.val;
      var stroke = isUnbal ? 'var(--danger)' : isRot ? 'var(--warn)' : isHigh ? 'var(--accent)' : 'var(--svg-node-stroke)';
      var fill = isUnbal ? 'var(--danger-bg)' : isHigh ? 'var(--accent-bg)' : 'var(--svg-node-bg)';
      parts.push('<circle cx="' + n.x + '" cy="' + n.y + '" r="19" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (isUnbal || isHigh || isRot ? '2.8' : '1.8') + '"/>');
      parts.push('<text x="' + n.x + '" y="' + (n.y + 5) + '" text-anchor="middle" fill="var(--svg-text)" font-size="13" font-weight="800" font-family="monospace">' + n.val + '</text>');

      var bfTxt = n.bf > 0 ? '+' + n.bf : String(n.bf);
      var bfCol = Math.abs(n.bf) > 1 ? 'var(--danger)' : n.bf === 0 ? 'var(--success)' : 'var(--warn)';
      parts.push('<rect x="' + (n.x - 16) + '" y="' + (n.y - 34) + '" width="32" height="14" rx="4" fill="var(--svg-label-bg)" stroke="' + bfCol + '" stroke-width="1"/>');
      parts.push('<text x="' + n.x + '" y="' + (n.y - 24) + '" text-anchor="middle" fill="' + bfCol + '" font-size="9.5" font-weight="800">BF:' + bfTxt + '</text>');
    });

    parts.push('</svg>');
    return parts.join('');
  }

  function renderHashSvg(step, method, size) {
    if (method === 'chaining') {
      var maxChain = 1;
      step.table.forEach(function (b) { if (b.length > maxChain) maxChain = b.length; });
      var w = Math.max(460, 145 + maxChain * 86);
      var h = Math.max(220, 36 + size * 36);
      var parts = ['<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="Separate Chaining Hash Table">'];
      for (var i = 0; i < size; i++) {
        var y = 18 + i * 36;
        var isTarget = step.placedIdx === i;
        parts.push('<rect x="16" y="' + y + '" width="52" height="28" rx="6" fill="' + (isTarget ? 'var(--accent-bg)' : 'var(--svg-node-bg)') + '" stroke="' + (isTarget ? 'var(--accent)' : 'var(--svg-node-stroke)') + '" stroke-width="1.6"/>');
        parts.push('<text x="42" y="' + (y + 18) + '" text-anchor="middle" fill="var(--svg-text)" font-size="12" font-weight="800">[' + i + ']</text>');
        var chain = step.table[i];
        if (chain.length === 0) {
          parts.push('<line x1="68" y1="' + (y + 14) + '" x2="98" y2="' + (y + 14) + '" stroke="var(--svg-edge)" stroke-width="1.5"/>');
          parts.push('<text x="106" y="' + (y + 18) + '" fill="var(--svg-muted)" font-size="11" font-family="monospace">NULL</text>');
        } else {
          for (var c = 0; c < chain.length; c++) {
            var nx = 96 + c * 84;
            var prevX = c === 0 ? 68 : 96 + (c - 1) * 84 + 62;
            parts.push('<line x1="' + prevX + '" y1="' + (y + 14) + '" x2="' + nx + '" y2="' + (y + 14) + '" stroke="var(--accent)" stroke-width="1.6"/>');
            var isNew = isTarget && c === chain.length - 1 && step.key === chain[c];
            parts.push('<rect x="' + nx + '" y="' + (y + 2) + '" width="62" height="24" rx="5" fill="' + (isNew ? 'var(--success-bg)' : 'var(--svg-node-bg)') + '" stroke="' + (isNew ? 'var(--success)' : 'var(--svg-node-stroke)') + '" stroke-width="1.6"/>');
            parts.push('<text x="' + (nx + 31) + '" y="' + (y + 18) + '" text-anchor="middle" fill="var(--svg-text)" font-size="12" font-weight="700" font-family="monospace">' + chain[c] + '</text>');
          }
        }
      }
      parts.push('</svg>');
      return parts.join('');
    }

    // Open addressing horizontal bucket cells with probe arcs
    var cellW = Math.max(46, Math.min(68, Math.floor(460 / size)));
    var wOpen = Math.max(480, 40 + size * cellW);
    var hOpen = 210;
    var startX = Math.round((wOpen - size * cellW) / 2);
    var cellY = 108;
    var p = ['<svg viewBox="0 0 ' + wOpen + ' ' + hOpen + '" width="' + wOpen + '" height="' + hOpen + '" role="img" aria-label="Open Addressing Hash Table">'];

    if (step.key !== null) {
      p.push('<text x="' + (wOpen / 2) + '" y="24" text-anchor="middle" fill="var(--svg-text)" font-size="12" font-weight="700">Key: ' + step.key + ' | h1=' + step.h1 + (step.h2 !== null ? ' | h2=' + step.h2 : '') + ' | Probes: [' + step.probeSeq.join(' -> ') + ']</text>');
    } else {
      p.push('<text x="' + (wOpen / 2) + '" y="24" text-anchor="middle" fill="var(--svg-muted)" font-size="12" font-weight="700">Empty Hash Table (Slots 0 to ' + (size - 1) + ')</text>');
    }

    for (var s = 0; s < size; s++) {
      var x = startX + s * cellW;
      var val = step.table[s];
      var isPlaced = step.placedIdx === s;
      var isProbed = step.probeSeq && step.probeSeq.indexOf(s) !== -1 && !isPlaced;
      var fill = isPlaced ? 'var(--success-bg)' : isProbed ? 'var(--warn-bg)' : val !== null ? 'var(--accent-bg)' : 'var(--svg-node-bg)';
      var stroke = isPlaced ? 'var(--success)' : isProbed ? 'var(--warn)' : val !== null ? 'var(--accent)' : 'var(--svg-node-stroke)';

      p.push('<text x="' + (x + cellW / 2) + '" y="' + (cellY - 8) + '" text-anchor="middle" fill="var(--svg-muted)" font-size="11" font-weight="700">[' + s + ']</text>');
      p.push('<rect x="' + (x + 2) + '" y="' + cellY + '" width="' + (cellW - 4) + '" height="48" rx="6" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (isPlaced || isProbed ? '2.2' : '1.5') + '"/>');
      p.push('<text x="' + (x + cellW / 2) + '" y="' + (cellY + 29) + '" text-anchor="middle" fill="var(--svg-text)" font-size="13" font-weight="800" font-family="monospace">' + (val !== null ? val : '-') + '</text>');
    }

    // Draw probe arcs above cells
    if (step.probeSeq && step.probeSeq.length > 1) {
      for (var pi = 0; pi < step.probeSeq.length - 1; pi++) {
        var fromIdx = step.probeSeq[pi];
        var toIdx = step.probeSeq[pi + 1];
        var fx = startX + fromIdx * cellW + cellW / 2;
        var tx = startX + toIdx * cellW + cellW / 2;
        var midX = (fx + tx) / 2;
        var arcY = 44 + (pi % 3) * 10;
        p.push('<path d="M ' + fx + ' ' + (cellY - 22) + ' Q ' + midX + ' ' + arcY + ' ' + tx + ' ' + (cellY - 22) + '" fill="none" stroke="var(--warn)" stroke-width="1.8" stroke-dasharray="4 2"/>');
      }
    }

    p.push('</svg>');
    return p.join('');
  }

  function renderGraphBaseSvg(graph, opts) {
    var w = 530, h = 320;
    var parts = ['<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="Graph Visualization">'];
    if (graph.directed) {
      parts.push('<defs>');
      parts.push('<marker id="arrow-muted" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--svg-edge)"/></marker>');
      parts.push('<marker id="arrow-active" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--success)"/></marker>');
      parts.push('<marker id="arrow-warn" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="var(--warn)"/></marker>');
      parts.push('</defs>');
    }

    var nodeMap = {};
    graph.nodes.forEach(function (n) { nodeMap[n.id] = n; });

    graph.edges.forEach(function (e) {
      var a = nodeMap[e.from], b = nodeMap[e.to];
      if (!a || !b) return;
      var style = opts.getEdgeStyle ? opts.getEdgeStyle(e) : { color: 'var(--svg-edge)', width: 1.8, dash: '', marker: 'arrow-muted' };
      var dx = b.x - a.x;
      var dy = b.y - a.y;
      var len = Math.hypot(dx, dy) || 1;
      var x1 = a.x;
      var y1 = a.y;
      var x2 = graph.directed ? (b.x - (dx / len) * 20) : b.x;
      var y2 = graph.directed ? (b.y - (dy / len) * 20) : b.y;
      parts.push('<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + style.color + '" stroke-width="' + style.width + '"' + (style.dash ? ' stroke-dasharray="' + style.dash + '"' : '') + (graph.directed ? ' marker-end="url(#' + (style.marker || 'arrow-muted') + ')"' : '') + '/>');

      if (opts.showWeights && e.weight !== undefined) {
        var mx = (a.x + b.x) / 2;
        var my = (a.y + b.y) / 2;
        parts.push('<rect x="' + (mx - 11) + '" y="' + (my - 10) + '" width="22" height="18" rx="5" fill="var(--svg-label-bg)" stroke="' + style.color + '" stroke-width="1"/>');
        parts.push('<text x="' + mx + '" y="' + (my + 3) + '" text-anchor="middle" fill="var(--svg-text)" font-size="11" font-weight="800">' + e.weight + '</text>');
      }
    });

    graph.nodes.forEach(function (n) {
      var ns = opts.getNodeStyle ? opts.getNodeStyle(n) : { fill: 'var(--svg-node-bg)', stroke: 'var(--svg-node-stroke)', sub: '' };
      parts.push('<circle cx="' + n.x + '" cy="' + n.y + '" r="18" fill="' + ns.fill + '" stroke="' + ns.stroke + '" stroke-width="' + (ns.strokeWidth || 2) + '"/>');
      parts.push('<text x="' + n.x + '" y="' + (n.y + 5) + '" text-anchor="middle" fill="var(--svg-text)" font-size="13" font-weight="800">' + esc(n.id) + '</text>');
      if (ns.sub) {
        parts.push('<rect x="' + (n.x - 21) + '" y="' + (n.y + 20) + '" width="42" height="14" rx="4" fill="var(--svg-label-bg)" stroke="' + ns.stroke + '" stroke-width="1"/>');
        parts.push('<text x="' + n.x + '" y="' + (n.y + 30) + '" text-anchor="middle" fill="' + ns.stroke + '" font-size="9.5" font-weight="800">' + esc(ns.sub) + '</text>');
      }
    });

    parts.push('</svg>');
    return parts.join('');
  }

  function renderTraversalSvg(graph, step, algo) {
    var activeSet = step.treeEdges || step.activeEdges || [];
    return renderGraphBaseSvg(graph, {
      showWeights: graph.weighted,
      getEdgeStyle: function (e) {
        var fwd = e.from + '->' + e.to;
        var rev = e.to + '->' + e.from;
        var hit = activeSet.indexOf(fwd) !== -1 || (!graph.directed && activeSet.indexOf(rev) !== -1);
        return {
          color: hit ? 'var(--success)' : 'var(--svg-edge)',
          width: hit ? 2.8 : 1.7,
          marker: hit ? 'arrow-active' : 'arrow-muted'
        };
      },
      getNodeStyle: function (n) {
        var isCur = step.current === n.id;
        var inOrder = step.order && step.order.indexOf(n.id) !== -1;
        var inStruct = (step.queue && step.queue.indexOf(n.id) !== -1) || (step.stack && step.stack.indexOf(n.id) !== -1);
        var sub = algo === 'topo' && step.inDeg ? 'in:' + step.inDeg[n.id] : '';
        if (isCur) return { fill: 'var(--accent-bg)', stroke: 'var(--accent)', strokeWidth: 3, sub: sub };
        if (inOrder) return { fill: 'var(--success-bg)', stroke: 'var(--success)', strokeWidth: 2.3, sub: sub };
        if (inStruct) return { fill: 'var(--warn-bg)', stroke: 'var(--warn)', strokeWidth: 2.2, sub: sub };
        return { fill: 'var(--svg-node-bg)', stroke: 'var(--svg-node-stroke)', strokeWidth: 1.8, sub: sub };
      }
    });
  }

  function renderWeightedGraphSvg(graph, step, algo) {
    return renderGraphBaseSvg(graph, {
      showWeights: true,
      getEdgeStyle: function (e) {
        var k = edgeKey(e.from, e.to, graph.directed);
        if (algo === 'dijkstra') {
          var isRelaxed = step.relaxedEdges && step.relaxedEdges.indexOf(k) !== -1;
          var isTree = step.treeEdges && step.treeEdges.indexOf(k) !== -1;
          if (isRelaxed) return { color: 'var(--warn)', width: 3.2, marker: 'arrow-warn' };
          if (isTree) return { color: 'var(--success)', width: 3.2, marker: 'arrow-active' };
          return { color: 'var(--svg-edge)', width: 1.7, marker: 'arrow-muted' };
        }
        if (algo === 'kruskal') {
          var kUndir = edgeKey(e.from, e.to, graph.directed);
          if (step.inspectEdge === kUndir) {
            return {
              color: step.decision === 'accept' ? 'var(--success)' : 'var(--danger)',
              width: 3.4,
              dash: step.decision === 'reject' ? '5 3' : ''
            };
          }
          if (step.acceptedEdges && step.acceptedEdges.indexOf(kUndir) !== -1) {
            return { color: 'var(--success)', width: 3.0 };
          }
          if (step.rejectedEdges && step.rejectedEdges.indexOf(kUndir) !== -1) {
            return { color: 'var(--danger)', width: 1.4, dash: '4 3' };
          }
          return { color: 'var(--svg-edge)', width: 1.7 };
        }
        // Prim
        var kPrim = edgeKey(e.from, e.to, graph.directed);
        if (step.mstEdges && step.mstEdges.indexOf(kPrim) !== -1) {
          return { color: 'var(--success)', width: 3.2 };
        }
        if (step.frontierEdges && step.frontierEdges.indexOf(kPrim) !== -1) {
          return { color: 'var(--warn)', width: 2.4, dash: '4 2' };
        }
        return { color: 'var(--svg-edge)', width: 1.7 };
      },
      getNodeStyle: function (n) {
        var isPicked = step.picked === n.id;
        var isDone = algo === 'dijkstra'
          ? (step.visited && step.visited[n.id])
          : algo === 'prim'
            ? (step.inMST && step.inMST[n.id])
            : false;
        var sub = '';
        if (algo === 'dijkstra' && step.dist) {
          sub = step.dist[n.id] === Infinity ? 'd:INF' : 'd:' + step.dist[n.id];
        } else if (algo === 'prim' && step.key) {
          sub = step.key[n.id] === Infinity ? 'k:INF' : 'k:' + step.key[n.id];
        }
        if (isPicked) return { fill: 'var(--accent-bg)', stroke: 'var(--accent)', strokeWidth: 3, sub: sub };
        if (isDone) return { fill: 'var(--success-bg)', stroke: 'var(--success)', strokeWidth: 2.3, sub: sub };
        return { fill: 'var(--svg-node-bg)', stroke: 'var(--svg-node-stroke)', strokeWidth: 1.8, sub: sub };
      }
    });
  }

  /* =========================================================================
   * 9. VISUAL REVISION SHEETS DATA (UNITS 1 TO 5)
   * ========================================================================= */

  var VISUAL_SHEETS = [
    {
      unit: 1,
      title: 'Unit 1A: Pointers, Structs & Dynamic Memory Allocation',
      badges: ['U1', 'Pointers & DMA', 'High-Yield 8m / 12m'],
      svg: [
        '<svg viewBox="0 0 540 230" width="540" height="230" role="img" aria-label="Pointers and Heap DMA Architecture">',
        '<text x="110" y="22" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="800">STACK FRAME</text>',
        '<text x="395" y="22" text-anchor="middle" fill="#34d399" font-size="12" font-weight="800">HEAP MEMORY (DMA)</text>',
        '<line x1="255" y1="15" x2="255" y2="215" stroke="var(--border-strong)" stroke-width="1.5" stroke-dasharray="4 4"/>',
        '<rect x="28" y="38" width="165" height="44" rx="7" fill="var(--svg-node-bg)" stroke="#38bdf8" stroke-width="1.6"/>',
        '<text x="110" y="56" text-anchor="middle" fill="var(--svg-text)" font-size="11" font-weight="700">int x = 10; (0x100)</text>',
        '<text x="110" y="73" text-anchor="middle" fill="var(--svg-muted)" font-size="11" font-family="monospace">*p deref -> 10</text>',
        '<rect x="28" y="96" width="165" height="44" rx="7" fill="var(--svg-node-bg)" stroke="#38bdf8" stroke-width="1.6"/>',
        '<text x="110" y="114" text-anchor="middle" fill="var(--svg-text)" font-size="11" font-weight="700">int *p = &amp;x; (0x200)</text>',
        '<text x="110" y="131" text-anchor="middle" fill="#fbbf24" font-size="11" font-family="monospace">holds 0x100</text>',
        '<rect x="28" y="154" width="165" height="48" rx="7" fill="var(--svg-node-bg)" stroke="#38bdf8" stroke-width="1.6"/>',
        '<text x="110" y="172" text-anchor="middle" fill="var(--svg-text)" font-size="11" font-weight="700">struct Node *ptr</text>',
        '<text x="110" y="191" text-anchor="middle" fill="#34d399" font-size="11" font-family="monospace">ptr->data == (*ptr).data</text>',
        '<line x1="193" y1="178" x2="290" y2="95" stroke="#34d399" stroke-width="2" stroke-dasharray="3 2"/>',
        '<rect x="292" y="40" width="225" height="44" rx="7" fill="var(--svg-node-bg)" stroke="#34d399" stroke-width="1.6"/>',
        '<text x="404" y="58" text-anchor="middle" fill="#34d399" font-size="11" font-weight="800">malloc(n * sizeof(int))</text>',
        '<text x="404" y="74" text-anchor="middle" fill="var(--svg-muted)" font-size="10.5">1 block, GARBAGE values, returns void*</text>',
        '<rect x="292" y="96" width="225" height="44" rx="7" fill="var(--svg-node-bg)" stroke="#34d399" stroke-width="1.6"/>',
        '<text x="404" y="114" text-anchor="middle" fill="#34d399" font-size="11" font-weight="800">calloc(n, sizeof(int))</text>',
        '<text x="404" y="130" text-anchor="middle" fill="var(--svg-muted)" font-size="10.5">n blocks, ZERO-initialized, returns void*</text>',
        '<rect x="292" y="152" width="225" height="48" rx="7" fill="var(--svg-node-bg)" stroke="#fbbf24" stroke-width="1.6"/>',
        '<text x="404" y="170" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="800">realloc(ptr, newSz) &amp; free(ptr)</text>',
        '<text x="404" y="187" text-anchor="middle" fill="var(--svg-muted)" font-size="10.5">Resize block; set ptr = NULL after free()</text>',
        '</svg>'
      ].join(''),
      formulas: [
        'Header required for <code>malloc</code>, <code>calloc</code>, <code>realloc</code>, <code>free</code>: <code>&lt;stdlib.h&gt;</code>; return type is <code>void*</code>.',
        '2D Matrix DMA: allocate array of row pointers <code>int **M = (int**)malloc(r * sizeof(int*));</code> then loop <code>M[i] = (int*)malloc(c * sizeof(int));</code>.',
        'Self-referential struct must use a pointer <code>struct Node *next;</code> (not <code>struct Node next;</code>, which causes infinite size).'
      ],
      tips: [
        'MCQ trap: uninitialized pointer <code>struct student *s; s-&gt;c = "HELLO";</code> causes Segmentation Fault (must allocate via <code>malloc</code> first).',
        '32-bit pointer size <code>sizeof(p)</code> is always 4 bytes regardless of allocated size (<code>malloc(20)</code>).'
      ]
    },
    {
      unit: 1,
      title: 'Unit 1B: Asymptotic Notations & Complexity Growth',
      badges: ['U1', 'Big-O / Omega / Theta', '12m Favorite'],
      svg: [
        '<svg viewBox="0 0 540 225" width="540" height="225" role="img" aria-label="Asymptotic Growth Curves">',
        '<line x1="55" y1="190" x2="310" y2="190" stroke="var(--svg-edge)" stroke-width="1.8"/>',
        '<line x1="55" y1="190" x2="55" y2="22" stroke="var(--svg-edge)" stroke-width="1.8"/>',
        '<text x="180" y="210" text-anchor="middle" fill="var(--svg-muted)" font-size="11">Input size (n)</text>',
        '<text x="26" y="106" text-anchor="middle" fill="var(--svg-muted)" font-size="11" transform="rotate(-90 26 106)">Time T(n)</text>',
        '<path d="M 55 178 L 300 178" fill="none" stroke="#34d399" stroke-width="2"/>',
        '<text x="306" y="182" fill="#34d399" font-size="10.5" font-weight="700">O(1)</text>',
        '<path d="M 55 176 Q 140 152 300 144" fill="none" stroke="#38bdf8" stroke-width="2"/>',
        '<text x="306" y="148" fill="#38bdf8" font-size="10.5" font-weight="700">O(log n)</text>',
        '<path d="M 55 175 L 300 105" fill="none" stroke="#60a5fa" stroke-width="2"/>',
        '<text x="306" y="109" fill="#60a5fa" font-size="10.5" font-weight="700">O(n)</text>',
        '<path d="M 55 175 Q 190 120 280 56" fill="none" stroke="#fbbf24" stroke-width="2"/>',
        '<text x="285" y="58" fill="#fbbf24" font-size="10.5" font-weight="700">O(n log n)</text>',
        '<path d="M 55 175 Q 150 135 205 26" fill="none" stroke="#fb7185" stroke-width="2.2"/>',
        '<text x="210" y="32" fill="#fb7185" font-size="10.5" font-weight="700">O(n^2) / O(2^n)</text>',
        '<rect x="372" y="24" width="152" height="178" rx="9" fill="var(--svg-node-bg)" stroke="#38bdf8" stroke-width="1.5"/>',
        '<text x="448" y="45" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="800">ASYMPTOTIC BOUNDS</text>',
        '<text x="384" y="70" fill="var(--svg-text)" font-size="11" font-weight="700">Big-O (Upper):</text>',
        '<text x="384" y="86" fill="var(--svg-muted)" font-size="10.5">f(n) &lt;= c * g(n)  (Worst)</text>',
        '<text x="384" y="112" fill="var(--svg-text)" font-size="11" font-weight="700">Omega (Lower):</text>',
        '<text x="384" y="128" fill="var(--svg-muted)" font-size="10.5">f(n) &gt;= c * g(n)  (Best)</text>',
        '<text x="384" y="154" fill="var(--svg-text)" font-size="11" font-weight="700">Theta (Tight):</text>',
        '<text x="384" y="170" fill="var(--svg-muted)" font-size="10.5">c1*g &lt;= f &lt;= c2*g</text>',
        '<text x="384" y="191" fill="#fbbf24" font-size="10">Asymptotic = Worst case</text>',
        '</svg>'
      ].join(''),
      formulas: [
        'Growth hierarchy: \\(O(1) &lt; O(\\log n) &lt; O(n) &lt; O(n \\log n) &lt; O(n^2) &lt; O(n^3) &lt; O(2^n) &lt; O(n!)\\).',
        'Cubic proof template: \\(f(n) = 2n^3 + 3n + 6 \\le 2n^3 + 3n^3 + 6n^3 = 11n^3\\) for \\(n \\ge 1 \\implies c=11, n_0=1\\).',
        'Nested loop trap (Nov 2024 Q21a): outer \\(i: 0..n\\), middle \\(j: i..n\\), inner \\(k: 0..10\\) (constant 10) gives \\(\\Theta(n^2)\\), NOT \\(O(n^3)\\)!'
      ],
      tips: [
        'For Tabular Method answers: list every statement with Cost, Frequency, and Total = Cost * Freq, then sum and drop lower-order terms & constants.',
        'Matrix multiplication of two \\(n \\times n\\) matrices takes \\(O(n^3)\\) time and \\(O(n^2)\\) space.'
      ]
    },
    {
      unit: 2,
      title: 'Unit 2A: Singly, Doubly & Circular Linked Lists',
      badges: ['U2', 'SLL / DLL / CLL', 'Core Memory Diagrams'],
      svg: [
        '<svg viewBox="0 0 540 235" width="540" height="235" role="img" aria-label="Linked List Architectures">',
        '<text x="20" y="24" fill="#34d399" font-size="11.5" font-weight="800">SINGLY LINKED LIST (SLL)</text>',
        '<text x="20" y="54" fill="var(--accent)" font-size="11" font-weight="700">head</text>',
        '<line x1="52" y1="50" x2="80" y2="50" stroke="var(--accent)" stroke-width="1.8"/>',
        '<rect x="82" y="34" width="84" height="32" rx="6" fill="var(--svg-node-bg)" stroke="#34d399" stroke-width="1.6"/>',
        '<line x1="132" y1="34" x2="132" y2="66" stroke="#34d399" stroke-width="1.2"/>',
        '<text x="107" y="54" text-anchor="middle" fill="var(--svg-text)" font-size="11" font-weight="700">10</text>',
        '<text x="149" y="54" text-anchor="middle" fill="var(--svg-muted)" font-size="10">next</text>',
        '<line x1="166" y1="50" x2="205" y2="50" stroke="#34d399" stroke-width="1.8"/>',
        '<rect x="205" y="34" width="84" height="32" rx="6" fill="var(--svg-node-bg)" stroke="#34d399" stroke-width="1.6"/>',
        '<line x1="255" y1="34" x2="255" y2="66" stroke="#34d399" stroke-width="1.2"/>',
        '<text x="230" y="54" text-anchor="middle" fill="var(--svg-text)" font-size="11" font-weight="700">20</text>',
        '<text x="272" y="54" text-anchor="middle" fill="var(--svg-muted)" font-size="10">NULL</text>',
        '<text x="325" y="54" fill="var(--svg-muted)" font-size="11">Insert/Delete mod: 2 pointers</text>',

        '<text x="20" y="96" fill="#34d399" font-size="11.5" font-weight="800">DOUBLY LINKED LIST (DLL)</text>',
        '<text x="20" y="124" fill="var(--svg-muted)" font-size="10.5">NULL &lt;-</text>',
        '<rect x="74" y="104" width="112" height="34" rx="6" fill="var(--svg-node-bg)" stroke="#34d399" stroke-width="1.6"/>',
        '<line x1="110" y1="104" x2="110" y2="138" stroke="#34d399" stroke-width="1.2"/>',
        '<line x1="150" y1="104" x2="150" y2="138" stroke="#34d399" stroke-width="1.2"/>',
        '<text x="92" y="125" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">prev</text>',
        '<text x="130" y="125" text-anchor="middle" fill="var(--svg-text)" font-size="11" font-weight="700">10</text>',
        '<text x="168" y="125" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">next</text>',
        '<line x1="186" y1="115" x2="230" y2="115" stroke="#34d399" stroke-width="1.5"/>',
        '<line x1="230" y1="127" x2="186" y2="127" stroke="#fbbf24" stroke-width="1.5"/>',
        '<rect x="230" y="104" width="112" height="34" rx="6" fill="var(--svg-node-bg)" stroke="#34d399" stroke-width="1.6"/>',
        '<line x1="266" y1="104" x2="266" y2="138" stroke="#34d399" stroke-width="1.2"/>',
        '<line x1="306" y1="104" x2="306" y2="138" stroke="#34d399" stroke-width="1.2"/>',
        '<text x="248" y="125" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">prev</text>',
        '<text x="286" y="125" text-anchor="middle" fill="var(--svg-text)" font-size="11" font-weight="700">20</text>',
        '<text x="324" y="125" text-anchor="middle" fill="var(--svg-muted)" font-size="9.5">NULL</text>',
        '<text x="360" y="125" fill="var(--svg-muted)" font-size="11">Insert/Del mod: 4 pointers</text>',

        '<text x="20" y="166" fill="#34d399" font-size="11.5" font-weight="800">CIRCULAR LINKED LIST (CLL)</text>',
        '<rect x="74" y="176" width="82" height="32" rx="6" fill="var(--svg-node-bg)" stroke="#34d399" stroke-width="1.6"/>',
        '<text x="115" y="196" text-anchor="middle" fill="var(--svg-text)" font-size="11" font-weight="700">A | next</text>',
        '<line x1="156" y1="192" x2="200" y2="192" stroke="#34d399" stroke-width="1.8"/>',
        '<rect x="200" y="176" width="82" height="32" rx="6" fill="var(--svg-node-bg)" stroke="#34d399" stroke-width="1.6"/>',
        '<text x="241" y="196" text-anchor="middle" fill="var(--svg-text)" font-size="11" font-weight="700">B | next</text>',
        '<path d="M 282 192 L 312 192 L 312 222 L 58 222 L 58 192 L 74 192" fill="none" stroke="#38bdf8" stroke-width="1.8"/>',
        '<text x="330" y="196" fill="var(--svg-muted)" font-size="11">last-&gt;next == head (no NULL)</text>',
        '</svg>'
      ].join(''),
      formulas: [
        'SLL vs Array: Insert at front SLL = \\(O(1)\\), Array = \\(O(n)\\) (shifts). Random access Array = \\(O(1)\\), SLL = \\(O(n)\\).',
        'SLL reverse: \\(O(n)\\) time, \\(O(1)\\) space using <code>prev, curr, next</code>.',
        'DLL deletion of given node pointer: update <code>node-&gt;prev-&gt;next = node-&gt;next;</code> and <code>node-&gt;next-&gt;prev = node-&gt;prev;</code> in \\(O(1)\\)!'
      ],
      tips: [
        'CLL with ONLY a <code>head</code> pointer: insert/delete at beginning or end takes \\(O(n)\\) (must traverse to tail); with a <code>tail</code> pointer, both take \\(O(1)\\).',
        'Always verify order when wiring new node: connect new node pointers FIRST before breaking existing <code>head</code> or <code>prev-&gt;next</code> link!'
      ]
    },
    {
      unit: 2,
      title: 'Unit 2B: Polynomial LL, Sparse Matrix & Josephus Problem',
      badges: ['U2', 'Polynomial / Sparse / Josephus', '15m Part C'],
      svg: [
        '<svg viewBox="0 0 540 225" width="540" height="225" role="img" aria-label="Polynomial Linked List and Sparse Matrix">',
        '<text x="20" y="22" fill="#34d399" font-size="11.5" font-weight="800">POLYNOMIAL NODE: 5x^3 + 2x + 7</text>',
        '<rect x="20" y="34" width="126" height="36" rx="6" fill="var(--svg-node-bg)" stroke="#34d399" stroke-width="1.6"/>',
        '<line x1="60" y1="34" x2="60" y2="70" stroke="#34d399" stroke-width="1.1"/>',
        '<line x1="100" y1="34" x2="100" y2="70" stroke="#34d399" stroke-width="1.1"/>',
        '<text x="40" y="56" text-anchor="middle" fill="var(--svg-text)" font-size="11" font-weight="700">5</text>',
        '<text x="80" y="56" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">3</text>',
        '<text x="123" y="56" text-anchor="middle" fill="var(--svg-muted)" font-size="10">next</text>',
        '<line x1="146" y1="52" x2="176" y2="52" stroke="#34d399" stroke-width="1.8"/>',
        '<rect x="176" y="34" width="126" height="36" rx="6" fill="var(--svg-node-bg)" stroke="#34d399" stroke-width="1.6"/>',
        '<line x1="216" y1="34" x2="216" y2="70" stroke="#34d399" stroke-width="1.1"/>',
        '<line x1="256" y1="34" x2="256" y2="70" stroke="#34d399" stroke-width="1.1"/>',
        '<text x="196" y="56" text-anchor="middle" fill="var(--svg-text)" font-size="11" font-weight="700">2</text>',
        '<text x="236" y="56" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">1</text>',
        '<text x="279" y="56" text-anchor="middle" fill="var(--svg-muted)" font-size="10">next</text>',
        '<line x1="302" y1="52" x2="332" y2="52" stroke="#34d399" stroke-width="1.8"/>',
        '<rect x="332" y="34" width="126" height="36" rx="6" fill="var(--svg-node-bg)" stroke="#34d399" stroke-width="1.6"/>',
        '<line x1="372" y1="34" x2="372" y2="70" stroke="#34d399" stroke-width="1.1"/>',
        '<line x1="412" y1="34" x2="412" y2="70" stroke="#34d399" stroke-width="1.1"/>',
        '<text x="352" y="56" text-anchor="middle" fill="var(--svg-text)" font-size="11" font-weight="700">7</text>',
        '<text x="392" y="56" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">0</text>',
        '<text x="435" y="56" text-anchor="middle" fill="var(--svg-muted)" font-size="10">NULL</text>',

        '<text x="20" y="102" fill="#38bdf8" font-size="11.5" font-weight="800">SPARSE MATRIX (3-TUPLE &amp; RULE)</text>',
        '<rect x="20" y="114" width="245" height="92" rx="8" fill="var(--svg-node-bg)" stroke="#38bdf8" stroke-width="1.5"/>',
        '<text x="142" y="135" text-anchor="middle" fill="var(--svg-text)" font-size="11" font-weight="700">Row | Col | Non-Zero Val</text>',
        '<text x="142" y="155" text-anchor="middle" fill="var(--svg-muted)" font-size="11" font-family="monospace">[rows=4, cols=4, nnz=2]</text>',
        '<text x="142" y="174" text-anchor="middle" fill="var(--svg-muted)" font-size="11" font-family="monospace">(0,0,1)  (3,2,9)</text>',
        '<text x="142" y="195" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="700">Sparse iff Zeros &gt; (m * n) / 2</text>',

        '<rect x="285" y="114" width="235" height="92" rx="8" fill="var(--svg-node-bg)" stroke="#fbbf24" stroke-width="1.5"/>',
        '<text x="402" y="135" text-anchor="middle" fill="#fbbf24" font-size="11.5" font-weight="800">JOSEPHUS PROBLEM (CLL)</text>',
        '<text x="402" y="156" text-anchor="middle" fill="var(--svg-text)" font-size="11">n people, eliminate every k-th</text>',
        '<text x="402" y="176" text-anchor="middle" fill="var(--svg-muted)" font-size="11" font-family="monospace">J(n,k) = (J(n-1,k) + k) % n</text>',
        '<text x="402" y="196" text-anchor="middle" fill="#34d399" font-size="10.5">n=7, k=3 -&gt; 3,6,2,7,5,1 (surv: 4)</text>',
        '</svg>'
      ].join(''),
      formulas: [
        'Polynomial addition (descending exponents): if <code>p1-&gt;exp == p2-&gt;exp</code> add coeffs (append if sum != 0); else copy larger exponent; finally append leftover terms.',
        'Sparse matrix saves space by storing only non-zero elements when <code>total_zeros &gt; (m * n) / 2</code>.',
        'Minimum-shift array insert (May 2024 / Jul 2024 Q22a): compare nearest free gap left vs right of <code>pos</code> and shift the shorter side!'
      ],
      tips: [
        'Nov 2025 Q26 (15m): Always include the trailing <code>while(p1 != NULL)</code> and <code>while(p2 != NULL)</code> loops for mismatched exponents!',
        'In Josephus CLL simulation: keep <code>prev</code> trailing <code>curr</code> by 1 step so deletion is \\(O(1)\\) per step.'
      ]
    },
    {
      unit: 3,
      title: 'Unit 3A: Stack, Expressions & Tower of Hanoi',
      badges: ['U3', 'Stack / Infix / Hanoi', 'Very Important'],
      svg: [
        '<svg viewBox="0 0 540 225" width="540" height="225" role="img" aria-label="Stack and Operator Precedence">',
        '<text x="115" y="22" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="800">ARRAY STACK (LIFO)</text>',
        '<path d="M 60 36 L 60 194 L 170 194 L 170 36" fill="none" stroke="#fbbf24" stroke-width="2.2"/>',
        '<rect x="68" y="156" width="94" height="30" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-node-stroke)" stroke-width="1.4"/>',
        '<text x="115" y="175" text-anchor="middle" fill="var(--svg-text)" font-size="11">idx 0: A</text>',
        '<rect x="68" y="120" width="94" height="30" rx="5" fill="var(--svg-node-bg)" stroke="var(--svg-node-stroke)" stroke-width="1.4"/>',
        '<text x="115" y="139" text-anchor="middle" fill="var(--svg-text)" font-size="11">idx 1: B</text>',
        '<rect x="68" y="84" width="94" height="30" rx="5" fill="var(--accent-bg)" stroke="var(--accent)" stroke-width="1.8"/>',
        '<text x="115" y="103" text-anchor="middle" fill="var(--svg-text)" font-size="11" font-weight="700">idx 2: C</text>',
        '<text x="180" y="103" fill="var(--accent)" font-size="11" font-weight="800">&lt;- top</text>',
        '<text x="115" y="214" text-anchor="middle" fill="var(--svg-muted)" font-size="10.5">Empty: top==-1 | Full: top==MAX-1</text>',

        '<rect x="242" y="20" width="280" height="190" rx="10" fill="var(--svg-node-bg)" stroke="#fbbf24" stroke-width="1.5"/>',
        '<text x="382" y="42" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="800">OPERATOR PRECEDENCE TABLE</text>',
        '<text x="260" y="68" fill="var(--svg-text)" font-size="11.5" font-weight="700">1. Parentheses ( )   | Highest</text>',
        '<text x="260" y="92" fill="#fb7185" font-size="11.5" font-weight="700">2. Power ^           | Right-to-Left!</text>',
        '<text x="260" y="116" fill="#38bdf8" font-size="11.5" font-weight="700">3. Mul / Div * / %   | Left-to-Right</text>',
        '<text x="260" y="140" fill="#34d399" font-size="11.5" font-weight="700">4. Add / Sub + -     | Left-to-Right</text>',
        '<line x1="258" y1="154" x2="506" y2="154" stroke="var(--border)" stroke-width="1"/>',
        '<text x="260" y="175" fill="var(--svg-muted)" font-size="11">Postfix Eval: pop b, then a -&gt; push (a op b)</text>',
        '<text x="260" y="195" fill="var(--svg-muted)" font-size="11">Tower of Hanoi (n disks): 2^n - 1 moves</text>',
        '</svg>'
      ].join(''),
      formulas: [
        'Push / Pop / Peek time complexity = \\(O(1)\\) (both Array and Linked List stack).',
        'Tower of Hanoi recurrence: \\(T(n) = 2T(n-1) + 1 \\implies 2^n - 1\\) moves (for \\(n=4\\), \\(2^4 - 1 = 15\\) moves).',
        'Prefix conversion trick: reverse infix (swap <code>(</code> and <code>)</code>), convert to postfix (with reversed associativity for equal precedence), then reverse output.'
      ],
      tips: [
        'Never swap operand order in subtraction or division during Postfix Evaluation: first popped element is ALWAYS the RIGHT operand (<code>op2</code>), second popped is LEFT (<code>op1</code>)!',
        'In Prefix evaluation, scan from RIGHT to LEFT, so first popped is <code>op1</code> and second popped is <code>op2</code>.'
      ]
    },
    {
      unit: 3,
      title: 'Unit 3B: Circular Queue, Deque & Priority Queue',
      badges: ['U3', 'Circular Queue / Deque / PQ', '8m / 15m'],
      svg: [
        '<svg viewBox="0 0 540 225" width="540" height="225" role="img" aria-label="Circular Queue and Priority Queue">',
        '<text x="145" y="22" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="800">CIRCULAR QUEUE WRAP-AROUND</text>',
        '<circle cx="145" cy="118" r="68" fill="none" stroke="#fbbf24" stroke-width="12" stroke-dasharray="48 6"/>',
        '<circle cx="145" cy="118" r="44" fill="var(--svg-node-bg)" stroke="var(--border-strong)" stroke-width="1.5"/>',
        '<text x="145" y="113" text-anchor="middle" fill="#34d399" font-size="11" font-weight="800">FRONT</text>',
        '<text x="145" y="129" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="800">REAR</text>',
        '<text x="145" y="208" text-anchor="middle" fill="var(--svg-muted)" font-size="10.5">Full: (rear + 1) % MAX == front</text>',

        '<rect x="268" y="20" width="254" height="188" rx="10" fill="var(--svg-node-bg)" stroke="#fbbf24" stroke-width="1.5"/>',
        '<text x="395" y="42" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="800">QUEUE VARIANTS SUMMARY</text>',
        '<text x="282" y="68" fill="var(--svg-text)" font-size="11" font-weight="700">1. Linear Queue (FIFO):</text>',
        '<text x="282" y="84" fill="var(--svg-muted)" font-size="10.5">Full when rear == MAX - 1 (wasted front!)</text>',
        '<text x="282" y="108" fill="var(--svg-text)" font-size="11" font-weight="700">2. Circular Queue:</text>',
        '<text x="282" y="124" fill="var(--svg-muted)" font-size="10.5">next = (idx + 1) % MAX; solves wasted slots</text>',
        '<text x="282" y="148" fill="var(--svg-text)" font-size="11" font-weight="700">3. Deque (Double-Ended):</text>',
        '<text x="282" y="164" fill="var(--svg-muted)" font-size="10.5">Input-restricted or Output-restricted ends</text>',
        '<text x="282" y="188" fill="var(--svg-text)" font-size="11" font-weight="700">4. Priority Queue (Heap):</text>',
        '<text x="282" y="202" fill="var(--svg-muted)" font-size="10.5">Max-Heap/Min-Heap O(log n) or sorted LL</text>',
        '</svg>'
      ].join(''),
      formulas: [
        'Circular Queue Enqueue: if <code>front == -1</code> set <code>front = rear = 0</code>; else <code>rear = (rear + 1) % MAX</code>.',
        'Circular Queue Dequeue: if <code>front == rear</code> reset <code>front = rear = -1</code>; else <code>front = (front + 1) % MAX</code>.',
        '0-indexed Binary Heap formulas: <code>parent = floor((i-1)/2)</code>, <code>left = 2i + 1</code>, <code>right = 2i + 2</code>.'
      ],
      tips: [
        'Queue using two stacks OR Stack using two queues (Jul 2023 Q12): minimum 2 queues needed to implement a stack.',
        'When dequeuing the LAST item (<code>front == rear</code>), reset both to <code>-1</code>!'
      ]
    },
    {
      unit: 4,
      title: 'Unit 4A: Binary Trees, BST & AVL Rotations',
      badges: ['U4', 'Traversals / BST / AVL', '8m / 15m Core'],
      svg: [
        '<svg viewBox="0 0 540 230" width="540" height="230" role="img" aria-label="AVL Tree Rotations">',
        '<text x="270" y="20" text-anchor="middle" fill="#fb7185" font-size="12" font-weight="800">AVL IMBALANCE CASES (BF = h(L) - h(R) must be in {-1, 0, +1})</text>',

        '<rect x="16" y="34" width="122" height="175" rx="8" fill="var(--svg-node-bg)" stroke="#38bdf8" stroke-width="1.5"/>',
        '<text x="77" y="54" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="800">LL -&gt; Right Rot</text>',
        '<circle cx="96" cy="80" r="12" fill="var(--danger-bg)" stroke="#fb7185" stroke-width="1.6"/><text x="96" y="84" text-anchor="middle" fill="var(--svg-text)" font-size="10">30</text>',
        '<circle cx="72" cy="116" r="12" fill="var(--svg-node-bg)" stroke="#38bdf8" stroke-width="1.5"/><text x="72" y="120" text-anchor="middle" fill="var(--svg-text)" font-size="10">20</text>',
        '<circle cx="48" cy="152" r="12" fill="var(--svg-node-bg)" stroke="#38bdf8" stroke-width="1.5"/><text x="48" y="156" text-anchor="middle" fill="var(--svg-text)" font-size="10">10</text>',
        '<line x1="88" y1="90" x2="80" y2="106" stroke="var(--svg-edge)" stroke-width="1.5"/>',
        '<line x1="64" y1="126" x2="56" y2="142" stroke="var(--svg-edge)" stroke-width="1.5"/>',
        '<text x="77" y="192" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="700">20(10, 30)</text>',

        '<rect x="145" y="34" width="122" height="175" rx="8" fill="var(--svg-node-bg)" stroke="#34d399" stroke-width="1.5"/>',
        '<text x="206" y="54" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="800">RR -&gt; Left Rot</text>',
        '<circle cx="182" cy="80" r="12" fill="var(--danger-bg)" stroke="#fb7185" stroke-width="1.6"/><text x="182" y="84" text-anchor="middle" fill="var(--svg-text)" font-size="10">10</text>',
        '<circle cx="206" cy="116" r="12" fill="var(--svg-node-bg)" stroke="#34d399" stroke-width="1.5"/><text x="206" y="120" text-anchor="middle" fill="var(--svg-text)" font-size="10">20</text>',
        '<circle cx="230" cy="152" r="12" fill="var(--svg-node-bg)" stroke="#34d399" stroke-width="1.5"/><text x="230" y="156" text-anchor="middle" fill="var(--svg-text)" font-size="10">30</text>',
        '<line x1="190" y1="90" x2="198" y2="106" stroke="var(--svg-edge)" stroke-width="1.5"/>',
        '<line x1="214" y1="126" x2="222" y2="142" stroke="var(--svg-edge)" stroke-width="1.5"/>',
        '<text x="206" y="192" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="700">20(10, 30)</text>',

        '<rect x="274" y="34" width="122" height="175" rx="8" fill="var(--svg-node-bg)" stroke="#fbbf24" stroke-width="1.5"/>',
        '<text x="335" y="54" text-anchor="middle" fill="#fbbf24" font-size="11.5" font-weight="800">LR -&gt; L then R</text>',
        '<circle cx="354" cy="80" r="12" fill="var(--danger-bg)" stroke="#fb7185" stroke-width="1.6"/><text x="354" y="84" text-anchor="middle" fill="var(--svg-text)" font-size="10">30</text>',
        '<circle cx="318" cy="116" r="12" fill="var(--svg-node-bg)" stroke="#fbbf24" stroke-width="1.5"/><text x="318" y="120" text-anchor="middle" fill="var(--svg-text)" font-size="10">10</text>',
        '<circle cx="344" cy="152" r="12" fill="var(--svg-node-bg)" stroke="#fbbf24" stroke-width="1.5"/><text x="344" y="156" text-anchor="middle" fill="var(--svg-text)" font-size="10">20</text>',
        '<line x1="345" y1="89" x2="327" y2="107" stroke="var(--svg-edge)" stroke-width="1.5"/>',
        '<line x1="326" y1="125" x2="337" y2="143" stroke="var(--svg-edge)" stroke-width="1.5"/>',
        '<text x="335" y="192" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="700">20(10, 30)</text>',

        '<rect x="403" y="34" width="122" height="175" rx="8" fill="var(--svg-node-bg)" stroke="#fb7185" stroke-width="1.5"/>',
        '<text x="464" y="54" text-anchor="middle" fill="#fb7185" font-size="11.5" font-weight="800">RL -&gt; R then L</text>',
        '<circle cx="444" cy="80" r="12" fill="var(--danger-bg)" stroke="#fb7185" stroke-width="1.6"/><text x="444" y="84" text-anchor="middle" fill="var(--svg-text)" font-size="10">10</text>',
        '<circle cx="480" cy="116" r="12" fill="var(--svg-node-bg)" stroke="#fb7185" stroke-width="1.5"/><text x="480" y="120" text-anchor="middle" fill="var(--svg-text)" font-size="10">30</text>',
        '<circle cx="454" cy="152" r="12" fill="var(--svg-node-bg)" stroke="#fb7185" stroke-width="1.5"/><text x="454" y="156" text-anchor="middle" fill="var(--svg-text)" font-size="10">20</text>',
        '<line x1="453" y1="89" x2="471" y2="107" stroke="var(--svg-edge)" stroke-width="1.5"/>',
        '<line x1="472" y1="125" x2="461" y2="143" stroke="var(--svg-edge)" stroke-width="1.5"/>',
        '<text x="464" y="192" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="700">20(10, 30)</text>',
        '</svg>'
      ].join(''),
      formulas: [
        'Binary tree max nodes at level \\(L\\) (root = level 1): \\(2^{L-1}\\); total max nodes for height \\(h\\) (root=1): \\(2^h - 1\\).',
        'Full binary tree with \\(n\\) leaves has exactly \\(2n - 1\\) total nodes (Jul 2025 18JA3 Q13).',
        'AVL max height with 7 nodes: 3 edges (height=3) or 4 levels; RB-Tree max height \\(\\le 2 \\log_2(n+1)\\).'
      ],
      tips: [
        'BST Inorder traversal ALWAYS prints keys in strictly ascending order.',
        'Reconstruct tree from Preorder + Inorder: Preorder[0] is root; find it in Inorder to split left vs right subtrees!'
      ]
    },
    {
      unit: 4,
      title: 'Unit 4B: Hashing, Collision Resolution & Rehashing',
      badges: ['U4', 'Hashing / Probing / Chaining', '15m Part C'],
      svg: [
        '<svg viewBox="0 0 540 220" width="540" height="220" role="img" aria-label="Collision Resolution Comparison">',
        '<rect x="18" y="18" width="248" height="184" rx="9" fill="var(--svg-node-bg)" stroke="#fb7185" stroke-width="1.5"/>',
        '<text x="142" y="40" text-anchor="middle" fill="#fb7185" font-size="12" font-weight="800">OPEN HASHING (CHAINING)</text>',
        '<text x="34" y="68" fill="var(--svg-text)" font-size="11" font-family="monospace">[0] -&gt; 10 -&gt; 20 -&gt; NULL</text>',
        '<text x="34" y="92" fill="var(--svg-text)" font-size="11" font-family="monospace">[1] -&gt; 11 -&gt; NULL</text>',
        '<text x="34" y="116" fill="var(--svg-text)" font-size="11" font-family="monospace">[2] -&gt; NULL</text>',
        '<text x="34" y="142" fill="#34d399" font-size="10.5" font-weight="700">+ Never fills table (alpha &gt; 1 OK)</text>',
        '<text x="34" y="162" fill="var(--svg-muted)" font-size="10.5">- Extra pointer memory per node</text>',
        '<text x="34" y="182" fill="var(--svg-muted)" font-size="10.5">- Worst-case O(n) if 1 long chain</text>',

        '<rect x="278" y="18" width="244" height="184" rx="9" fill="var(--svg-node-bg)" stroke="#38bdf8" stroke-width="1.5"/>',
        '<text x="400" y="40" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="800">CLOSED HASHING (OPEN ADDR.)</text>',
        '<text x="292" y="68" fill="var(--svg-text)" font-size="11" font-weight="700">Linear: (h(k) + i) % m</text>',
        '<text x="292" y="84" fill="var(--svg-muted)" font-size="10.5">Causes Primary Clustering</text>',
        '<text x="292" y="110" fill="var(--svg-text)" font-size="11" font-weight="700">Quadratic: (h(k) + i^2) % m</text>',
        '<text x="292" y="126" fill="var(--svg-muted)" font-size="10.5">Removes primary; Secondary clustering</text>',
        '<text x="292" y="152" fill="var(--svg-text)" font-size="11" font-weight="700">Double: (h1(k) + i*h2(k)) % m</text>',
        '<text x="292" y="168" fill="#34d399" font-size="10.5">Best distribution; h2(k) = R - (k % R)</text>',
        '<text x="292" y="190" fill="#fbbf24" font-size="10.5">Rehash when load factor alpha &gt;= 0.75</text>',
        '</svg>'
      ].join(''),
      formulas: [
        'Load Factor: \\(\\alpha = n / m\\) (keys inserted divided by table size). Average lookup \\(O(1)\\).',
        'Rehashing rule (Jul 2024 Q27i): When \\(\\alpha &gt; 0.7\\) to \\(0.75\\), pick new table size \\(m\' = \\text{next prime} \\ge 2m\\) and re-insert all existing keys under \\(k \\bmod m\'\\).',
        'Double hashing requirement: \\(h_2(k)\\) must NEVER evaluate to 0 and should be coprime to \\(m\\).'
      ],
      tips: [
        'Notice SRM uses 2 hashing terms: "Open hashing" = Separate Chaining; "Open addressing / Closed hashing" = Linear, Quadratic, Double Hashing!',
        'Watch out on Casio fx-991MS: verify modulo with <code>k - m * Int(k / m)</code>.'
      ]
    },
    {
      unit: 5,
      title: 'Unit 5A: Graphs, BFS, DFS & Topological Sort',
      badges: ['U5', 'Adj Matrix / BFS / DFS / Topo', '8m / 15m'],
      svg: [
        '<svg viewBox="0 0 540 220" width="540" height="220" role="img" aria-label="BFS DFS and Topological Sort">',
        '<rect x="16" y="18" width="164" height="184" rx="9" fill="var(--svg-node-bg)" stroke="#60a5fa" stroke-width="1.5"/>',
        '<text x="98" y="40" text-anchor="middle" fill="#60a5fa" font-size="12" font-weight="800">BFS (QUEUE - FIFO)</text>',
        '<text x="28" y="66" fill="var(--svg-text)" font-size="11">Level-by-level scan</text>',
        '<text x="28" y="88" fill="#34d399" font-size="11" font-weight="700">Shortest path (unwt)</text>',
        '<text x="28" y="112" fill="var(--svg-muted)" font-size="10.5">Adj List: O(V + E)</text>',
        '<text x="28" y="130" fill="var(--svg-muted)" font-size="10.5">Adj Matrix: O(V^2)</text>',
        '<text x="28" y="156" fill="var(--svg-muted)" font-size="10.5">App: Social network</text>',
        '<text x="28" y="174" fill="var(--svg-muted)" font-size="10.5">friendship hops</text>',

        '<rect x="188" y="18" width="164" height="184" rx="9" fill="var(--svg-node-bg)" stroke="#38bdf8" stroke-width="1.5"/>',
        '<text x="270" y="40" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="800">DFS (STACK / REC)</text>',
        '<text x="200" y="66" fill="var(--svg-text)" font-size="11">Deep + Backtrack</text>',
        '<text x="200" y="88" fill="#fbbf24" font-size="11" font-weight="700">Cycle &amp; Path finding</text>',
        '<text x="200" y="112" fill="var(--svg-muted)" font-size="10.5">Back edge (u-&gt;anc v)</text>',
        '<text x="200" y="130" fill="var(--svg-muted)" font-size="10.5">proves cycle exists</text>',
        '<text x="200" y="156" fill="var(--svg-muted)" font-size="10.5">Time: O(V+E) List /</text>',
        '<text x="200" y="174" fill="var(--svg-muted)" font-size="10.5">O(V^2) Adj Matrix</text>',

        '<rect x="360" y="18" width="164" height="184" rx="9" fill="var(--svg-node-bg)" stroke="#34d399" stroke-width="1.5"/>',
        '<text x="442" y="40" text-anchor="middle" fill="#34d399" font-size="12" font-weight="800">TOPOLOGICAL SORT</text>',
        '<text x="372" y="66" fill="var(--svg-text)" font-size="11">ONLY on DAGs!</text>',
        '<text x="372" y="88" fill="#34d399" font-size="11" font-weight="700">Start: indegree == 0</text>',
        '<text x="372" y="112" fill="var(--svg-muted)" font-size="10.5">Repeat: pick v(in=0),</text>',
        '<text x="372" y="130" fill="var(--svg-muted)" font-size="10.5">remove out-edges</text>',
        '<text x="372" y="156" fill="var(--svg-muted)" font-size="10.5">Linear ordering; can</text>',
        '<text x="372" y="174" fill="var(--svg-muted)" font-size="10.5">have multiple orders</text>',
        '</svg>'
      ].join(''),
      formulas: [
        'Directed Adjacency Matrix: <code>row sum = out-degree</code>, <code>column sum = in-degree</code>.',
        'Complete undirected graph with \\(n\\) vertices has \\(\\frac{n(n-1)}{2}\\) edges; complete directed has \\(n(n-1)\\).',
        'Undirected graph Handshaking Lemma: sum of degrees \\(= 2|E|\\) (always even), and count of odd-degree vertices is always even.'
      ],
      tips: [
        'Zeros in Adjacency Matrix of graph with \\(V\\) vertices and \\(E\\) undirected edges = \\(V^2 - 2E\\) (May 2023 Q18 / May 2024 Q17: 4 nodes, 3 edges -> \\(16 - 6 = 10\\) zeros!).',
        'Topological Sort MCQ check: for every directed edge \\(u \\to v\\), \\(u\\) must appear BEFORE \\(v\\) in the sequence.'
      ]
    },
    {
      unit: 5,
      title: 'Unit 5B: MST (Prim & Kruskal) & Dijkstra Shortest Path',
      badges: ['U5', 'Prim / Kruskal / Dijkstra', '15m Guaranteed'],
      svg: [
        '<svg viewBox="0 0 540 220" width="540" height="220" role="img" aria-label="Prim Kruskal Dijkstra Comparison">',
        '<rect x="16" y="18" width="164" height="184" rx="9" fill="var(--svg-node-bg)" stroke="#34d399" stroke-width="1.5"/>',
        '<text x="98" y="40" text-anchor="middle" fill="#34d399" font-size="12" font-weight="800">KRUSKAL MST</text>',
        '<text x="28" y="66" fill="var(--svg-text)" font-size="11">1. Sort ALL edges</text>',
        '<text x="28" y="88" fill="#34d399" font-size="11" font-weight="700">DS: Union-Find (DSU)</text>',
        '<text x="28" y="112" fill="var(--svg-muted)" font-size="10.5">Pick smallest edge</text>',
        '<text x="28" y="130" fill="var(--svg-muted)" font-size="10.5">that makes NO cycle</text>',
        '<text x="28" y="156" fill="var(--svg-muted)" font-size="10.5">Stops at V - 1 edges</text>',
        '<text x="28" y="176" fill="#fbbf24" font-size="10.5">Time: O(E log E)</text>',

        '<rect x="188" y="18" width="164" height="184" rx="9" fill="var(--svg-node-bg)" stroke="#60a5fa" stroke-width="1.5"/>',
        '<text x="270" y="40" text-anchor="middle" fill="#60a5fa" font-size="12" font-weight="800">PRIM MST</text>',
        '<text x="200" y="66" fill="var(--svg-text)" font-size="11">1. Grow from 1 root</text>',
        '<text x="200" y="88" fill="#60a5fa" font-size="11" font-weight="700">DS: Min-Heap / Priority</text>',
        '<text x="200" y="112" fill="var(--svg-muted)" font-size="10.5">Pick min edge leaving</text>',
        '<text x="200" y="130" fill="var(--svg-muted)" font-size="10.5">current visited tree</text>',
        '<text x="200" y="156" fill="var(--svg-muted)" font-size="10.5">Stops at V vertices</text>',
        '<text x="200" y="176" fill="#fbbf24" font-size="10.5">Time: O(E log V)</text>',

        '<rect x="360" y="18" width="164" height="184" rx="9" fill="var(--svg-node-bg)" stroke="#fb7185" stroke-width="1.5"/>',
        '<text x="442" y="40" text-anchor="middle" fill="#fb7185" font-size="12" font-weight="800">DIJKSTRA SSSP</text>',
        '<text x="372" y="66" fill="var(--svg-text)" font-size="11">Single Source Shortest</text>',
        '<text x="372" y="88" fill="#fb7185" font-size="11" font-weight="700">DS: Min-Priority Queue</text>',
        '<text x="372" y="112" fill="var(--svg-muted)" font-size="10.5">Relax: if d[u]+w &lt; d[v]</text>',
        '<text x="372" y="130" fill="var(--svg-muted)" font-size="10.5">then d[v] = d[u] + w</text>',
        '<text x="372" y="156" fill="var(--svg-muted)" font-size="10.5">Requires w &gt;= 0</text>',
        '<text x="372" y="176" fill="#fbbf24" font-size="10.5">Time: O((V+E) log V)</text>',
        '</svg>'
      ].join(''),
      formulas: [
        'MST property: Connected graph with \\(V\\) vertices always has exactly \\(V - 1\\) edges in its spanning tree.',
        'Dijkstra relaxation rule: <code>if (!visited[v] &amp;&amp; dist[u] + w(u,v) &lt; dist[v]) dist[v] = dist[u] + w(u,v);</code>',
        'Dijkstra fails with negative weights (use Bellman-Ford instead); TSP uses greedy MST/approximation or DP/branch-and-bound (SRM MCQ key: Minimum Spanning Tree / Bellman-Ford nuance).'
      ],
      tips: [
        'For 15-mark Dijkstra answers: ALWAYS draw a neat iteration table with columns for every vertex + "Min Picked" + "Visited Set", then list the final path and cost!',
        'Double-check Kruskal total weight by verifying count of accepted edges equals \\(V - 1\\) and summing every chosen edge weight.'
      ]
    }
  ];

  /* =========================================================================
   * 10. UI CONTROLLERS & RENDERERS (BROWSER ONLY)
   * ========================================================================= */

  var state = {
    activeSim: 'infix',
    visitedSims: { infix: true },
    sheetUnitFilter: 'all',

    infix: {
      presetId: 'jun2025',
      mode: 'infix2postfix',
      expr: '(A+B)*(C+D)',
      stepIdx: 0,
      sim: null
    },
    cqueue: {
      presetId: 'jun2026_q12',
      size: 5,
      initFront: -1,
      initRear: -1,
      initItems: [null, null, null, null, null],
      opsText: 'Enq(1), Enq(2), Enq(3), Deq, Enq(4), Enq(5), Deq, Enq(6)',
      stepIdx: 0,
      sim: null
    },
    tree: {
      presetId: 'nov2024_q27',
      mode: 'avl',
      keysText: '11, 22, 33, 44, 55, 66, 77, 88',
      stepIdx: 0,
      sim: null
    },
    hash: {
      presetId: 'nov2025_q24a',
      method: 'linear',
      size: 5,
      h2R: 3,
      keysText: '13, 1, 6, 11, 10',
      stepIdx: 0,
      sim: null
    },
    graph: {
      presetId: 'jul2025_18_q25a',
      algo: 'bfs',
      startNode: '0',
      graph: null,
      customEdges: '0->1, 0->3, 0->4, 1->2, 1->4, 2->5, 3->4, 3->6, 4->5, 4->7, 6->4, 6->7, 7->5, 7->8',
      stepIdx: 0,
      sim: null
    },
    mst: {
      presetId: 'nov2025_q27',
      algo: 'dijkstra',
      startNode: '0',
      graph: null,
      customEdges: '',
      stepIdx: 0,
      sim: null
    }
  };

  function stepNavBarHtml(simKey, stepIdx, totalSteps) {
    var maxIdx = Math.max(0, totalSteps - 1);
    return [
      '<div class="step-bar">',
      '<div class="step-buttons">',
      '<button type="button" class="btn btn-sm btn-ghost" data-act="reset" data-sim="' + simKey + '"' + (stepIdx === 0 ? ' disabled' : '') + '>Reset</button>',
      '<button type="button" class="btn btn-sm btn-ghost" data-act="prev" data-sim="' + simKey + '"' + (stepIdx === 0 ? ' disabled' : '') + '>Prev</button>',
      '<button type="button" class="btn btn-sm btn-accent" data-act="next" data-sim="' + simKey + '"' + (stepIdx >= maxIdx ? ' disabled' : '') + '>Next Step</button>',
      '<button type="button" class="btn btn-sm btn-success" data-act="final" data-sim="' + simKey + '"' + (stepIdx >= maxIdx ? ' disabled' : '') + '>Final Step</button>',
      '</div>',
      '<span class="step-counter">Step ' + stepIdx + ' / ' + maxIdx + '</span>',
      '</div>'
    ].join('');
  }

  /* ----- Render Simulator 1: Infix / Postfix ----- */
  function computeInfixSim() {
    var st = state.infix;
    st.sim = st.mode === 'infix2postfix' ? runInfixToPostfix(st.expr) : runPostfixEval(st.expr);
    st.stepIdx = 0;
  }

  function renderInfixPanel() {
    var panel = document.getElementById('sim-infix');
    if (!panel) return;
    if (!state.infix.sim) computeInfixSim();
    var st = state.infix;
    var sim = st.sim;
    var activePreset = INFIX_PRESETS.find(function (p) { return p.id === st.presetId; });

    var html = [];
    html.push('<div class="section-header"><div><h2>1. Infix to Postfix &amp; Postfix Evaluation Lab</h2><p class="section-sub">Watch operator precedence, parentheses matching, and operand stack evaluation step-by-step.</p></div><span class="unit-badge u3-badge">Unit 3 • 8m Guaranteed</span></div>');

    html.push('<div class="sim-toolbar">');
    html.push('<div class="control-row"><span class="control-label">Mode:</span>');
    html.push('<button type="button" class="btn btn-sm ' + (st.mode === 'infix2postfix' ? 'is-active' : 'btn-ghost') + '" data-infix-mode="infix2postfix">Infix -&gt; Postfix</button>');
    html.push('<button type="button" class="btn btn-sm ' + (st.mode === 'eval' ? 'is-active' : 'btn-ghost') + '" data-infix-mode="eval">Evaluate Postfix</button>');
    html.push('</div>');

    html.push('<div class="control-row"><span class="control-label">PYQ Presets:</span><div class="preset-row">');
    INFIX_PRESETS.forEach(function (p) {
      html.push('<button type="button" class="preset-btn ' + (st.presetId === p.id ? 'is-active' : '') + '" data-infix-preset="' + p.id + '">' + esc(p.label) + '</button>');
    });
    html.push('</div></div>');

    html.push('<div class="control-row">');
    html.push('<input id="infix-input" class="input input-grow" type="text" value="' + esc(st.expr) + '" aria-label="Expression input" placeholder="e.g. (A+B)*(C+D) or 5 5 + 60 6 / * 10 -"/>');
    html.push('<button type="button" class="btn btn-sm btn-primary" id="infix-run-btn">Run Trace</button>');
    html.push('<button type="button" class="btn btn-sm btn-warn" id="infix-convert-eval-btn" title="Convert an infix expression to postfix and evaluate it">Convert Infix &amp; Eval</button>');
    html.push('</div>');

    if (sim.ok) {
      html.push(stepNavBarHtml('infix', st.stepIdx, sim.steps.length));
    }
    html.push('</div>');

    if (activePreset) {
      html.push('<div class="callout callout-info">' + esc(activePreset.note) + (activePreset.infix && st.mode === 'eval' ? ' Original Infix: <code>' + esc(activePreset.infix) + '</code>' : '') + '</div>');
    }

    if (!sim.ok) {
      html.push('<div class="callout callout-danger">' + esc(sim.error) + '</div>');
      panel.innerHTML = html.join('');
      return;
    }

    var step = sim.steps[st.stepIdx];
    html.push('<div class="sim-grid">');

    // Left column: Token scanner + Live SVG Stack
    html.push('<div class="card unit-card-3">');
    html.push('<h3>Token Scanner &amp; Live Stack</h3>');
    html.push('<div class="token-strip">');
    sim.tokens.forEach(function (t, idx) {
      var cls = idx < step.tokenIdx ? 'is-done' : idx === step.tokenIdx ? 'is-current' : '';
      html.push('<span class="token-chip ' + cls + '">' + esc(t) + '</span>');
    });
    html.push('</div>');

    html.push('<div class="svg-wrap">' + renderStackSvg(step, st.mode, sim.tokens) + '</div>');

    html.push('<div class="stat-row">');
    if (st.mode === 'infix2postfix') {
      html.push('<div class="stat-tile"><div class="stat-label">Current Output</div><div class="stat-val">' + esc(step.output.join(' ') || '(empty)') + '</div></div>');
      html.push('<div class="stat-tile"><div class="stat-label">Final Postfix</div><div class="stat-val">' + esc(sim.postfixCompact) + '</div></div>');
    } else {
      html.push('<div class="stat-tile"><div class="stat-label">Stack (bottom -&gt; top)</div><div class="stat-val">' + esc(step.stack.join(', ') || '(empty)') + '</div></div>');
      html.push('<div class="stat-tile"><div class="stat-label">Final Value</div><div class="stat-val">' + esc(sim.resultFormatted) + '</div></div>');
    }
    html.push('</div></div>');

    // Right column: Step callout + Trace table
    html.push('<div class="card">');
    html.push('<h3>Step-by-Step Trace Table</h3>');
    html.push('<div class="callout callout-success"><strong>Step ' + step.stepNum + ':</strong> ' + esc(step.action) + '</div>');
    html.push('<div class="table-wrap"><table><thead><tr><th>#</th><th>Symbol</th><th>Action</th><th>Stack</th><th>Output</th></tr></thead><tbody>');
    sim.steps.forEach(function (s, idx) {
      var rowCls = idx === st.stepIdx ? 'is-current-row' : idx > st.stepIdx ? 'is-future-row' : '';
      html.push('<tr class="' + rowCls + '" data-jump-sim="infix" data-jump-step="' + idx + '" style="cursor:pointer">');
      html.push('<td>' + s.stepNum + '</td>');
      html.push('<td><code>' + esc(s.symbol) + '</code></td>');
      html.push('<td>' + esc(s.action) + '</td>');
      html.push('<td><code>' + esc(s.stack.join(' ') || '-') + '</code></td>');
      html.push('<td><code>' + esc(s.output.join(st.mode === 'infix2postfix' ? '' : ' ') || '-') + '</code></td>');
      html.push('</tr>');
    });
    html.push('</tbody></table></div></div>');
    html.push('</div>');

    panel.innerHTML = html.join('');
    typesetMath(panel);
  }

  /* ----- Render Simulator 2: Circular Queue ----- */
  function computeCQueueSim() {
    var st = state.cqueue;
    st.sim = runCircularQueue({
      size: st.size,
      initFront: st.initFront,
      initRear: st.initRear,
      initItems: st.initItems,
      opsText: st.opsText
    });
    st.stepIdx = 0;
  }

  function renderCQueuePanel() {
    var panel = document.getElementById('sim-cqueue');
    if (!panel) return;
    if (!state.cqueue.sim) computeCQueueSim();
    var st = state.cqueue;
    var sim = st.sim;
    var step = sim.steps[st.stepIdx];
    var activePreset = CQUEUE_PRESETS.find(function (p) { return p.id === st.presetId; });

    var html = [];
    html.push('<div class="section-header"><div><h2>2. Circular Queue Trace Lab</h2><p class="section-sub">Live ring buffer showing modulo wrap-around, Front/Rear pointers, and Overflow/Underflow checks.</p></div><span class="unit-badge u3-badge">Unit 3 • 8m / 15m PYQ</span></div>');

    html.push('<div class="sim-toolbar">');
    html.push('<div class="control-row"><span class="control-label">PYQ Presets:</span><div class="preset-row">');
    CQUEUE_PRESETS.forEach(function (p) {
      html.push('<button type="button" class="preset-btn ' + (st.presetId === p.id ? 'is-active' : '') + '" data-cq-preset="' + p.id + '">' + esc(p.label) + '</button>');
    });
    html.push('</div></div>');

    html.push('<div class="control-row">');
    html.push('<label class="control-label" for="cq-size-input">Size:</label>');
    html.push('<input id="cq-size-input" class="input input-sm" type="number" min="3" max="12" value="' + st.size + '"/>');
    html.push('<input id="cq-ops-input" class="input input-grow" type="text" value="' + esc(st.opsText) + '" aria-label="Queue operations" placeholder="Enq(1,2,3), Deq, Enq(4)"/>');
    html.push('<button type="button" class="btn btn-sm btn-primary" id="cq-run-btn">Run Ops</button>');
    html.push('</div>');

    html.push('<div class="control-row">');
    html.push('<span class="control-label">Quick Append:</span>');
    html.push('<input id="cq-quick-val" class="input input-sm" type="text" value="99" aria-label="Value to enqueue"/>');
    html.push('<button type="button" class="btn btn-sm btn-accent" id="cq-quick-enq">+ Enqueue</button>');
    html.push('<button type="button" class="btn btn-sm btn-warn" id="cq-quick-deq">- Dequeue</button>');
    html.push('<button type="button" class="btn btn-sm btn-ghost" id="cq-clear-init">Empty Init (F=-1,R=-1)</button>');
    html.push('</div>');

    html.push(stepNavBarHtml('cqueue', st.stepIdx, sim.steps.length));
    html.push('</div>');

    if (activePreset) {
      html.push('<div class="callout callout-info">' + esc(activePreset.note) + '</div>');
    }

    html.push('<div class="sim-grid">');
    html.push('<div class="card unit-card-3">');
    html.push('<h3>Circular Ring Buffer &amp; Formula Check</h3>');
    html.push('<div class="svg-wrap">' + renderCQueueSvg(step, sim.size) + '</div>');
    html.push('<div class="math-box">Full Condition: \\((\\text{rear} + 1) \\bmod ' + sim.size + ' = \\text{front}\\) &nbsp;|&nbsp; Current: \\((' + step.rear + ' + 1) \\bmod ' + sim.size + ' = ' + (step.rear === -1 ? '0' : (step.rear + 1) % sim.size) + '\\) vs \\(\\text{front}=' + step.front + '\\)</div>');
    html.push('<div class="stat-row">');
    html.push('<div class="stat-tile"><div class="stat-label">Front Index</div><div class="stat-val">' + step.front + '</div></div>');
    html.push('<div class="stat-tile"><div class="stat-label">Rear Index</div><div class="stat-val">' + step.rear + '</div></div>');
    html.push('<div class="stat-tile"><div class="stat-label">Final (F, R)</div><div class="stat-val">F=' + sim.finalFront + ', R=' + sim.finalRear + '</div></div>');
    html.push('</div></div>');

    html.push('<div class="card">');
    html.push('<h3>Operation Trace Table</h3>');
    var calloutCls = step.status === 'overflow' || step.status === 'underflow' ? 'callout-danger' : 'callout-success';
    html.push('<div class="callout ' + calloutCls + '"><strong>Step ' + step.stepNum + ':</strong> ' + esc(step.detail) + '</div>');
    html.push('<div class="table-wrap"><table><thead><tr><th>#</th><th>Op</th><th>Formula</th><th>F</th><th>R</th><th>Buffer</th></tr></thead><tbody>');
    sim.steps.forEach(function (s, idx) {
      var rowCls = idx === st.stepIdx ? 'is-current-row' : idx > st.stepIdx ? 'is-future-row' : '';
      var bufStr = '[' + s.arr.map(function (v) { return v === null ? '-' : v; }).join(', ') + ']';
      html.push('<tr class="' + rowCls + '" data-jump-sim="cqueue" data-jump-step="' + idx + '" style="cursor:pointer">');
      html.push('<td>' + s.stepNum + '</td>');
      html.push('<td><code>' + esc(s.opLabel) + '</code></td>');
      html.push('<td>' + esc(s.formulaCheck) + '</td>');
      html.push('<td>' + s.front + '</td>');
      html.push('<td>' + s.rear + '</td>');
      html.push('<td><code>' + esc(bufStr) + '</code></td>');
      html.push('</tr>');
    });
    html.push('</tbody></table></div></div>');
    html.push('</div>');

    panel.innerHTML = html.join('');
    typesetMath(panel);
  }

  /* ----- Render Simulator 3: BST & AVL Tree ----- */
  function computeTreeSim() {
    var st = state.tree;
    st.sim = runTreeSequence(st.keysText, st.mode);
    st.stepIdx = 0;
  }

  function renderTreePanel() {
    var panel = document.getElementById('sim-tree');
    if (!panel) return;
    if (!state.tree.sim) computeTreeSim();
    var st = state.tree;
    var sim = st.sim;
    var activePreset = TREE_PRESETS.find(function (p) { return p.id === st.presetId; });

    var html = [];
    html.push('<div class="section-header"><div><h2>3. BST &amp; AVL Tree + Rotations Lab</h2><p class="section-sub">Compare unbalanced BST vs self-balancing AVL with live Balance Factors BF = h(L) - h(R) and LL / RR / LR / RL callouts.</p></div><span class="unit-badge u4-badge">Unit 4 • 8m / 15m Favorite</span></div>');

    html.push('<div class="sim-toolbar">');
    html.push('<div class="control-row"><span class="control-label">Tree Mode:</span>');
    html.push('<button type="button" class="btn btn-sm ' + (st.mode === 'avl' ? 'is-active' : 'btn-ghost') + '" data-tree-mode="avl">AVL Tree (Self-Balancing)</button>');
    html.push('<button type="button" class="btn btn-sm ' + (st.mode === 'bst' ? 'is-active' : 'btn-ghost') + '" data-tree-mode="bst">Binary Search Tree (BST)</button>');
    html.push('</div>');

    html.push('<div class="control-row"><span class="control-label">PYQ Presets:</span><div class="preset-row">');
    TREE_PRESETS.forEach(function (p) {
      html.push('<button type="button" class="preset-btn ' + (st.presetId === p.id ? 'is-active' : '') + '" data-tree-preset="' + p.id + '">' + esc(p.label) + '</button>');
    });
    html.push('</div></div>');

    html.push('<div class="control-row">');
    html.push('<input id="tree-keys-input" class="input input-grow" type="text" value="' + esc(st.keysText) + '" aria-label="Tree keys sequence" placeholder="e.g. 63, 9, 19, 27, 18, 108, 99, 81 (supports del:X)"/>');
    html.push('<button type="button" class="btn btn-sm btn-primary" id="tree-run-btn">Build Tree</button>');
    html.push('</div>');

    if (sim.ok) html.push(stepNavBarHtml('tree', st.stepIdx, sim.steps.length));
    html.push('</div>');

    if (activePreset) {
      html.push('<div class="callout callout-info">' + esc(activePreset.note) + '</div>');
    }

    if (!sim.ok) {
      html.push('<div class="callout callout-danger">' + esc(sim.error) + '</div>');
      panel.innerHTML = html.join('');
      return;
    }

    var step = sim.steps[st.stepIdx];
    html.push('<div class="sim-grid">');

    html.push('<div class="card unit-card-4">');
    html.push('<h3>Live Tree Layout &amp; Balance Factors</h3>');
    if (step.unbalancedVal !== null) {
      html.push('<div class="callout callout-danger"><strong>IMBALANCE DETECTED at Node ' + step.unbalancedVal + ':</strong> Case = <strong>' + step.rotationType + '</strong>. Click Next Step to apply rotation!</div>');
    } else if (step.rotationType && step.action.indexOf('Rotate') !== -1) {
      html.push('<div class="callout callout-warn"><strong>ROTATION APPLIED:</strong> ' + esc(step.detail) + '</div>');
    }
    html.push('<div class="svg-wrap">' + renderTreeSvg(step, st.mode) + '</div>');
    html.push('<div class="stat-row">');
    html.push('<div class="stat-tile"><div class="stat-label">Nodes</div><div class="stat-val">' + step.nodeCount + '</div></div>');
    html.push('<div class="stat-tile"><div class="stat-label">Levels (Height)</div><div class="stat-val">' + step.height + ' (edges: ' + Math.max(0, step.height - 1) + ')</div></div>');
    html.push('<div class="stat-tile"><div class="stat-label">Total Rotations</div><div class="stat-val">' + sim.rotationLog.length + '</div></div>');
    html.push('</div>');
    html.push('<div class="formula-list">');
    html.push('<div class="formula-item"><strong>Preorder (Root-L-R):</strong> <code>' + esc(step.traversals.pre.join(', ') || '-') + '</code></div>');
    html.push('<div class="formula-item"><strong>Inorder (L-Root-R):</strong> <code>' + esc(step.traversals.ino.join(', ') || '-') + '</code></div>');
    html.push('<div class="formula-item"><strong>Postorder (L-R-Root):</strong> <code>' + esc(step.traversals.post.join(', ') || '-') + '</code></div>');
    html.push('</div></div>');

    html.push('<div class="card">');
    html.push('<h3>Insertion &amp; Rotation Trace</h3>');
    html.push('<div class="callout callout-success"><strong>Step ' + step.stepNum + ':</strong> ' + esc(step.detail) + '</div>');
    if (sim.rotationLog.length > 0) {
      html.push('<div class="callout callout-warn"><strong>Rotation Summary (' + sim.rotationLog.length + '):</strong><ul style="margin:0.35rem 0 0 0">' + sim.rotationLog.map(function (r) {
        return '<li>After <code>' + esc(r.afterKey) + '</code>: <strong>' + esc(r.type) + '</strong> at node ' + r.nodeVal + ' (BF=' + (r.bfBefore > 0 ? '+' + r.bfBefore : r.bfBefore) + ')</li>';
      }).join('') + '</ul></div>');
    }
    html.push('<div class="table-wrap"><table><thead><tr><th>#</th><th>Action</th><th>Height</th><th>Details</th></tr></thead><tbody>');
    sim.steps.forEach(function (s, idx) {
      var rowCls = idx === st.stepIdx ? 'is-current-row' : idx > st.stepIdx ? 'is-future-row' : '';
      html.push('<tr class="' + rowCls + '" data-jump-sim="tree" data-jump-step="' + idx + '" style="cursor:pointer">');
      html.push('<td>' + s.stepNum + '</td>');
      html.push('<td><code>' + esc(s.action) + '</code></td>');
      html.push('<td>' + s.height + '</td>');
      html.push('<td>' + esc(s.detail) + '</td>');
      html.push('</tr>');
    });
    html.push('</tbody></table></div></div>');
    html.push('</div>');

    panel.innerHTML = html.join('');
    typesetMath(panel);
  }

  /* ----- Render Simulator 4: Hashing ----- */
  function computeHashSim() {
    var st = state.hash;
    st.sim = runHashing({
      keysText: st.keysText,
      size: st.size,
      method: st.method,
      h2R: st.h2R
    });
    st.stepIdx = 0;
  }

  function renderHashPanel() {
    var panel = document.getElementById('sim-hash');
    if (!panel) return;
    if (!state.hash.sim) computeHashSim();
    var st = state.hash;
    var sim = st.sim;
    var activePreset = HASH_PRESETS.find(function (p) { return p.id === st.presetId; });

    var html = [];
    html.push('<div class="section-header"><div><h2>4. Hashing &amp; Collision Resolution Lab</h2><p class="section-sub">Compare Linear Probing, Quadratic Probing, Double Hashing, and Separate Chaining with live probe arcs &amp; load factor.</p></div><span class="unit-badge u4-badge">Unit 4 / 5 • 8m / 15m PYQ</span></div>');

    html.push('<div class="sim-toolbar">');
    html.push('<div class="control-row"><span class="control-label">Method:</span>');
    [
      { id: 'linear', name: 'Linear Probing' },
      { id: 'quadratic', name: 'Quadratic Probing' },
      { id: 'double', name: 'Double Hashing' },
      { id: 'chaining', name: 'Separate Chaining' }
    ].forEach(function (m) {
      html.push('<button type="button" class="btn btn-sm ' + (st.method === m.id ? 'is-active' : 'btn-ghost') + '" data-hash-method="' + m.id + '">' + m.name + '</button>');
    });
    html.push('</div>');

    html.push('<div class="control-row"><span class="control-label">PYQ Presets:</span><div class="preset-row">');
    HASH_PRESETS.forEach(function (p) {
      html.push('<button type="button" class="preset-btn ' + (st.presetId === p.id ? 'is-active' : '') + '" data-hash-preset="' + p.id + '">' + esc(p.label) + '</button>');
    });
    html.push('</div></div>');

    html.push('<div class="control-row">');
    html.push('<label class="control-label" for="hash-size-input">Mod m:</label>');
    html.push('<input id="hash-size-input" class="input input-sm" type="number" min="2" max="23" value="' + st.size + '"/>');
    html.push('<label class="control-label" for="hash-r-input">h2 R:</label>');
    html.push('<input id="hash-r-input" class="input input-sm" type="number" min="2" max="22" value="' + st.h2R + '" title="R for h2(x) = R - (x % R)"/>');
    html.push('<input id="hash-keys-input" class="input input-grow" type="text" value="' + esc(st.keysText) + '" aria-label="Keys to insert" placeholder="13, 1, 6, 11, 10"/>');
    html.push('<button type="button" class="btn btn-sm btn-primary" id="hash-run-btn">Run Hash</button>');
    html.push('</div>');

    if (sim.ok) html.push(stepNavBarHtml('hash', st.stepIdx, sim.steps.length));
    html.push('</div>');

    if (activePreset) {
      html.push('<div class="callout callout-info">' + esc(activePreset.note) + '</div>');
    }

    if (!sim.ok) {
      html.push('<div class="callout callout-danger">' + esc(sim.error) + '</div>');
      panel.innerHTML = html.join('');
      return;
    }

    var step = sim.steps[st.stepIdx];
    html.push('<div class="sim-grid">');

    html.push('<div class="card unit-card-4">');
    html.push('<h3>Live Hash Table &amp; Probe View</h3>');
    html.push('<div class="svg-wrap">' + renderHashSvg(step, sim.method, sim.size) + '</div>');
    html.push('<div class="stat-row">');
    html.push('<div class="stat-tile"><div class="stat-label">Total Collisions</div><div class="stat-val">' + step.totalCollisions + '</div></div>');
    html.push('<div class="stat-tile"><div class="stat-label">Total Probes</div><div class="stat-val">' + step.totalProbes + '</div></div>');
    html.push('<div class="stat-tile"><div class="stat-label">Load Factor alpha</div><div class="stat-val">' + step.loadFactor + '</div></div>');
    html.push('</div>');
    if (Number(step.loadFactor) >= 0.75 && sim.method !== 'chaining') {
      html.push('<div class="callout callout-warn">Load factor \\(\\alpha = ' + step.loadFactor + ' \\ge 0.75\\): in dynamic hash tables, this triggers <strong>Rehashing</strong> to next prime \\(\\ge ' + (2 * sim.size) + '\\).</div>');
    }
    html.push('</div>');

    html.push('<div class="card">');
    html.push('<h3>Probe Sequence Trace Table</h3>');
    html.push('<div class="callout ' + (step.failed ? 'callout-danger' : 'callout-success') + '"><strong>Step ' + step.stepNum + ':</strong> ' + esc(step.detail) + '</div>');
    html.push('<div class="table-wrap"><table><thead><tr><th>#</th><th>Key</th><th>h1(k)</th>' + (sim.method === 'double' ? '<th>h2(k)</th>' : '') + '<th>Probe Seq</th><th>Slot</th><th>Coll</th></tr></thead><tbody>');
    sim.steps.forEach(function (s, idx) {
      var rowCls = idx === st.stepIdx ? 'is-current-row' : idx > st.stepIdx ? 'is-future-row' : '';
      html.push('<tr class="' + rowCls + '" data-jump-sim="hash" data-jump-step="' + idx + '" style="cursor:pointer">');
      html.push('<td>' + s.stepNum + '</td>');
      html.push('<td><code>' + (s.key !== null ? s.key : 'INIT') + '</code></td>');
      html.push('<td>' + (s.h1 !== null ? s.h1 : '-') + '</td>');
      if (sim.method === 'double') html.push('<td>' + (s.h2 !== null ? s.h2 : '-') + '</td>');
      html.push('<td><code>' + (s.probeSeq.length ? s.probeSeq.join(' -> ') : '-') + '</code></td>');
      html.push('<td>' + (s.placedIdx !== null && s.placedIdx >= 0 ? s.placedIdx : s.failed ? 'FAIL' : '-') + '</td>');
      html.push('<td>' + s.collisionsThisKey + '</td>');
      html.push('</tr>');
    });
    html.push('</tbody></table></div></div>');
    html.push('</div>');

    panel.innerHTML = html.join('');
    typesetMath(panel);
  }

  /* ----- Render Simulator 5: Graph Traversals & Topo Sort ----- */
  function computeGraphSim() {
    var st = state.graph;
    if (!st.graph) {
      var p = GRAPH_PRESETS[0];
      st.graph = cloneVal(p);
      st.algo = p.defaultAlgo;
      st.startNode = p.defaultStart;
      st.customEdges = p.edges.map(function (e) { return e.from + (p.directed ? '->' : '-') + e.to + (e.weight !== undefined ? ':' + e.weight : ''); }).join(', ');
    }
    st.sim = runGraphTraversal(st.graph, st.algo, st.startNode);
    st.stepIdx = 0;
  }

  function renderAdjMatrixHtml(graph) {
    var ids = graph.nodes.map(function (n) { return n.id; });
    var mat = {};
    ids.forEach(function (r) {
      mat[r] = {};
      ids.forEach(function (c) { mat[r][c] = 0; });
    });
    graph.edges.forEach(function (e) {
      var w = e.weight !== undefined ? e.weight : 1;
      mat[e.from][e.to] = w;
      if (!graph.directed) mat[e.to][e.from] = w;
    });
    var h = ['<div class="table-wrap"><table><thead><tr><th>\\</th>'];
    ids.forEach(function (c) { h.push('<th>' + esc(c) + '</th>'); });
    h.push('</tr></thead><tbody>');
    ids.forEach(function (r) {
      h.push('<tr><th>' + esc(r) + '</th>');
      ids.forEach(function (c) {
        var v = mat[r][c];
        h.push('<td>' + (v ? '<strong>' + v + '</strong>' : '<span style="color:var(--text-dim)">0</span>') + '</td>');
      });
      h.push('</tr>');
    });
    h.push('</tbody></table></div>');
    return h.join('');
  }

  function renderGraphPanel() {
    var panel = document.getElementById('sim-graph');
    if (!panel) return;
    if (!state.graph.sim) computeGraphSim();
    var st = state.graph;
    var sim = st.sim;
    var g = st.graph;
    var activePreset = GRAPH_PRESETS.find(function (p) { return p.id === st.presetId; });

    var html = [];
    html.push('<div class="section-header"><div><h2>5. Graph Traversals (BFS / DFS) &amp; Topological Sort Lab</h2><p class="section-sub">Watch Queue, Stack, and In-Degree states evolve live alongside Adjacency Matrix readouts.</p></div><span class="unit-badge u5-badge">Unit 5 • 8m / 15m PYQ</span></div>');

    html.push('<div class="sim-toolbar">');
    html.push('<div class="control-row"><span class="control-label">Algorithm:</span>');
    [
      { id: 'bfs', name: 'BFS (Queue)' },
      { id: 'dfs', name: 'DFS (Stack)' },
      { id: 'topo', name: 'Topological Sort (Kahn DAG)' }
    ].forEach(function (a) {
      html.push('<button type="button" class="btn btn-sm ' + (st.algo === a.id ? 'is-active' : 'btn-ghost') + '" data-graph-algo="' + a.id + '">' + a.name + '</button>');
    });
    html.push('<label class="control-label" for="graph-start-select" style="margin-left:0.4rem">Start:</label>');
    html.push('<select id="graph-start-select" class="select">');
    g.nodes.forEach(function (n) {
      html.push('<option value="' + esc(n.id) + '"' + (st.startNode === n.id ? ' selected' : '') + '>' + esc(n.id) + '</option>');
    });
    html.push('</select>');
    html.push('</div>');

    html.push('<div class="control-row"><span class="control-label">PYQ Presets:</span><div class="preset-row">');
    GRAPH_PRESETS.forEach(function (p) {
      html.push('<button type="button" class="preset-btn ' + (st.presetId === p.id ? 'is-active' : '') + '" data-graph-preset="' + p.id + '">' + esc(p.label) + '</button>');
    });
    html.push('</div></div>');

    html.push('<div class="control-row">');
    html.push('<input id="graph-edges-input" class="input input-grow" type="text" value="' + esc(st.customEdges) + '" aria-label="Custom graph edges" placeholder="A->B, B->C, B->D"/>');
    html.push('<button type="button" class="btn btn-sm btn-primary" id="graph-custom-btn">Load Custom Edges</button>');
    html.push('</div>');

    if (sim.ok) html.push(stepNavBarHtml('graph', st.stepIdx, sim.steps.length));
    html.push('</div>');

    if (activePreset) {
      html.push('<div class="callout callout-info">' + esc(activePreset.note) + '</div>');
    }

    if (!sim.ok) {
      html.push('<div class="callout callout-danger">' + esc(sim.error) + '</div>');
      panel.innerHTML = html.join('');
      return;
    }

    var step = sim.steps[st.stepIdx];
    html.push('<div class="sim-grid">');

    html.push('<div class="card unit-card-5">');
    html.push('<h3>Live Graph State &amp; Adjacency Matrix</h3>');
    html.push('<div class="svg-wrap">' + renderTraversalSvg(g, step, st.algo) + '</div>');
    html.push('<div class="stat-row">');
    var dsLabel = st.algo === 'bfs' ? 'BFS Queue' : st.algo === 'dfs' ? 'DFS Stack' : 'Zero-Indegree Queue';
    var dsVal = (step.queue || step.stack || []).join(', ') || '(empty)';
    html.push('<div class="stat-tile"><div class="stat-label">' + dsLabel + '</div><div class="stat-val">' + esc(dsVal) + '</div></div>');
    html.push('<div class="stat-tile"><div class="stat-label">Current Order</div><div class="stat-val">' + esc(step.order.join(' -> ') || '-') + '</div></div>');
    html.push('</div>');
    html.push('<h4>Adjacency Matrix (' + (g.directed ? 'Directed' : 'Undirected') + (g.weighted ? ', Weighted' : '') + ')</h4>');
    html.push(renderAdjMatrixHtml(g));
    html.push('</div>');

    html.push('<div class="card">');
    html.push('<h3>Step-by-Step Trace</h3>');
    html.push('<div class="callout ' + (step.cycleDetected ? 'callout-danger' : 'callout-success') + '"><strong>Step ' + step.stepNum + ':</strong> ' + esc(step.detail) + '</div>');
    html.push('<div class="table-wrap"><table><thead><tr><th>#</th><th>Picked</th><th>' + (st.algo === 'dfs' ? 'Stack' : 'Queue') + '</th><th>Order</th><th>Details</th></tr></thead><tbody>');
    sim.steps.forEach(function (s, idx) {
      var rowCls = idx === st.stepIdx ? 'is-current-row' : idx > st.stepIdx ? 'is-future-row' : '';
      var structArr = s.queue || s.stack || [];
      html.push('<tr class="' + rowCls + '" data-jump-sim="graph" data-jump-step="' + idx + '" style="cursor:pointer">');
      html.push('<td>' + s.stepNum + '</td>');
      html.push('<td><code>' + esc(s.current || 'INIT') + '</code></td>');
      html.push('<td><code>' + esc(structArr.join(', ') || '-') + '</code></td>');
      html.push('<td><code>' + esc(s.order.join(',') || '-') + '</code></td>');
      html.push('<td>' + esc(s.detail) + '</td>');
      html.push('</tr>');
    });
    html.push('</tbody></table></div></div>');
    html.push('</div>');

    panel.innerHTML = html.join('');
    typesetMath(panel);
  }

  /* ----- Render Simulator 6: MST & Dijkstra ----- */
  function computeMstSim() {
    var st = state.mst;
    if (!st.graph) {
      var p = MST_PRESETS[0];
      st.graph = cloneVal(p);
      st.algo = p.algo;
      st.startNode = p.start;
      st.customEdges = p.edges.map(function (e) { return e.from + (p.directed ? '->' : '-') + e.to + ':' + e.weight; }).join(', ');
    }
    if (st.algo === 'dijkstra') st.sim = runDijkstra(st.graph, st.startNode);
    else if (st.algo === 'kruskal') st.sim = runKruskal(st.graph);
    else st.sim = runPrim(st.graph, st.startNode);
    st.stepIdx = 0;
  }

  function renderMstPanel() {
    var panel = document.getElementById('sim-mst');
    if (!panel) return;
    if (!state.mst.sim) computeMstSim();
    var st = state.mst;
    var sim = st.sim;
    var g = st.graph;
    var activePreset = MST_PRESETS.find(function (p) { return p.id === st.presetId; });

    var html = [];
    html.push('<div class="section-header"><div><h2>6. MST (Kruskal &amp; Prim) &amp; Dijkstra Shortest Path Lab</h2><p class="section-sub">Trace edge relaxation, distance/parent arrays, cycle rejection, and exact minimum total cost across 7 PYQ graphs.</p></div><span class="unit-badge u5-badge">Unit 5 • 15m Guaranteed</span></div>');

    html.push('<div class="sim-toolbar">');
    html.push('<div class="control-row"><span class="control-label">Algorithm:</span>');
    [
      { id: 'dijkstra', name: 'Dijkstra Shortest Path' },
      { id: 'kruskal', name: 'Kruskal MST' },
      { id: 'prim', name: 'Prim MST' }
    ].forEach(function (a) {
      html.push('<button type="button" class="btn btn-sm ' + (st.algo === a.id ? 'is-active' : 'btn-ghost') + '" data-mst-algo="' + a.id + '">' + a.name + '</button>');
    });
    if (st.algo !== 'kruskal') {
      html.push('<label class="control-label" for="mst-start-select" style="margin-left:0.4rem">Source:</label>');
      html.push('<select id="mst-start-select" class="select">');
      g.nodes.forEach(function (n) {
        html.push('<option value="' + esc(n.id) + '"' + (st.startNode === n.id ? ' selected' : '') + '>' + esc(n.id) + '</option>');
      });
      html.push('</select>');
    }
    html.push('</div>');

    html.push('<div class="control-row"><span class="control-label">PYQ Presets:</span><div class="preset-row">');
    MST_PRESETS.forEach(function (p) {
      html.push('<button type="button" class="preset-btn ' + (st.presetId === p.id ? 'is-active' : '') + '" data-mst-preset="' + p.id + '">' + esc(p.label) + '</button>');
    });
    html.push('</div></div>');

    html.push('<div class="control-row">');
    html.push('<input id="mst-edges-input" class="input input-grow" type="text" value="' + esc(st.customEdges) + '" aria-label="Custom weighted edges" placeholder="A-B:2, B-C:5, A-C:4"/>');
    html.push('<button type="button" class="btn btn-sm btn-primary" id="mst-custom-btn">Load Custom Graph</button>');
    html.push('</div>');

    if (sim.ok) html.push(stepNavBarHtml('mst', st.stepIdx, sim.steps.length));
    html.push('</div>');

    if (activePreset) {
      html.push('<div class="callout callout-info">' + esc(activePreset.note) + (g.directed && st.algo !== 'dijkstra' ? ' (Note: MST algorithms treat edges as undirected.)' : '') + '</div>');
    }

    if (!sim.ok) {
      html.push('<div class="callout callout-danger">' + esc(sim.error) + '</div>');
      panel.innerHTML = html.join('');
      return;
    }

    var step = sim.steps[st.stepIdx];
    var ids = g.nodes.map(function (n) { return n.id; });
    html.push('<div class="sim-grid">');

    // Left column: Live weighted SVG + final readout
    html.push('<div class="card unit-card-5">');
    html.push('<h3>Live Weighted Graph &amp; Costs</h3>');
    html.push('<div class="svg-wrap">' + renderWeightedGraphSvg(g, step, st.algo) + '</div>');

    html.push('<div class="stat-row">');
    if (st.algo === 'dijkstra') {
      var targetId = g.target && ids.indexOf(g.target) !== -1 ? g.target : ids[ids.length - 1];
      var targetDist = step.dist[targetId] === Infinity ? 'INF' : step.dist[targetId];
      html.push('<div class="stat-tile"><div class="stat-label">Source Vertex</div><div class="stat-val">' + esc(st.startNode) + '</div></div>');
      html.push('<div class="stat-tile"><div class="stat-label">Dist(' + esc(st.startNode) + ' -&gt; ' + esc(targetId) + ')</div><div class="stat-val">' + targetDist + '</div></div>');
      html.push('<div class="stat-tile"><div class="stat-label">Final Path (' + esc(targetId) + ')</div><div class="stat-val">' + esc(sim.paths[targetId]) + '</div></div>');
    } else {
      var curEdges = st.algo === 'kruskal' ? step.acceptedEdges.length : step.mstEdges.length;
      html.push('<div class="stat-tile"><div class="stat-label">Current MST Cost</div><div class="stat-val">' + step.totalCost + '</div></div>');
      html.push('<div class="stat-tile"><div class="stat-label">Edges Selected</div><div class="stat-val">' + curEdges + ' / ' + (ids.length - 1) + '</div></div>');
      html.push('<div class="stat-tile"><div class="stat-label">Final MST Cost</div><div class="stat-val">' + sim.totalCost + '</div></div>');
    }
    html.push('</div>');

    if (st.algo === 'dijkstra') {
      html.push('<h4>Current dist[] / parent[] / visited[] Snapshot</h4>');
      html.push('<div class="table-wrap"><table><thead><tr><th>Vertex</th><th>Visited</th><th>dist[]</th><th>parent[]</th><th>Final Path from ' + esc(st.startNode) + '</th></tr></thead><tbody>');
      ids.forEach(function (id) {
        var dStr = step.dist[id] === Infinity ? 'INF' : step.dist[id];
        html.push('<tr' + (step.picked === id ? ' class="is-current-row"' : '') + '>');
        html.push('<td><strong>' + esc(id) + '</strong></td>');
        html.push('<td>' + (step.visited[id] ? 'Yes' : 'No') + '</td>');
        html.push('<td><code>' + dStr + '</code></td>');
        html.push('<td><code>' + (step.parent[id] !== null ? esc(step.parent[id]) : '-') + '</code></td>');
        html.push('<td><code>' + esc(sim.paths[id]) + '</code></td>');
        html.push('</tr>');
      });
      html.push('</tbody></table></div>');
    } else if (st.algo === 'prim') {
      html.push('<h4>Current key[] / parent[] / inMST[] Snapshot</h4>');
      html.push('<div class="table-wrap"><table><thead><tr><th>Vertex</th><th>inMST</th><th>key[]</th><th>parent[]</th></tr></thead><tbody>');
      ids.forEach(function (id) {
        var kStr = step.key[id] === Infinity ? 'INF' : step.key[id];
        html.push('<tr' + (step.picked === id ? ' class="is-current-row"' : '') + '>');
        html.push('<td><strong>' + esc(id) + '</strong></td>');
        html.push('<td>' + (step.inMST[id] ? 'Yes' : 'No') + '</td>');
        html.push('<td><code>' + kStr + '</code></td>');
        html.push('<td><code>' + (step.parent[id] !== null ? esc(step.parent[id]) : '-') + '</code></td>');
        html.push('</tr>');
      });
      html.push('</tbody></table></div>');
    } else {
      html.push('<div class="formula-item"><strong>Union-Find Disjoint Sets:</strong> <code>' + esc(step.components) + '</code></div>');
    }
    html.push('</div>');

    // Right column: Step trace table
    html.push('<div class="card">');
    html.push('<h3>Algorithm Iteration Trace</h3>');
    var mstCalloutCls = st.algo === 'kruskal' && step.decision === 'reject' ? 'callout-danger' : 'callout-success';
    html.push('<div class="callout ' + mstCalloutCls + '"><strong>Step ' + step.stepNum + ':</strong> ' + esc(step.detail) + '</div>');
    html.push('<div class="table-wrap"><table><thead><tr><th>#</th>');
    if (st.algo === 'dijkstra') {
      html.push('<th>Picked</th><th>dist[] Vector</th>');
    } else if (st.algo === 'kruskal') {
      html.push('<th>Edge</th><th>Decision</th><th>Cost</th>');
    } else {
      html.push('<th>Added</th><th>Cost</th><th>key[] Vector</th>');
    }
    html.push('<th>Notes</th></tr></thead><tbody>');

    sim.steps.forEach(function (s, idx) {
      var rowCls = idx === st.stepIdx ? 'is-current-row' : idx > st.stepIdx ? 'is-future-row' : '';
      html.push('<tr class="' + rowCls + '" data-jump-sim="mst" data-jump-step="' + idx + '" style="cursor:pointer">');
      html.push('<td>' + s.stepNum + '</td>');
      if (st.algo === 'dijkstra') {
        var vec = ids.map(function (id) { return id + ':' + (s.dist[id] === Infinity ? 'INF' : s.dist[id]); }).join(' ');
        html.push('<td><code>' + esc(s.picked || 'INIT') + '</code></td>');
        html.push('<td><code>' + esc(vec) + '</code></td>');
      } else if (st.algo === 'kruskal') {
        html.push('<td><code>' + esc(s.edgeLabel || 'SORT') + '</code></td>');
        html.push('<td>' + esc(s.decision.toUpperCase()) + '</td>');
        html.push('<td>' + s.totalCost + '</td>');
      } else {
        var kVec = ids.map(function (id) { return id + ':' + (s.key[id] === Infinity ? 'INF' : s.key[id]); }).join(' ');
        html.push('<td><code>' + esc(s.pickedEdge || 'INIT') + '</code></td>');
        html.push('<td>' + s.totalCost + '</td>');
        html.push('<td><code>' + esc(kVec) + '</code></td>');
      }
      html.push('<td>' + esc(s.detail) + '</td>');
      html.push('</tr>');
    });
    html.push('</tbody></table></div></div>');
    html.push('</div>');

    panel.innerHTML = html.join('');
    typesetMath(panel);
  }

  /* ----- Render Visual Revision Sheets ----- */
  function renderVisualSheets() {
    var box = document.getElementById('sheets-container');
    if (!box) return;
    var filter = state.sheetUnitFilter;
    var items = VISUAL_SHEETS.filter(function (sh) {
      return filter === 'all' || String(sh.unit) === String(filter);
    });
    var html = items.map(function (sh) {
      return [
        '<article class="sheet-card unit-card-' + sh.unit + '">',
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.4rem;margin-bottom:0.4rem">',
        '<span class="unit-badge u' + sh.unit + '-badge">Unit ' + sh.unit + '</span>',
        '<div style="display:flex;flex-wrap:wrap;gap:0.3rem">' + sh.badges.slice(1).map(function (b) { return '<span class="badge">' + esc(b) + '</span>'; }).join('') + '</div>',
        '</div>',
        '<h3>' + esc(sh.title) + '</h3>',
        '<div class="svg-wrap">' + sh.svg + '</div>',
        '<div class="formula-list">' + sh.formulas.map(function (f) { return '<div class="formula-item">' + f + '</div>'; }).join('') + '</div>',
        '<div class="callout callout-info" style="margin-bottom:0"><strong>Exam Tips:</strong><ul style="margin:0.3rem 0 0 0">' + sh.tips.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></div>',
        '</article>'
      ].join('');
    });
    box.innerHTML = html.join('');
    typesetMath(box);
  }

  /* =========================================================================
   * 11. NAVIGATION, THEME, POMODORO & EVENT WIRING
   * ========================================================================= */

  function renderSim(simKey) {
    if (simKey === 'infix') renderInfixPanel();
    else if (simKey === 'cqueue') renderCQueuePanel();
    else if (simKey === 'tree') renderTreePanel();
    else if (simKey === 'hash') renderHashPanel();
    else if (simKey === 'graph') renderGraphPanel();
    else if (simKey === 'mst') renderMstPanel();
  }

  function updateLabProgress() {
    try {
      var saved = JSON.parse(localStorage.getItem('dsa-lab-visited') || '[]');
      if (Array.isArray(saved)) {
        saved.forEach(function (k) { state.visitedSims[k] = true; });
      }
      state.visitedSims[state.activeSim] = true;
      localStorage.setItem('dsa-lab-visited', JSON.stringify(Object.keys(state.visitedSims)));
    } catch (e) {}
    var count = Object.keys(state.visitedSims).length;
    var lbl = document.getElementById('lab-progress-label');
    var fill = document.getElementById('lab-progress-fill');
    if (lbl) lbl.textContent = 'Labs ' + count + '/6';
    if (fill) fill.style.width = Math.round((count / 6) * 100) + '%';
  }

  function switchSim(simKey) {
    state.activeSim = simKey;
    state.visitedSims[simKey] = true;
    document.querySelectorAll('.tab-btn[data-sim]').forEach(function (btn) {
      var active = btn.getAttribute('data-sim') === simKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.querySelectorAll('.sim-panel').forEach(function (p) {
      var active = p.id === 'sim-' + simKey;
      p.classList.toggle('is-active', active);
      if (active) p.removeAttribute('hidden');
      else p.setAttribute('hidden', '');
    });
    renderSim(simKey);
    updateLabProgress();
  }

  function initThemeToggle() {
    var btn = document.getElementById('theme-toggle');
    var sun = document.getElementById('theme-icon-sun');
    var moon = document.getElementById('theme-icon-moon');
    var lbl = document.getElementById('theme-label');

    function syncThemeUi() {
      var cur = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      if (sun) sun.style.display = cur === 'dark' ? 'inline' : 'none';
      if (moon) moon.style.display = cur === 'light' ? 'inline' : 'none';
      if (lbl) lbl.textContent = cur === 'dark' ? 'Light' : 'OLED Black';
    }

    syncThemeUi();
    if (btn) {
      btn.addEventListener('click', function () {
        var cur = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        var next = cur === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        try { localStorage.setItem('dsa-theme', next); } catch (e) {}
        syncThemeUi();
      });
    }
  }

  function playChime() {
    try {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      var ctx = new AudioCtx();
      [587.33, 880].forEach(function (freq, idx) {
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.16 + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.16);
        osc.stop(ctx.currentTime + idx * 0.16 + 0.32);
      });
    } catch (e) {}
  }

  function initPomodoro() {
    var DURATIONS = { focus: 25 * 60, short: 5 * 60, long: 15 * 60 };
    var pomo = { mode: 'focus', remaining: DURATIONS.focus, running: false, cycle: 1, completed: 0, sound: true };
    try {
      var raw = localStorage.getItem('dsa-lab-pomodoro');
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && DURATIONS[parsed.mode]) {
          pomo.mode = parsed.mode;
          pomo.remaining = typeof parsed.remaining === 'number' ? parsed.remaining : DURATIONS[parsed.mode];
          pomo.cycle = parsed.cycle || 1;
          pomo.completed = parsed.completed || 0;
          pomo.sound = parsed.sound !== false;
        }
      }
    } catch (e) {}

    var disp = document.getElementById('pomo-display');
    var cyc = document.getElementById('pomo-cycle');
    var startBtn = document.getElementById('pomo-start');
    var soundBtn = document.getElementById('pomo-sound');
    var alertBox = document.getElementById('pomo-alert');
    var timerId = null;

    function savePomo() {
      try { localStorage.setItem('dsa-lab-pomodoro', JSON.stringify(pomo)); } catch (e) {}
    }

    function renderPomo() {
      var mm = String(Math.floor(pomo.remaining / 60)).padStart(2, '0');
      var ss = String(pomo.remaining % 60).padStart(2, '0');
      if (disp) disp.textContent = mm + ':' + ss;
      if (cyc) cyc.textContent = 'Cycle ' + pomo.cycle + '/4 | ' + pomo.completed + ' done';
      if (startBtn) startBtn.textContent = pomo.running ? 'Pause' : 'Start';
      if (soundBtn) soundBtn.textContent = 'Chime: ' + (pomo.sound ? 'On' : 'Off');
      document.querySelectorAll('.pomo-phase-btn').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-pomo-mode') === pomo.mode);
      });
    }

    function advancePhase(fromFinish) {
      if (fromFinish && pomo.sound) playChime();
      if (pomo.mode === 'focus') {
        pomo.completed++;
        var nextMode = pomo.completed % 4 === 0 ? 'long' : 'short';
        pomo.mode = nextMode;
        pomo.remaining = DURATIONS[nextMode];
        if (alertBox && fromFinish) {
          alertBox.textContent = 'Focus block finished! Time for a ' + (nextMode === 'long' ? '15m long break.' : '5m short break.');
          alertBox.classList.remove('hidden');
        }
      } else {
        pomo.mode = 'focus';
        pomo.cycle = (pomo.completed % 4) + 1;
        pomo.remaining = DURATIONS.focus;
        if (alertBox && fromFinish) {
          alertBox.textContent = 'Break finished! Ready for Cycle ' + pomo.cycle + ' focus.';
          alertBox.classList.remove('hidden');
        }
      }
      pomo.running = false;
      clearInterval(timerId);
      timerId = null;
      savePomo();
      renderPomo();
    }

    document.querySelectorAll('.pomo-phase-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        pomo.mode = btn.getAttribute('data-pomo-mode');
        pomo.remaining = DURATIONS[pomo.mode];
        pomo.running = false;
        clearInterval(timerId);
        timerId = null;
        if (alertBox) alertBox.classList.add('hidden');
        savePomo();
        renderPomo();
      });
    });

    if (startBtn) {
      startBtn.addEventListener('click', function () {
        if (alertBox) alertBox.classList.add('hidden');
        if (pomo.running) {
          pomo.running = false;
          clearInterval(timerId);
          timerId = null;
        } else {
          pomo.running = true;
          timerId = setInterval(function () {
            if (pomo.remaining > 0) {
              pomo.remaining--;
              savePomo();
              renderPomo();
            } else {
              advancePhase(true);
            }
          }, 1000);
        }
        savePomo();
        renderPomo();
      });
    }

    var resetBtn = document.getElementById('pomo-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        pomo.remaining = DURATIONS[pomo.mode];
        pomo.running = false;
        clearInterval(timerId);
        timerId = null;
        if (alertBox) alertBox.classList.add('hidden');
        savePomo();
        renderPomo();
      });
    }

    var nextBtn = document.getElementById('pomo-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () { advancePhase(false); });
    }

    if (soundBtn) {
      soundBtn.addEventListener('click', function () {
        pomo.sound = !pomo.sound;
        savePomo();
        renderPomo();
      });
    }

    renderPomo();
  }

  function wireEvents() {
    document.querySelectorAll('.tab-btn[data-sim]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchSim(btn.getAttribute('data-sim'));
      });
    });

    var sheetFilterRow = document.getElementById('sheet-filter-row');
    if (sheetFilterRow) {
      sheetFilterRow.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-unit-filter]');
        if (!btn) return;
        state.sheetUnitFilter = btn.getAttribute('data-unit-filter');
        sheetFilterRow.querySelectorAll('[data-unit-filter]').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        renderVisualSheets();
      });
    }

    var workbench = document.getElementById('simulator-workbench');
    if (!workbench) return;

    workbench.addEventListener('click', function (e) {
      var target = e.target;

      // Generic step controls
      var actBtn = target.closest('[data-act][data-sim]');
      if (actBtn) {
        var sKey = actBtn.getAttribute('data-sim');
        var act = actBtn.getAttribute('data-act');
        var st = state[sKey];
        if (!st || !st.sim || !st.sim.steps) return;
        var maxIdx = st.sim.steps.length - 1;
        if (act === 'reset') st.stepIdx = 0;
        else if (act === 'prev') st.stepIdx = Math.max(0, st.stepIdx - 1);
        else if (act === 'next') st.stepIdx = Math.min(maxIdx, st.stepIdx + 1);
        else if (act === 'final') st.stepIdx = maxIdx;
        renderSim(sKey);
        return;
      }

      // Clickable trace table row jump
      var rowJump = target.closest('[data-jump-sim][data-jump-step]');
      if (rowJump) {
        var jKey = rowJump.getAttribute('data-jump-sim');
        var jStep = parseInt(rowJump.getAttribute('data-jump-step'), 10);
        if (state[jKey] && !isNaN(jStep)) {
          state[jKey].stepIdx = jStep;
          renderSim(jKey);
        }
        return;
      }

      // Simulator 1: Infix/Postfix events
      var infMode = target.closest('[data-infix-mode]');
      if (infMode) {
        var m = infMode.getAttribute('data-infix-mode');
        state.infix.mode = m;
        var curPreset = INFIX_PRESETS.find(function (p) { return p.id === state.infix.presetId; });
        if (curPreset && curPreset.infix) {
          state.infix.expr = m === 'infix2postfix' ? curPreset.infix : curPreset.expr;
        }
        computeInfixSim();
        renderInfixPanel();
        return;
      }

      var infPreset = target.closest('[data-infix-preset]');
      if (infPreset) {
        var pid = infPreset.getAttribute('data-infix-preset');
        var pr = INFIX_PRESETS.find(function (p) { return p.id === pid; });
        if (pr) {
          state.infix.presetId = pr.id;
          state.infix.mode = pr.mode;
          state.infix.expr = pr.expr;
          computeInfixSim();
          renderInfixPanel();
        }
        return;
      }

      if (target.id === 'infix-run-btn') {
        var inp = document.getElementById('infix-input');
        if (inp) state.infix.expr = inp.value;
        state.infix.presetId = '';
        computeInfixSim();
        renderInfixPanel();
        return;
      }

      if (target.id === 'infix-convert-eval-btn') {
        var inpCE = document.getElementById('infix-input');
        var rawCE = inpCE ? inpCE.value : state.infix.expr;
        var conv = runInfixToPostfix(rawCE);
        if (!conv.ok) {
          state.infix.sim = conv;
          renderInfixPanel();
          return;
        }
        state.infix.presetId = '';
        state.infix.mode = 'eval';
        state.infix.expr = conv.postfixSpaced;
        computeInfixSim();
        renderInfixPanel();
        return;
      }

      // Simulator 2: Circular Queue events
      var cqPreset = target.closest('[data-cq-preset]');
      if (cqPreset) {
        var cqId = cqPreset.getAttribute('data-cq-preset');
        var cqObj = CQUEUE_PRESETS.find(function (p) { return p.id === cqId; });
        if (cqObj) {
          state.cqueue.presetId = cqObj.id;
          state.cqueue.size = cqObj.size;
          state.cqueue.initFront = cqObj.initFront;
          state.cqueue.initRear = cqObj.initRear;
          state.cqueue.initItems = cqObj.initItems.slice();
          state.cqueue.opsText = cqObj.opsText;
          computeCQueueSim();
          renderCQueuePanel();
        }
        return;
      }

      if (target.id === 'cq-run-btn') {
        var szEl = document.getElementById('cq-size-input');
        var opsEl = document.getElementById('cq-ops-input');
        var newSz = Math.max(3, Math.min(12, parseInt(szEl.value, 10) || 5));
        if (newSz !== state.cqueue.size) {
          state.cqueue.initFront = -1;
          state.cqueue.initRear = -1;
          state.cqueue.initItems = new Array(newSz).fill(null);
        }
        state.cqueue.size = newSz;
        state.cqueue.opsText = opsEl ? opsEl.value : '';
        state.cqueue.presetId = '';
        computeCQueueSim();
        renderCQueuePanel();
        return;
      }

      if (target.id === 'cq-quick-enq' || target.id === 'cq-quick-deq') {
        var qvEl = document.getElementById('cq-quick-val');
        var opsInput = document.getElementById('cq-ops-input');
        var baseOps = opsInput ? opsInput.value.trim() : state.cqueue.opsText.trim();
        var addOp = target.id === 'cq-quick-enq' ? 'Enq(' + (qvEl && qvEl.value.trim() ? qvEl.value.trim() : '1') + ')' : 'Deq';
        state.cqueue.opsText = baseOps ? baseOps + ', ' + addOp : addOp;
        state.cqueue.presetId = '';
        computeCQueueSim();
        state.cqueue.stepIdx = state.cqueue.sim.steps.length - 1;
        renderCQueuePanel();
        return;
      }

      if (target.id === 'cq-clear-init') {
        state.cqueue.presetId = '';
        state.cqueue.initFront = -1;
        state.cqueue.initRear = -1;
        state.cqueue.initItems = new Array(state.cqueue.size).fill(null);
        computeCQueueSim();
        renderCQueuePanel();
        return;
      }

      // Simulator 3: BST & AVL events
      var trMode = target.closest('[data-tree-mode]');
      if (trMode) {
        state.tree.mode = trMode.getAttribute('data-tree-mode');
        computeTreeSim();
        renderTreePanel();
        return;
      }

      var trPreset = target.closest('[data-tree-preset]');
      if (trPreset) {
        var trId = trPreset.getAttribute('data-tree-preset');
        var trObj = TREE_PRESETS.find(function (p) { return p.id === trId; });
        if (trObj) {
          state.tree.presetId = trObj.id;
          state.tree.mode = trObj.defaultMode;
          state.tree.keysText = trObj.keysText;
          computeTreeSim();
          renderTreePanel();
        }
        return;
      }

      if (target.id === 'tree-run-btn') {
        var tkEl = document.getElementById('tree-keys-input');
        if (tkEl) state.tree.keysText = tkEl.value;
        state.tree.presetId = '';
        computeTreeSim();
        renderTreePanel();
        return;
      }

      // Simulator 4: Hashing events
      var hMethod = target.closest('[data-hash-method]');
      if (hMethod) {
        state.hash.method = hMethod.getAttribute('data-hash-method');
        computeHashSim();
        renderHashPanel();
        return;
      }

      var hPreset = target.closest('[data-hash-preset]');
      if (hPreset) {
        var hid = hPreset.getAttribute('data-hash-preset');
        var hObj = HASH_PRESETS.find(function (p) { return p.id === hid; });
        if (hObj) {
          state.hash.presetId = hObj.id;
          state.hash.method = hObj.method;
          state.hash.size = hObj.size;
          state.hash.h2R = hObj.h2R;
          state.hash.keysText = hObj.keysText;
          computeHashSim();
          renderHashPanel();
        }
        return;
      }

      if (target.id === 'hash-run-btn') {
        var hsEl = document.getElementById('hash-size-input');
        var hrEl = document.getElementById('hash-r-input');
        var hkEl = document.getElementById('hash-keys-input');
        if (hsEl) state.hash.size = parseInt(hsEl.value, 10) || 10;
        if (hrEl) state.hash.h2R = parseInt(hrEl.value, 10) || 7;
        if (hkEl) state.hash.keysText = hkEl.value;
        state.hash.presetId = '';
        computeHashSim();
        renderHashPanel();
        return;
      }

      // Simulator 5: Graph Traversal events
      var gAlgo = target.closest('[data-graph-algo]');
      if (gAlgo) {
        state.graph.algo = gAlgo.getAttribute('data-graph-algo');
        computeGraphSim();
        renderGraphPanel();
        return;
      }

      var gPreset = target.closest('[data-graph-preset]');
      if (gPreset) {
        var gid = gPreset.getAttribute('data-graph-preset');
        var gObj = GRAPH_PRESETS.find(function (p) { return p.id === gid; });
        if (gObj) {
          state.graph.presetId = gObj.id;
          state.graph.graph = cloneVal(gObj);
          state.graph.algo = gObj.defaultAlgo;
          state.graph.startNode = gObj.defaultStart;
          state.graph.customEdges = gObj.edges.map(function (ed) {
            return ed.from + (gObj.directed ? '->' : '-') + ed.to + (ed.weight !== undefined ? ':' + ed.weight : '');
          }).join(', ');
          computeGraphSim();
          renderGraphPanel();
        }
        return;
      }

      if (target.id === 'graph-custom-btn') {
        var geEl = document.getElementById('graph-edges-input');
        var parsedG = parseCustomGraph(geEl ? geEl.value : '', false);
        if (!parsedG.ok) {
          state.graph.sim = parsedG;
          renderGraphPanel();
          return;
        }
        state.graph.presetId = '';
        state.graph.customEdges = geEl.value;
        state.graph.graph = parsedG.graph;
        state.graph.startNode = parsedG.graph.defaultStart;
        computeGraphSim();
        renderGraphPanel();
        return;
      }

      // Simulator 6: MST & Dijkstra events
      var mAlgo = target.closest('[data-mst-algo]');
      if (mAlgo) {
        state.mst.algo = mAlgo.getAttribute('data-mst-algo');
        computeMstSim();
        renderMstPanel();
        return;
      }

      var mPreset = target.closest('[data-mst-preset]');
      if (mPreset) {
        var mid = mPreset.getAttribute('data-mst-preset');
        var mObj = MST_PRESETS.find(function (p) { return p.id === mid; });
        if (mObj) {
          state.mst.presetId = mObj.id;
          state.mst.graph = cloneVal(mObj);
          state.mst.algo = mObj.algo;
          state.mst.startNode = mObj.start;
          state.mst.customEdges = mObj.edges.map(function (ed) {
            return ed.from + (mObj.directed ? '->' : '-') + ed.to + ':' + ed.weight;
          }).join(', ');
          computeMstSim();
          renderMstPanel();
        }
        return;
      }

      if (target.id === 'mst-custom-btn') {
        var meEl = document.getElementById('mst-edges-input');
        var parsedM = parseCustomGraph(meEl ? meEl.value : '', false);
        if (!parsedM.ok) {
          state.mst.sim = parsedM;
          renderMstPanel();
          return;
        }
        state.mst.presetId = '';
        state.mst.customEdges = meEl.value;
        state.mst.graph = parsedM.graph;
        state.mst.startNode = parsedM.graph.defaultStart;
        computeMstSim();
        renderMstPanel();
        return;
      }
    });

    workbench.addEventListener('change', function (e) {
      if (e.target.id === 'graph-start-select') {
        state.graph.startNode = e.target.value;
        computeGraphSim();
        renderGraphPanel();
      } else if (e.target.id === 'mst-start-select') {
        state.mst.startNode = e.target.value;
        computeMstSim();
        renderMstPanel();
      }
    });
  }

  /* =========================================================================
   * 12. EXPORTS & BOOTSTRAP
   * ========================================================================= */

  var LAB_ENGINES = {
    INFIX_PRESETS: INFIX_PRESETS,
    CQUEUE_PRESETS: CQUEUE_PRESETS,
    TREE_PRESETS: TREE_PRESETS,
    HASH_PRESETS: HASH_PRESETS,
    GRAPH_PRESETS: GRAPH_PRESETS,
    MST_PRESETS: MST_PRESETS,
    runInfixToPostfix: runInfixToPostfix,
    runPostfixEval: runPostfixEval,
    runCircularQueue: runCircularQueue,
    runTreeSequence: runTreeSequence,
    runHashing: runHashing,
    runGraphTraversal: runGraphTraversal,
    runDijkstra: runDijkstra,
    runKruskal: runKruskal,
    runPrim: runPrim
  };

  if (typeof window !== 'undefined') {
    window.DSA_LAB_ENGINES = LAB_ENGINES;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = LAB_ENGINES;
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', function () {
      initThemeToggle();
      initPomodoro();
      wireEvents();
      switchSim('infix');
      renderVisualSheets();
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);
