let a=document.body;

let b=document.querySelector("#b")
b.textContent="Change to dark mode";

let cmode="light";

b.onclick = () => {
    console.log("Button clicked");

    if(cmode==="light")
    {
        a.style.backgroundColor="black";
        a.style.color="white";
        b.textContent="Change to light mode";
        cmode="dark";
    }
    else
    {
        a.style.backgroundColor="white";
        a.style.color="black";
        b.textContent="Change to dark mode";
        cmode="light";
    }
}