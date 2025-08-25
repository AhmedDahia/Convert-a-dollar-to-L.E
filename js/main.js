
function converDoller(){
    let dollarInput = document.getElementById('dollarInput').value;
    let result = document.getElementById('result');

    result.innerHTML = dollarInput * 50 ;
   if(dollarInput <0){
    result.innerHTML = "The Number IS Negative"
   }else if(dollarInput == 0){
         result.innerHTML="Please Enter a Number Greater Than Zero";
   }

   
  

}