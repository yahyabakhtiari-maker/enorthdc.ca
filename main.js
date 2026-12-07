(function () {
  var y = document.getElementById("yr"); if (y) y.textContent = new Date().getFullYear();
  var t = document.querySelector(".nav-toggle"), m = document.getElementById("menu");
  if (t && m) t.addEventListener("click", function () {
    var open = m.classList.toggle("open"); t.setAttribute("aria-expanded", open);
  });
  var sel = document.getElementById("service");
  if (sel) { var q = new URLSearchParams(location.search).get("service"); if (q) sel.value = q; }
  var form = document.getElementById("quote");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(form);
    if (!d.get("name") || !d.get("email")) { form.reportValidity && form.reportValidity(); document.getElementById("formnote").textContent = "Please add your name and email."; return; }
    var svc = form.service.options[form.service.selectedIndex].text;
    var body = "Name: " + d.get("name") + "\nPhone: " + d.get("phone") + "\nEmail: " + d.get("email") +
      "\nService: " + svc + "\nProperty: " + d.get("address") + "\n\n" + d.get("message");
    location.href = "mailto:info@enorthdc.ca?subject=" + encodeURIComponent("Quote request: " + svc) + "&body=" + encodeURIComponent(body);
  });
})();
