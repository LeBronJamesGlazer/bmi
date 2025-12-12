document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('bmiForm');
  const result = document.getElementById('result');

  form.addEventListener('submit', (e) => {
    const weight = parseFloat(form.weight.value);
    let height = parseFloat(form.height.value);

    // Validation
    if (!weight || weight <= 0) {
      e.preventDefault();
      result.textContent = 'Please enter a valid positive weight (kg).';
      result.style.color = 'var(--red)';
      return;
    }
    if (!height || height <= 0) {
      e.preventDefault();
      result.textContent = 'Please enter a valid positive height (m or cm).';
      result.style.color = 'var(--red)';
      return;
    }

    // Convert cm to meters
    if (height > 3) height = height / 100;

    // Preview
    const bmi = weight / (height * height);
    const rounded = Math.round(bmi * 10) / 10;
    result.textContent = `Preview BMI: ${rounded} — submitting to server...`;
    result.style.color = 'var(--muted)';
  });
});