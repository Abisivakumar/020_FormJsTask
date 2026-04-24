let form=document.createElement("lable");
let input=document.createElement("input")
let br=document.createElement("br");
let br2=document.createElement("br");
let output=document.createElement("h1")
form.innerText="Name : ";
// document.body.append(form,input,br,br2);
form.style.fontSize="35px";
input.style.position="relative"
input.style.marginLeft="145px"
input.style.top="48px"
input.style.width="240px"
input.style.height="25px"
// form.style.margin="100px"
form.style.position="relative"
form.style.left="100px"
form.style.top="50px"


let age=document.createElement("lable");
let input1=document.createElement("input");
let br3=document.createElement("br");
let br4=document.createElement("br");
age.innerText="Age :";
// document.body.append(age,input1,br3,br4);
age.style.fontSize="35px";
input1.style.marginLeft="80px"
input1.style.position="relative"
input1.style.top="55px"
input1.style.width="240px"
input1.style.height="25px"
age.style.marginLeft="100px"
age.style.position="relative"
age.style.top="60px"

let Email=document.createElement("lable");
let input2=document.createElement("input");
let br5=document.createElement("br");
let br6=document.createElement("br");
Email.innerText="Email : ";
// document.body.append(Email,input2,br5,br6);
Email.style.fontSize="35px";
Email.style.position="relative"
Email.style.top="70px"
Email.style.marginLeft="97px"
input2.style.marginLeft="50px"
input2.style.width="240px"
input2.style.height="25px"
input2.style.position="relative"
input2.style.top="60px"

let Address=document.createElement("lable");
let input3=document.createElement("input");
let br7=document.createElement("br");
let br8=document.createElement("br");
Address.innerText="Address : ";
// document.body.append(Address,input3,br7,br8);
Address.style.fontSize="35px";
input3.style.marginLeft="20px"
input3.style.width="240px"
input3.style.height="25px"
input3.style.position="relative"
input3.style.top="75px"
Address.style.position="relative"
Address.style.marginLeft="95px"
Address.style.top="80px"

let Contect=document.createElement("lable");
let input4=document.createElement("input");
let br9=document.createElement("br");
let br10=document.createElement("br");
Contect.innerText="Contect : ";
// document.body.append(Contect,input4,br9,br10);
Contect.style.fontSize="35px";
Contect.style.marginLeft="90px"
Contect.style.position="relative"
Contect.style.top="85px"
input4.style.marginLeft="30px"
input4.style.width="240px"
input4.style.height="25px"
input4.style.position="relative"
input4.style.top="80px"

let button=document.createElement("button");
let br11=document.createElement("br");
let br12=document.createElement("br");
button.innerText="Submit ";
// document.body.append(button,br11,br12);
button.style.color="blue";
button.style.width="150px";
button.style.fontSize="35px";
button.style.borderRadius="10px"
button.style.marginLeft="230px"
button.style.position="relative"
button.style.top="140px"

let box=document.createElement("div");
// document.body.append(box);
box.append(form,input,br,br2);
box.append(age,input1,br3,br4);
box.append(Email,input2,br5,br6);
box.append(Address,input3,br7,br8);
box.append(Contect,input4,br9,br10);
box.append(button,br11,br12);
document.body.append(box);
box.style.backgroundColor="red";
box.style.borderColor="black"
box.style.width="40vw";
box.style.height="80vh";
box.style.borderRadius="20px"
box.style.position="relative";
box.style.left="450px"
box.style.top="60px"

// box.style.position="relative";
// box.style.left="450px";
// box.style.bottom="230px"



// let box=document.createElement=("div");
// box.innerText="form"
// box.style.backgroundColor="red";
// box.style.width="50vw";
// box.style.height="96vh";
// box.style.textAlign="center";
// box.style.fontSize="45px";
