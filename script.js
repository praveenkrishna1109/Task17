const division=(input1,input2)=>{
    return new Promise((success, reject)=>{
        console.log("Dividing "+input1+" by "+input2+"...")
        let output=input1/input2;
        if(input2!==0){
            success("Result: " + output);
        } else {
            reject("Error: Division by Zero is not allowed");
        }
    });
};

const testDivision = () => {
    division(18, 2)
        .then(data => console.log(data)).catch(error => console.log(error))
        .then(() => division(20, 4))
        .then(data => console.log(data)).catch(error => console.log(error))
        .then(() => division(7, 0))
        .then(data => console.log(data)).catch(error => console.log(error))
        .then(() => division(100, 5))
        .then(data => console.log(data)).catch(error => console.log(error))
        .then(() => division(50, 10))
        .then(data => console.log(data)).catch(error => console.log(error));
};
testDivision();