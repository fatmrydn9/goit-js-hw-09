const form = document.querySelector('.feedback-form');

const storageKey = 'feedback-form-state';

let formData = {
  email: '',
  message: '',
};
form.addEventListener('input', event => {
  formData[event.target.name] = event.target.value.trim();

  localStorage.setItem(storageKey, JSON.stringify(formData));
});
const savedData = localStorage.getItem(storageKey);

if (savedData) {
  formData = JSON.parse(savedData);

  form.elements.email.value = formData.email || '';
  form.elements.message.value = formData.message || '';
}
form.addEventListener('submit', event => {
  event.preventDefault();

  if (!formData.email || !formData.message) {
    alert('Please fill in all fields!');
    return;
  }

  console.log(formData);

  localStorage.removeItem(storageKey);

  form.reset();

  formData = {
    email: '',
    message: '',
  };
});
