const BASE_URL ="https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

const dropdowns=document.querySelectorAll(".dropdown select");
const btn=document.querySelector("form button");
const fromcurr=document.querySelector(".from select");
const tocurr=document.querySelector(".to select");
let msg=document.querySelector(".msg");


for(let select of dropdowns){
    for(currcode in countryList){
        let newoption=document.createElement("option");
        newoption.innerText=currcode;
        newoption.value=currcode;
        select.append(newoption);
        if(select.name==="from" && currcode==="USD"){
            newoption.selected="selected";
        }else if(select.name==="to" && currcode==="INR"){
            newoption.selected="selected";
        }
    }
    select.addEventListener("change",(evt)=>{
        updateFlag(evt.target);
    });
}

const updateExchange=async ()=>{
    let amt=document.querySelector(".amount input");
    let amtval=amt.value;
    console.log(amtval);
    if(amtval==="" || amtval < 1){
        amt.value="1";
        amtval=1;
    }

    const URL=`${BASE_URL}/${fromcurr.value.toLowerCase()}/${tocurr.value.toLowerCase()}.json`;
    let response= await fetch(URL);
    console.log(response);
    let data=await response.json();
    console.log(data);
    let rate=data[tocurr.value.toLowerCase()];

    let finalamount=rate*amtval;
    console.log(finalamount);

    msg.innerText=`${amtval} ${fromcurr.value} = ${finalamount} ${tocurr.value}`;
};


const updateFlag=(element)=>{
     let currcode=element.value;
     let countrycode=countryList[currcode];
     let newsrc=`https://flagsapi.com/${countrycode}/flat/64.png`;
     let img=element.parentElement.querySelector("img");
     img.src=newsrc;
};

btn.addEventListener("click",(evt)=>{
    evt.preventDefault();
    updateExchange();
});
window.addEventListener("load",()=>{
    updateExchange();
})


