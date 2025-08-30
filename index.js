const inputSlider = document.querySelector("[data-lengthslider]"); // slider input 
const lengthDisplay = document.querySelector("[data-length]") ;
const passwordDisplay = document.querySelector("[data-passwordDisplay]");
const copyBtn = document.querySelector("[data-copy]");
const copyMsg = document.querySelector("[data-copyMsg]");
const uppercase = document.querySelector("#uppercase");
const lowercase = document.querySelector("#lowercase");
const numbers = document.querySelector("#numbers");
const symbols = document.querySelector("#symbols");
const indicator = document.querySelector("[data-indicator]");
const generateBtn = document.querySelector(".generate-button");
const allCheckbox = document.querySelectorAll("input[type='checkbox']");
const symbolString = `!"#$%&'()*+,-./:;<=>?@[\\]^_\`{|}~`;



let password = "";
let passwordLength = 10;
let checkCount = 0;
handleslider();


// slider ke value ko change krna according to password length;
function handleslider(){
    inputSlider.value = passwordLength;
    lengthDisplay.innerHTML= passwordLength;
}
// indicator ke color ko changr krna h according to strong or weak 
function setIndicator(color){
    indicator.style.background = color;
}
// ye random num generate krta h , basically bs ek formula h jo uppercase lowercase number symbol nikalne me help krega  
function genRndInteger(min,max){
    return Math.floor(Math.random() * (max-min) ) + min;
}
// ye lowercase generate krta h 
function generateLowercase(){
   return String.fromCharCode( genRndInteger(97,123));
}
// uppercase generate krta h 
function generateUppercase(){
   return String.fromCharCode( genRndInteger(65,91));
}
// num,bers generate horhe 
function generateNumber() {
    return String.fromCharCode(genRndInteger(48, 58)); // '0'-'9'
}
//symbols 
function generateSymbol(){
    const random = genRndInteger(0,symbolString.length);
    return symbolString.charAt(random);
}

 // ye function password kaise h ye decide krta h , fir uske according setIndicator function me color bhej dete h 
function calcStrength(){
    let hasUpper = false;
     let hasLower = false;
      let hasNumber = false;
       let hasSymbol = false;
       if(uppercase.checked) hasUpper = true;
         if(lowercase.checked) hasLower= true;
           if(numbers.checked) hasNumber = true;
             if(symbols.checked) hasSymbol = true;


             if(hasUpper && hasLower && (hasNumber || hasSymbol) && passwordLength >= 8)
{
                setIndicator('#0f8');
             }
             else if((hasLower || hasUpper) && (hasNumber || hasSymbol) && passwordLength>=6){
                setIndicator('#ff8')
             }
             else{
                setIndicator('#f00');
             }

}

// ye function copy krne ke liye h ,    
async function copyContent(){
try{
await navigator.clipboard.writeText(passwordDisplay.value); // browser api to copy and await for things to be done 
copyMsg.innerText= "copied";
}
catch(e){
copyMsg.innerText = 'Failed';
}
copyMsg.classList.add("active");
setTimeout(()=>{
    copyMsg.classList.remove("active");

},3000)
}

// this checks kon kon se box marked h 
function handleCheckBoxChange(){
    checkCount =0;
    allCheckbox.forEach((checkbox)=>{
        if(checkbox.checked){
            checkCount++;
        }
    })

    if(passwordLength<checkCount){
        passwordLength = checkCount;
        handleslider();
    }
}
function shufflePassword(array){
for(let i=array.length-1;i>0;i--){
    const j = Math.floor(Math.random() * (i+1));
    const temp = array[i];
    array[i] = array[j];
    array[j] = temp;
}
let str = "";
array.forEach((elem)=>{
str+=elem;

})
return str;
}

// yha pe listener lgaye h , agr checkboxes me kuch bhi change hota h to wapas se count hoga using handleCheckBoxchange function 
allCheckbox.forEach((checkbox)=>{
checkbox.addEventListener('change',handleCheckBoxChange);
})

// jitna bhi password length hoga uske according slider chlega 
inputSlider.addEventListener('input', (e)=>{
    passwordLength = e.target.value;
    handleslider();
})

// agr password me koi value h to copy function chla do
copyBtn.addEventListener('click',()=>{
    if(passwordDisplay.value) copyContent();
})




generateBtn.addEventListener('click',()=>{
    if(checkCount <=0)
        return;
    
     if(passwordLength<checkCount){
        passwordLength = checkCount;
        handleslider();
    }

password="";
// if(uppercase.checked){
//     password+= generateUppercase();
// }
// if(lowercase.checked){
//     password+= generateLowercase();
// }
// if(numbers.checked){
//     password+= generatenumbers();
// }
// if(symbols.checked){
//     password+= generateSymbol();
// }
let funcArr = [];
if(uppercase.checked){
    funcArr.push(generateUppercase);

}
if(lowercase.checked){
    funcArr.push(generateLowercase);

}
if(numbers.checked){
    funcArr.push(generateNumber);

}
if(symbols.checked){
    funcArr.push(generateSymbol);

}

for(let i=0;i<funcArr.length;i++){
    password+= funcArr[i]();
}
for(let i=0;i<passwordLength- funcArr.length;i++){
    let randInx = genRndInteger(0,funcArr.length);
    password+= funcArr[randInx]();
}
password = shufflePassword(Array.from(password));
passwordDisplay.value= password;
calcStrength();


});
