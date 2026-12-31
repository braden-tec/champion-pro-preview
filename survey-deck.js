(() => {
  const compare = document.getElementById('compare');
  if (compare) {
    const showSplit = () => {
      compare.parentElement.style.setProperty('--split', `${compare.value}%`);
      compare.setAttribute('aria-valuetext', `${compare.value}% worn, ${100 - compare.value}% refreshed`);
    };
    compare.hidden = false;
    document.querySelector('#compare-help span').hidden = false;
    compare.addEventListener('input', showSplit);
    showSplit();
  }

  const root = document.getElementById('quiz');
  const dock = root.dataset.lane === 'dock';
  const questions = [
    {
      title: dock ? 'What does your dock need?' : 'What are you planning?',
      choices: dock
        ? ['Replace worn decking', 'Renovate several areas', 'I’m not sure yet']
        : ['Replace my deck', 'Build a new deck', 'Compare repair and replacement']
    },
    {
      title: 'Where is the property?',
      fields: [
        { key: 'location', label: 'Town or ZIP code' },
        ...(dock ? [{ key: 'lake', label: 'Lake or waterfront location (optional)', optional: true }] : [])
      ]
    },
    {
      title: 'What would you like to change?',
      fields: [{ key: 'goals', label: dock ? 'Describe the worn areas' : 'Tell us about your ideal deck', multiline: true }]
    },
    {
      title: 'When would you like to start?',
      choices: ['As soon as possible', 'In the next few months', 'I’m planning ahead']
    },
    {
      title: 'Where are you in the planning process?',
      choices: ['Ready for an estimate', 'Comparing my options', 'Just exploring ideas']
    },
    {
      title: 'How can we reach you?',
      fields: [
        { key: 'name', label: 'Your name' },
        { key: 'email', label: 'Email address', type: 'email' },
        { key: 'phone', label: 'Phone number', type: 'tel' }
      ]
    }
  ];

  const panel = document.createElement('div');
  root.append(panel);
  let step = 0;
  const answers = new Map();

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function button(text, className, click) {
    const node = element('button', text, className);
    node.type = 'button';
    node.addEventListener('click', click);
    return node;
  }

  function go(index) {
    step = index;
    render();
    panel.querySelector('h3').focus({ preventScroll: true });
    root.scrollIntoView({ block: 'nearest' });
  }

  function validate(input) {
    const value = input.value.trim();
    if (!value && input.required) return 'Please fill in this field.';
    if (input.type === 'email' && (!input.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))) {
      return 'Use an email like name@example.com.';
    }
    if (input.type === 'tel' && !/^(?:\+?1[ .-]?)?(?:\(\d{3}\)|\d{3})[ .-]?\d{3}[ .-]?\d{4}$/.test(value)) {
      return 'Enter a 10-digit phone number with area code.';
    }
    return '';
  }

  function render() {
    const question = questions[step];
    panel.replaceChildren();
    const title = element('h3', question ? question.title : 'Your next steps');
    title.tabIndex = -1;
    title.id = 'question';
    if (!question) {
      answers.clear();
      panel.append(title, element('p', 'Your estimate request has not been sent. This form is not connected yet. No information was saved.'),
        button('Start again', 'button', () => go(0)));
      return;
    }

    const progress = element('progress');
    progress.max = questions.length;
    progress.value = step + 1;
    progress.setAttribute('aria-label', 'Estimate progress');
    const fields = element('div', '', 'fields');
    fields.setAttribute('role', question.choices ? 'radiogroup' : 'group');
    fields.setAttribute('aria-labelledby', title.id);
    const error = element('p', '', 'error');
    error.id = 'error';
    error.setAttribute('role', 'alert');
    const controls = [];
    function clearError() {
      error.textContent = '';
      for (const item of controls) {
        item.removeAttribute('aria-invalid');
        item.removeAttribute('aria-describedby');
      }
    }
    function fail(input, message) {
      error.textContent = message;
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', error.id);
      input.focus();
    }
    function next() {
      clearError();
      if (question.choices) {
        if (!answers.has(step)) return fail(controls[0], 'Choose one option to continue.');
      } else {
        for (const item of controls) {
          const message = validate(item);
          if (message) return fail(item, message);
        }
      }
      go(step + 1);
    }

    for (const text of question.choices || []) {
      const label = element('label', '', 'choice');
      const input = element('input');
      input.type = 'radio';
      input.name = 'choice';
      input.value = text;
      input.checked = answers.get(step) === text;
      input.addEventListener('change', () => {
        answers.set(step, text);
        clearError();
      });
      controls.push(input);
      label.append(input, text);
      fields.append(label);
    }
    for (const field of question.fields || []) {
      const input = element(field.multiline ? 'textarea' : 'input');
      if (!field.multiline) input.type = field.type || 'text';
      input.id = field.key;
      input.autocomplete = 'off';
      input.spellcheck = false;
      input.maxLength = field.multiline ? 1000 : 254;
      input.required = !field.optional;
      input.value = answers.get(field.key) || '';
      input.addEventListener('input', () => {
        answers.set(field.key, input.value);
        clearError();
      });
      const label = element('label', field.label);
      label.htmlFor = field.key;
      label.append(input);
      controls.push(input);
      fields.append(label);
    }
    fields.addEventListener('keydown', event => {
      if (event.key === 'Enter' && !event.isComposing && event.target.tagName === 'INPUT') {
        event.preventDefault();
        next();
      }
    });
    const actions = element('div', '', 'actions');
    if (step) actions.append(button('Back', 'back', () => go(step - 1)));
    actions.append(button(step === questions.length - 1 ? 'See next steps' : 'Continue', 'button', next));
    panel.append(element('p', `Step ${step + 1} of ${questions.length}`, 'label'), progress, title, fields, error, actions);
  }
  render();
})();