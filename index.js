// Multi-step form navigation: NEXT moves to next tab, BACK goes back.
// Validates required fields in the visible step before allowing progression.

document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('regForm');
  const tabs = Array.from(document.querySelectorAll('.tabs .tab'));
  const stepIndicator = document.querySelector('.card-header .header-right');
  const stepText = document.querySelector('.card-body .step');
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
    stepText.textContent = `— STEP ${n} OF ${totalSteps}`;
    // progress: 0% at step1, 50% at step2, 100% at step3
    const percent = Math.round(((n-1)/(totalSteps-1))*100);
    stepIndicator.textContent = `${percent}% Complete`;

    const titles = {1: 'Personal Information', 2: 'Contact, Institution & Skill(s)', 3: 'Security'};
    const descs = {1: 'Tell us who you are. All fields marked * are required.', 2: 'How can we reach you and where are you from?', 3: 'Choose a secure password.'};
    sectionTitle.textContent = titles[n];
    sectionDesc.textContent = descs[n];

    // disable main back button when on first step
    const mainBack = document.getElementById('backBtn');
    if(mainBack) mainBack.disabled = (n === 1);
  }

  // allow clicking tabs to jump
  tabs.forEach((t,i)=> t.addEventListener('click', ()=> showStep(i+1)));

  // generic next buttons (ids starting with nextBtn)
  document.querySelectorAll('[id^="nextBtn"]').forEach(btn => {
    btn.addEventListener('click', ()=>{
      const visible = document.querySelector('.step-content[data-step="'+current+'"]');
      const required = visible.querySelectorAll('[required]');
      let ok = true;
      required.forEach(inp => {
        if(!inp.value.trim()){
          ok = false;
          inp.style.outline = '2px solid rgba(255,107,107,0.45)';
          setTimeout(()=> inp.style.outline = 'none', 1500);
        }
      });
      if(!ok){ alert('Please fill required fields in this step.'); return; }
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
    const required = form.querySelectorAll('[required]');
    let ok = true;
    required.forEach(inp => {
      if(!inp.value.trim()){
        ok = false;
        inp.style.outline = '2px solid rgba(255,107,107,0.45)';
        setTimeout(()=> inp.style.outline = 'none', 1500);
      }
    });
    if(!ok){ alert('Please fill required fields before submitting.'); return; }
    const p1 = form.querySelector('input[name="password"]');
    const p2 = form.querySelector('input[name="password2"]');
    if(p1 && p2 && p1.value !== p2.value){ alert('Passwords do not match.'); showStep(3); return; }

    // simulate submission
    alert('Registration complete — You are now part of AngilsTech.');
    form.reset();
    showStep(1);
  });

  // initialize UI
  showStep(1);
});