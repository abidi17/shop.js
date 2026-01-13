
    
    const plusBtn1 = document.querySelectorAll(".fa-plus-circle")
    console.log(plusBtn1)
 
    const quantity = document.querySelectorAll(".quantity")

   plusBtn1.forEach((btn,i) => {
btn.addEventListener("click" , () =>{
    quantity=quantity[i].textContent++;
    calcul();
})

        
    });
    const minusBtn = document.querySelectorAll(".fa-minus-circle")
    console.log(minusBtn)
    minusBtn.forEach((btn,i) => {
        btn.addEventListener("click" , () =>{
            quantity=quntity[i].textContent--
        })
    })
    const total =document.querySelectorAll(".total")
    console.log(total)
     const prix=document.querySelectorAll(".unit-price")

  function calcul(){
let tota =0;
     quantity.forEach((q,i) => { 
        let price = parseInt(prix[i].textContent)
        tota += price * parseInt(q.textContent)

     })
     total.textContent=tota+"$";

}
calcul();
    
