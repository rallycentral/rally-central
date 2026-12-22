const schools = [
  {name:"Grove",mascot:"Ridgerunners",city:"Grove, OK",state:"OK"},
  {name:"Jay",mascot:"Bulldogs",city:"Jay, OK",state:"OK"},
  {name:"Miami",mascot:"Wardogs",city:"Miami, OK",state:"OK"},
  {name:"Pryor",mascot:"Tigers",city:"Pryor, OK",state:"OK"},
  {name:"Vinita",mascot:"Hornets",city:"Vinita, OK",state:"OK"},
  {name:"Commerce",mascot:"Tigers",city:"Commerce, OK",state:"OK"},
  {name:"Columbus",mascot:"Titans",city:"Columbus, KS",state:"KS"},
  {name:"Pittsburg",mascot:"Purple Dragons",city:"Pittsburg, KS",state:"KS"},
  {name:"Carthage",mascot:"Tigers",city:"Carthage, MO",state:"MO"},
  {name:"Joplin",mascot:"Eagles",city:"Joplin, MO",state:"MO"},
  {name:"Neosho",mascot:"Wildcats",city:"Neosho, MO",state:"MO"},
  {name:"Bentonville",mascot:"Tigers",city:"Bentonville, AR",state:"AR"},
  {name:"Rogers",mascot:"Mounties",city:"Rogers, AR",state:"AR"}
];
let activeState = "all";
const search = document.getElementById("schoolSearch");
const results = document.getElementById("schoolResults");
const note = document.getElementById("resultsNote");
function renderSchools(){
  const q = search.value.trim().toLowerCase();
  const filtered = schools.filter(s => (activeState==="all" || s.state===activeState) &&
    [s.name,s.mascot,s.city,s.state].some(v=>v.toLowerCase().includes(q)));
  results.innerHTML = filtered.length ? filtered.map(s=>`
    <a class="school-card" href="mailto:hello@rallycentral.com?subject=${encodeURIComponent("I want to shop "+s.name+" "+s.state)}">
      <span class="school-state">${s.city.toUpperCase()} / ${s.state}</span>
      <strong>${s.name}</strong>
      <span class="school-mascot">${s.mascot.toUpperCase()} <span aria-hidden="true">↗</span></span>
    </a>`).join("") : `<p>No schools found. Try another school name, mascot, or city.</p>`;
  note.textContent = `${filtered.length} SAMPLE SCHOOL${filtered.length===1?"":"S"} SHOWN — DIRECTORY AND SCHOOL COLLECTIONS ARE BEING BUILT.`;
}
search.addEventListener("input",renderSchools);
document.querySelectorAll(".state-tab").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelector(".state-tab.active")?.classList.remove("active");
  btn.classList.add("active"); activeState=btn.dataset.state; renderSchools();
}));
const menu=document.querySelector(".menu-toggle");
menu.addEventListener("click",()=>{const nav=document.querySelector(".main-nav");const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
renderSchools();