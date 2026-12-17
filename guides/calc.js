// Rafe guides: pregnancy and breastfeeding calorie estimate.
// Mifflin-St Jeor (women) x activity, plus the Institute of Medicine / Dietary Guidelines add-on for the stage.
(function () {
  var form = document.getElementById('calc');
  if (!form) return;
  var ar = document.documentElement.lang === 'ar';
  var out = document.getElementById('calc-out');
  var units = form.querySelector('[name=units]');
  function fmt(n) { return Math.round(n).toLocaleString(ar ? 'ar-EG' : 'en-US'); }
  function setUnits() {
    var imp = units.value === 'imperial';
    form.querySelectorAll('[data-metric]').forEach(function (el) { el.hidden = imp; });
    form.querySelectorAll('[data-imperial]').forEach(function (el) { el.hidden = !imp; });
  }
  units.addEventListener('change', function () { setUnits(); run(); });
  setUnits();
  function v(name) { var el = form.querySelector('[name=' + name + ']'); return el ? parseFloat(el.value) : NaN; }
  function run() {
    var imp = units.value === 'imperial';
    var age = v('age');
    var kg = imp ? v('lb') * 0.45359237 : v('kg');
    var cm = imp ? (v('ft') * 12 + (v('in') || 0)) * 2.54 : v('cm');
    var act = v('activity');
    var add = v('stage');
    if (!(age > 13 && age < 60 && kg > 30 && kg < 250 && cm > 120 && cm < 220)) {
      out.innerHTML = '<p class="calc-hint">' + (ar ? 'أدخلي عمرك وطولك ووزنك لتظهر النتيجة.' : 'Enter your age, height and weight to see your estimate.') + '</p>';
      return;
    }
    var bmr = 10 * kg + 6.25 * cm - 5 * age - 161;
    var base = bmr * act;
    var total = base + add;
    out.innerHTML =
      '<p class="calc-big"><strong>' + fmt(Math.round(total / 10) * 10) + '</strong> ' + (ar ? 'سعرة حرارية في اليوم تقريبًا' : 'calories a day, roughly') + '</p>' +
      '<p class="calc-line">' + (ar ? 'احتياجك المعتاد: ' : 'Your usual need: ') + fmt(base) + (ar ? ' سعرة' : ' kcal') +
      ' &nbsp;+&nbsp; ' + (ar ? 'إضافة هذه المرحلة: ' : 'this stage adds: ') + fmt(add) + (ar ? ' سعرة' : ' kcal') + '</p>' +
      '<p class="calc-hint">' + (ar ? 'تقدير عام وليس نصيحة طبية. طبيبتك أو قابلتك أدرى بحالتك.' : 'A general estimate, not medical advice. Your doctor or midwife knows your situation best.') + '</p>';
  }
  form.addEventListener('input', run);
  form.addEventListener('submit', function (e) { e.preventDefault(); run(); });
  run();
})();
