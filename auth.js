function register(){
  localStorage.setItem(u.value, JSON.stringify({password:p.value, history:[]}))
  location.href="index.html"
}
function login(){
  let d=JSON.parse(localStorage.getItem(u.value))
  if(!d||d.password!==p.value)return alert("Gagal")
  localStorage.setItem("user",u.value)
  location.href="app.html"
}