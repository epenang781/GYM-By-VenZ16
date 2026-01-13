const days=["Senin","Selasa","Rabu","Kamis","Jumat","Sabtu","Minggu"]
const plan=["Chest","Leg","Arm","Back","Rest","Optional","Optional"]
const user=localStorage.getItem("user")
if(!user)location.href="index.html"

let now=new Date()
dayInfo.innerText=`Hari ke-${Math.floor((now-new Date(now.getFullYear(),0,1))/86400000)+1}`

let data=JSON.parse(localStorage.getItem(user))
days.forEach((d,i)=>{
  let div=document.createElement("div")
  div.innerHTML=`<b>${d}</b> - ${plan[i]}
  <button onclick="absen(${i},true)">✔</button>
  <button onclick="absen(${i},false)">✖</button>`
  schedule.appendChild(div)
})

function absen(i,yes){
  let alasan=""
  if(!yes && i<4) alasan=prompt("Alasan:")
  data.history.push({hari:days[i],hadir:yes,alasan})
  localStorage.setItem(user,JSON.stringify(data))
}

function logout(){
  localStorage.removeItem("user")
  location.href="index.html"
}