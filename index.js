function convertBinary(){
    const input= document.getElementById('binaryInput').value;
    const output = document.getElementById('decimalOutput');
    const message = document.getElementById('message')

    output.textContent = '...';
    message.textContent =''

    if(input.length==0){
        message.textContent ="Enter a binary digit"
        message.style.color='red';
        return;
    }

    
    if(input.length!==8){
        message.textContent ="Must be 8 digits"
        message.style.color='red';
        return;
    }

    for(let num of input){
        if(num!=='0' && num!=='1'){
            message.textContent="Enter only 0s and 1s only"
            message.style.color='red';
            return;
        }
    }


    let decimal=0;
    let power = input.length-1;

    for(let i=0; i<input.length; i++){
        decimal+=Number(input[i])*Math.pow(2,power);
        power--;
    }

    output.textContent=decimal;
    message.textContent="Conversion suscessful";
    message.style.color='green';
}

function clearAll(){
    document.getElementById('binaryInput').value="";
    document.getElementById('decimalOutput').textContent="..."
    document.getElementById('message').textContent="";
}