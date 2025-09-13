let result=0;
function calc(){
    let number1=parseFloat(document.getElementById("num1").value);
    let number2=parseFloat(document.getElementById("num2").value);
    // console.log(number1);
    // console.log(number2);
    let operator=document.getElementById("operators").value;
    // console.log(operator);
    let resultspan=document.getElementById("resultspan");

    if(isNaN(number1) || isNaN(number2)){
        resultspan.textContent="الرجاء إدخال ارقام صحيحة";
    }
    else{
        switch(operator){
            case "+":
                result = number1+number2;
                break;
            case "-":
                result = number1-number2;
                break;
            case "*":
                result = number1*number2;
                break;
            case "/":
                if(number2==0){
                     result="لا يمكن القسمة على صفر";
                }
               else{
                    result = number1/number2;
               }
                break;            
        }
           resultspan.textContent=result;
           document.getElementById("num1").value="";
           document.getElementById("num2").value="";
    }
}