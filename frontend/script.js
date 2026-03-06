async function generateWebsite(){

let prompt = document.getElementById("prompt").value;

let response = await fetch("http://127.0.0.1:8000/generate",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body: JSON.stringify({
description:prompt
})

});

let data = await response.json();

let iframe = document.getElementById("preview");

iframe.srcdoc = data.code;

}
function downloadSite(){

let iframe = document.getElementById("preview");

let htmlContent = iframe.srcdoc;

let blob = new Blob([htmlContent], {type: "text/html"});

let a = document.createElement("a");

a.href = URL.createObjectURL(blob);

a.download = "generated_website.html";

a.click();

}