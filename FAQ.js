
class QAItem {
  constructor(question, answer) {
    this.question = question;
    this.answer = answer;
    this.isOpen = false;
    this.element = null;
  }

  toggle() {
    this.isOpen = !this.isOpen;
    this.updateUI();
  }

  updateUI() {
    if (this.element) {
      if (this.isOpen) {
        this.element.classList.add('active');
      } else {
        this.element.classList.remove('active');
      }
    }
  }

  render() {
    const qaDiv = document.createElement('div');
    qaDiv.className = 'QA';
    this.element = qaDiv;

    const questionsDiv = document.createElement('div');
    questionsDiv.className = 'questions';

    const questionTitle = document.createElement('h2');
    questionTitle.textContent = this.question;

    const toggleButton = document.createElement('button');
    toggleButton.setAttribute('aria-label', 'Toggle answer');
    toggleButton.innerHTML = `
      <i class="fa-solid fa-plus"></i>
      <i class="fa-solid fa-xmark"></i>
    `;

    questionsDiv.appendChild(questionTitle);
    questionsDiv.appendChild(toggleButton);

    const answersDiv = document.createElement('div');
    answersDiv.className = 'answers';

    const answerText = document.createElement('p');
    answerText.textContent = this.answer;

    answersDiv.appendChild(answerText);

    qaDiv.appendChild(questionsDiv);
    qaDiv.appendChild(answersDiv);

    questionsDiv.addEventListener('click', () => this.toggle());
    return qaDiv;
  }

  close() {
    this.isOpen = false;
    this.updateUI();
  }
}

class FAQManager {
  constructor(containerId, allowMultipleOpen = true) {
    this.container = document.getElementById(containerId);
    this.qaItems = [];
    this.allowMultipleOpen = allowMultipleOpen;
  }

  addItem(question, answer) {
    const qaItem = new QAItem(question, answer);
    
    if (!this.allowMultipleOpen) {
      const originalToggle = qaItem.toggle.bind(qaItem);
      qaItem.toggle = () => {
        const wasOpen = qaItem.isOpen;
        this.closeAll();
        if (!wasOpen) {
          originalToggle();
        }
      };
    }
    
    this.qaItems.push(qaItem);
  }

  closeAll() {
    this.qaItems.forEach(item => item.close());
  }

  render() {
    if (!this.container) {
      console.error('Container not found');
      return;
    }

    this.qaItems.forEach((item, index) => {
      const qaElement = item.render();
      this.container.appendChild(qaElement);

      if (index < this.qaItems.length - 1) {
        const hr = document.createElement('hr');
        this.container.appendChild(hr);
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const faqManager = new FAQManager('content', true);

  faqManager.addItem(
    'What is Object-Oriented Programming?',
    'Object-Oriented Programming (OOP) is a programming paradigm that organizes code into objects containing both data and methods. It promotes code reusability, modularity, and maintainability through concepts like encapsulation, inheritance, and polymorphism.'
  )

  faqManager.addItem(
    'How does this FAQ system work?',
    'This FAQ system uses JavaScript classes to create modular, reusable components. Each question-answer pair is an instance of the QAItem class, which handles its own state and rendering. The FAQManager class orchestrates all items and manages their interactions.'
  );

  faqManager.addItem(
    'What are the benefits of using classes?',
    'Using classes provides better code organization, encapsulation of related data and methods, easier testing and debugging, and the ability to create multiple instances with shared behavior. It makes the codebase more maintainable and scalable.'
  );

  faqManager.render();
});