const STORAGE_KEY = "iiit-bhopal-lost-found-posts";
const starterPosts = [
  {id:"demo1",type:"found",item:"Blue water bottle",category:"Other",location:"Academic Block entrance",date:"2026-11-27",description:"Found near the main entrance. Please identify the brand and any markings.",contact:"Campus help desk",contactMethod:"Visit the security desk",photo:""},
  {id:"demo2",type:"lost",item:"Student ID card",category:"ID Card",location:"Library study area",date:"2026-11-26",description:"Lost during the afternoon. Please return it to the owner or security desk.",contact:"A student",contactMethod:"Contact through campus office",photo:""},
  {id:"demo3",type:"found",item:"USB-C laptop charger",category:"Charger",location:"Computer lab corridor",date:"2026-11-25",description:"Black charger found after a lab session.",contact:"Finder",contactMethod:"Meet at campus security desk",photo:""}
];
let posts = loadPosts();
function loadPosts(){try{const saved=localStorage.getItem(STORAGE_KEY);return saved?JSON.parse(saved):starterPosts.slice()}catch{return starterPosts.slice()}}
function savePosts(){localStorage.setItem(STORAGE_KEY,JSON.stringify(posts))}
const grid=document.getElementById("itemGrid");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function render(){
 const q=document.getElementById("searchInput").value.toLowerCase();
 const type=document.getElementById("typeFilter").value;
 const cat=document.getElementById("categoryFilter").value.trim();
 const filtered=posts.filter(p=>(type==="all"||p.type===type)&&(cat==="all"||p.category===cat)&&[p.item,p.location,p.description,p.category].join(" ").toLowerCase().includes(q));
 document.getElementById("totalCount").textContent=posts.length;
 document.getElementById("foundCount").textContent=posts.filter(p=>p.type==="found").length;
 document.getElementById("lostCount").textContent=posts.filter(p=>p.type==="lost").length;
 document.getElementById("emptyState").classList.toggle("hidden",filtered.length>0);
 grid.innerHTML=filtered.map(p=>`<article class="item-card">
  <div class="item-photo">${p.photo?`<img src="${p.photo}" alt="${esc(p.item)}">`:"⌕"}</div>
  <div class="item-body"><div class="item-meta"><span class="tag ${p.type}">${p.type}</span><span class="category">${esc(p.category)}</span></div>
  <h3>${esc(p.item)}</h3><p>${esc(p.description||"No additional details provided.")}</p>
  <div class="item-location">⌖ ${esc(p.location)} · ${esc(p.date)}</div>
  <div class="item-contact">Contact: ${esc(p.contact)} · ${esc(p.contactMethod)}</div></div></article>`).join("");
}
["searchInput","typeFilter","categoryFilter"].forEach(id=>document.getElementById(id).addEventListener(id==="searchInput"?"input":"change",render));
document.getElementById("reportForm").addEventListener("submit",async e=>{
 e.preventDefault();const form=e.currentTarget;const data=new FormData(form);const file=data.get("photo");
 let photo="";
 if(file&&file.size){if(file.size>1200000){document.getElementById("formMessage").textContent="Please choose an image smaller than 1.2 MB.";return}photo=await new Promise(resolve=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.readAsDataURL(file)})}
 const post={id:Date.now().toString(),type:data.get("postType"),item:data.get("item").trim(),category:data.get("category"),location:data.get("location").trim(),date:data.get("date"),description:data.get("description").trim(),contact:data.get("contact").trim(),contactMethod:data.get("contactMethod").trim(),photo};
 posts.unshift(post);
 try{savePosts();render();form.reset();document.getElementById("formMessage").textContent="Your report has been added to this browser’s campus board.";document.getElementById("board").scrollIntoView({behavior:"smooth"})}
 catch{posts.shift();document.getElementById("formMessage").textContent="Could not save this post. Try a smaller photo."}
});
const dateField=document.querySelector('input[name="date"]'); if(dateField) dateField.valueAsDate=new Date();
document.getElementById("makeQr").addEventListener("click",()=>{
 const target=document.getElementById("qrcode");target.innerHTML="";
 if(typeof QRCode==="undefined"){target.textContent="QR library could not load. Check your internet connection.";return}
 new QRCode(target,{text:document.getElementById("qrMessage").value.trim()||"IIIT Bhopal Lost & Found",width:150,height:150,colorDark:"#102b46",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.M});
});
document.getElementById("printQr").addEventListener("click",()=>{
 const target=document.querySelector("#qrcode canvas, #qrcode img");
 if(!target){alert("Generate your QR code first.");return}
 const src=target.tagName==="CANVAS"?target.toDataURL("image/png"):target.src;
 const w=window.open("","_blank");w.document.write(`<html><head><title>IIIT Bhopal QR Tag</title><style>body{font-family:Arial;text-align:center;padding:30px}img{width:180px;height:180px}.sticker{border:1px dashed #777;padding:20px;display:inline-block}</style></head><body><div class="sticker"><h3>IIIT BHOPAL · RETURN THIS ITEM</h3><img src="${src}"><p>Scan to view return message</p></div><script>window.onload=()=>window.print()<\/script></body></html>`);w.document.close();
});
render();
