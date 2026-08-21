(function () {
    const displayEl = document.getElementById('display');
    let expression = '';   // raw, eval-safe string e.g. "12+34*5"
    let justEvaluated = false;
  
    function lastNumberSegment() {
      const parts = expression.split(/[+\-*/]/);
      return parts[parts.length - 1];
    }
  
    function formatDisplay(expr) {
      if (expr === '') return '0';
      const tokens = expr.match(/(\d+\.?\d*)|[+\-*/]/g) || [];
      return tokens.map(t => {
        if (/^[+\-*/]$/.test(t)) {
          const symbols = { '+': ' + ', '-': ' - ', '*': ' x ', '/': ' / ' };
          return symbols[t];
        }
        let [intPart, decPart] = t.split('.');
        intPart = intPart === '' ? '0' : Number(intPart).toLocaleString('en-US');
        return decPart !== undefined ? `${intPart}.${decPart}` : intPart;
      }).join('');
    }
  
    function render() {
      displayEl.textContent = formatDisplay(expression);
      displayEl.scrollLeft = displayEl.scrollWidth;
    }
  
    function appendNumber(d) {
      if (justEvaluated) { expression = ''; justEvaluated = false; }
      const last = lastNumberSegment();
      if (last === '0' && d === '0') return;
      if (last === '0') {
        expression = expression.slice(0, -1) + d;
      } else {
        // guard against absurdly long numbers
        if (last.replace('.', '').length >= 12) return;
        expression += d;
      }
      render();
    }
  
    function appendDecimal() {
      if (justEvaluated) { expression = ''; justEvaluated = false; }
      const last = lastNumberSegment();
      if (last.includes('.')) return;
      expression += last === '' ? '0.' : '.';
      render();
    }
  
    function appendOperator(op) {
      if (justEvaluated) { justEvaluated = false; }
      if (expression === '') {
        if (op === '-') expression = '-';
        render();
        return;
      }
      const lastChar = expression[expression.length - 1];
      if (/[+\-*/]/.test(lastChar)) {
        expression = expression.slice(0, -1) + op;
      } else {
        expression += op;
      }
      render();
    }
  
    function del() {
      justEvaluated = false;
      expression = expression.slice(0, -1);
      render();
    }
  
    function reset() {
      expression = '';
      justEvaluated = false;
      render();
    }
  
    function calculate() {
      if (expression === '') return;
      let expr = expression.replace(/[+\-*/]+$/, '');
      if (!/^-?[0-9.]+([+\-*/][0-9.]+)*$/.test(expr)) {
        displayEl.textContent = 'Error';
        expression = '';
        justEvaluated = true;
        return;
      }
      try {
        // eslint-disable-next-line no-eval
        let result = eval(expr);
        if (!isFinite(result)) throw new Error('bad result');
        result = Math.round(result * 1e10) / 1e10;
        expression = String(result);
        justEvaluated = true;
        render();
      } catch (e) {
        displayEl.textContent = 'Error';
        expression = '';
        justEvaluated = true;
      }
    }
  
    document.querySelectorAll('.key').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.num !== undefined) appendNumber(btn.dataset.num);
        else if (btn.dataset.op !== undefined) appendOperator(btn.dataset.op);
        else if (btn.dataset.action === 'decimal') appendDecimal();
        else if (btn.dataset.action === 'del') del();
        else if (btn.dataset.action === 'reset') reset();
        else if (btn.dataset.action === 'equals') calculate();
      });
    });
  
    document.addEventListener('keydown', (e) => {
      if (/^[0-9]$/.test(e.key)) appendNumber(e.key);
      else if (['+', '-', '*', '/'].includes(e.key)) appendOperator(e.key);
      else if (e.key === '.') appendDecimal();
      else if (e.key === 'Backspace') del();
      else if (e.key === 'Escape') reset();
      else if (e.key === 'Enter' || e.key === '=') calculate();
    });
  
    // ---- Theme switching ----
    const body = document.body;
    const toggle = document.getElementById('themeToggle');
    const themeNums = document.querySelectorAll('[data-theme-num]');
  
    function setTheme(n) {
      body.setAttribute('data-theme', n);
      themeNums.forEach(el => el.classList.toggle('active', el.dataset.themeNum === String(n)));
    }
  
    toggle.addEventListener('click', () => {
      const current = Number(body.getAttribute('data-theme')) || 1;
      const next = current >= 3 ? 1 : current + 1;
      setTheme(next);
    });
  
    themeNums.forEach(el => {
      el.addEventListener('click', () => setTheme(Number(el.dataset.themeNum)));
    });
  
    render();
  })();