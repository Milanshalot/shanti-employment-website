// Add real openings between the brackets, one line each, for example:
// { title: "Job title", place: "Location", salary: "Salary", need: "Qualification" },
var openings = [
];

var list = document.getElementById('jobs');
if (list && openings.length) {
  list.textContent = '';
  openings.forEach(function (job) {
    var card = document.createElement('div');
    [['h3', job.title], ['p', job.place], ['p', job.salary], ['p', job.need]].forEach(function (part) {
      var el = document.createElement(part[0]);
      el.textContent = part[1] || '';
      card.appendChild(el);
    });
    var link = document.createElement('a');
    link.className = 'btn';
    link.textContent = 'Apply on WhatsApp';
    link.href = 'https://wa.me/919760303723?text=' + encodeURIComponent('I want to apply for: ' + job.title);
    card.appendChild(link);
    list.appendChild(card);
  });
}

var form = document.getElementById('apply');
if (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    function value(id) { return document.getElementById(id).value.trim(); }
    var text = 'Hello, I am looking for a job.\nName: ' + value('n') + '\nMobile: ' + value('m') +
      '\nQualification: ' + value('q') + '\nJob wanted: ' + value('j') + '\nExperience: ' + value('e');
    location.href = 'https://wa.me/919760303723?text=' + encodeURIComponent(text);
  });
}
