// Multi-step form navigation: NEXT moves to next tab, BACK goes back.
// Validates required fields in the visible step before allowing progression.

document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('regForm');
  const tabs = Array.from(document.querySelectorAll('.tabs .tab'));
  const stepIndicator = document.querySelector('.card-header .header-right');
  const sectionTitle = document.querySelector('.card-body .section-title');
  const sectionDesc = document.querySelector('.card-body .section-desc');
  const totalSteps = 3;
  let current = 1;

  function showStep(n){
    current = n;
    document.querySelectorAll('.step-content').forEach(el => {
      el.hidden = (el.getAttribute('data-step') !== String(n));
    });
    tabs.forEach((t,i)=> {
      if(i+1 === n) t.classList.add('active'); else t.classList.remove('active');
    });

    const currentStepLabel = document.querySelector(`.step-content[data-step="${n}"] .step`);
    if(currentStepLabel) currentStepLabel.textContent = `STEP ${n} OF ${totalSteps}`;

    const percent = Math.round(((n-1)/(totalSteps-1))*100);
    if(stepIndicator) stepIndicator.innerHTML = `${percent}% <span>Complete</span>`;

    const titles = {1: 'School Identity', 2: 'Contact & Category', 3: 'Terms & Confirm'};
    const descs = {1: 'Tell us about your institution. All fields marked * are required.', 2: 'How can we reach you and which category is your school in?', 3: 'This is the final part, ensure you use a strong password for the institution.'};
    sectionTitle.textContent = titles[n];
    sectionDesc.textContent = descs[n];

    const mainBack = document.getElementById('backBtn');
    if(mainBack) mainBack.disabled = (n === 1);
  }

  function validateCurrentStep(){
    const visibleStep = document.querySelector(`.step-content[data-step="${current}"]`);
    if(!visibleStep) return true;

    const required = visibleStep.querySelectorAll('input[required], select[required], textarea[required]');
    let ok = true;

    required.forEach(inp => {
      let valid = true;
      if(inp.type === 'checkbox'){
        valid = inp.checked;
      } else {
        valid = !!inp.value.trim();
      }
      if(!valid){
        ok = false;
        inp.style.outline = '2px solid rgba(255,107,107,0.45)';
        inp.style.borderRadius = '4px';
        setTimeout(()=> {
          inp.style.outline = '';
          inp.style.borderRadius = '';
        }, 1500);
      }
    });

    return ok;
  }

  // allow clicking tabs to jump
  tabs.forEach((t,i)=> t.addEventListener('click', ()=> showStep(i+1)));

  // generic next buttons (ids starting with nextBtn)
  document.querySelectorAll('[id^="nextBtn"]').forEach(btn => {
    btn.addEventListener('click', ()=>{
      if(!validateCurrentStep()){
        alert('Please fill required fields in this step before moving on.');
        return;
      }
      if(current < totalSteps) showStep(current+1);
    });
  });

  // generic back buttons
  document.querySelectorAll('[id^="backBtn"]').forEach(btn => {
    btn.addEventListener('click', ()=>{
      if(current > 1) showStep(current-1);
    });
  });

  // final submit handler
  form.addEventListener('submit', function(e){
    e.preventDefault();
    if(!validateCurrentStep()){
      alert('Please fill required fields in this step before submitting.');
      return;
    }

    const p1 = form.querySelector('input[name="password"]');
    const p2 = form.querySelector('input[name="password2"]');
    if(p1 && p2 && p1.value !== p2.value){ alert('Passwords do not match.'); showStep(3); return; }

    alert('Registration complete — You are now part of AngilsTech.');
    form.reset();
    showStep(1);
  });

  // initialize UI
  showStep(1);
});