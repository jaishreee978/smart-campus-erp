// Load Data
let complaints = JSON.parse(localStorage.getItem("complaints")) || [];
let queries = JSON.parse(localStorage.getItem("queries")) || [];
let events = JSON.parse(localStorage.getItem("events")) || [
    {name:"Tech Fest", date:"10 Mar 2026", desc:"Annual Technical Festival", interested:0},
    {name:"Sports Day", date:"15 Mar 2026", desc:"Annual Sports Event", interested:0},
    {name:"Cultural Night", date:"20 Mar 2026", desc:"Music & Dance Event", interested:0}
];

function saveData() {
    localStorage.setItem("complaints", JSON.stringify(complaints));
    localStorage.setItem("queries", JSON.stringify(queries));
    localStorage.setItem("events", JSON.stringify(events));
}

// Portal Switch
function showStudent() {
    document.getElementById("studentPortal").classList.add("active");
    document.getElementById("adminPortal").classList.remove("active");
}

function showAdmin() {
    document.getElementById("adminPortal").classList.add("active");
    document.getElementById("studentPortal").classList.remove("active");
}

// Complaint
function submitComplaint() {
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let text = document.getElementById("complaint").value;

    complaints.push({name, roll, text, status:"Submitted"});
    saveData();
    displayComplaints();
}

function displayComplaints() {
    let list = document.getElementById("complaintList");
    list.innerHTML="";
    complaints.forEach(c=>{
        list.innerHTML += `
        <div class="card">
            <h3>${c.name} (${c.roll})</h3>
            <p>${c.text}</p>
            <span class="badge ${c.status.toLowerCase().replace(" ","")}">${c.status}</span>
        </div>`;
    });
}
displayComplaints();

// Events
function displayEvents() {
    let container=document.getElementById("events");
    container.innerHTML="";
    events.forEach((e,i)=>{
        container.innerHTML+=`
        <div class="card">
            <h3>${e.name}</h3>
            <p><b>Date:</b> ${e.date}</p>
            <p>${e.desc}</p>
            <button class="interested-btn" onclick="toggleInterest(${i})">
                Interested (${e.interested})
            </button>
        </div>`;
    });
}
displayEvents();

function toggleInterest(i){
    events[i].interested++;
    saveData();
    displayEvents();
}

// Search Events
function searchEvents(){
    let input=document.getElementById("eventSearch").value.toLowerCase();
    let container=document.getElementById("events");
    container.innerHTML="";
    events.forEach((e,i)=>{
        if(e.name.toLowerCase().includes(input)){
            container.innerHTML+=`
            <div class="card">
                <h3>${e.name}</h3>
                <p><b>Date:</b> ${e.date}</p>
                <p>${e.desc}</p>
                <button class="interested-btn" onclick="toggleInterest(${i})">
                    Interested (${e.interested})
                </button>
            </div>`;
        }
    });
}

// Query
function submitQuery(){
    let name=document.getElementById("qname").value;
    let roll=document.getElementById("qroll").value;
    let query=document.getElementById("query").value;
    queries.push({name,roll,query});
    saveData();
}

// Admin
function adminLogin(){
    let pass=document.getElementById("adminPassword").value;
    let stored=localStorage.getItem("adminPass");

    if(!stored){
        localStorage.setItem("adminPass",pass);
        alert("Password Set!");
    } else if(pass===stored){
        document.getElementById("adminLogin").style.display="none";
        document.getElementById("adminDashboard").style.display="block";
        loadAdmin();
    } else{
        alert("Wrong Password");
    }
}

function loadAdmin(){
    document.getElementById("totalComplaints").innerText=complaints.length;
    document.getElementById("totalQueries").innerText=queries.length;
    let totalInt=events.reduce((sum,e)=>sum+e.interested,0);
    document.getElementById("totalInterested").innerText=totalInt;

    let comp=document.getElementById("adminComplaints");
    comp.innerHTML="";
    complaints.forEach((c,i)=>{
        comp.innerHTML+=`
        <div class="card">
            <h3>${c.name} (${c.roll})</h3>
            <p>${c.text}</p>
            <select onchange="updateStatus(${i},this.value)">
                <option ${c.status==="Submitted"?"selected":""}>Submitted</option>
                <option ${c.status==="In Progress"?"selected":""}>In Progress</option>
                <option ${c.status==="Resolved"?"selected":""}>Resolved</option>
            </select>
        </div>`;
    });

    let q=document.getElementById("adminQueries");
    q.innerHTML="";
    queries.forEach(item=>{
        q.innerHTML+=`
        <div class="card">
            <h3>${item.name} (${item.roll})</h3>
            <p>${item.query}</p>
        </div>`;
    });
}

function updateStatus(i,value){
    complaints[i].status=value;
    saveData();
    displayComplaints();
}