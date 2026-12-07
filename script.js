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

const testDivision=async()=>{
    try{
        console.log(await division(18,2));
    }catch (error){
        console.log(error);
    }
    try{
        console.log(await division(20,4));
    }catch (error){
        console.log(error);
    }
    try{
        console.log(await division(7,0));
    }catch (error){
        console.log(error);
    }
    try{
        console.log(await division(11,5));
    }catch (error){
        console.log(error);
    }
    try{
        console.log(await division(5,11));
    }catch (error){
        console.log(error);
    }
};
testDivision();






// const res= new Promise((success,reject)=>{
//     let input1=18
//     let input2=0
//     let output=(input1/input2)
//     if(input2!==0){
//         success("Result:"+ output)
//     }
//     else{
//         reject("Error:Division by Zero is not allowed")
//     }
// })
// res.then((data)=>{console.log(data)}).catch((data)=>{console.log(data);
// })




// function one(input1){
//     return new Promise((success,reject)=>{
//         input1=18
//         if(input1>0){
//             success(input1)
//         }
//         else{
//             reject("Not Possible")
//         }
//     })
// }
// function two(input2){
//     return new Promise((success,reject)=>{
//         input2=2
//         if(input2>=0){
//             success(input2)
//         }
//         else{
//             reject("Not Possible")
//         }
//     })
// }
// function division(input1,input2){
//     return new Promise((success, reject) => {
//         let output=input1/input2
//         if(input2!==0){
//             success("Result:"+output)
//         }
//         else{
//             reject("Error:Division by Zero is not allowed")
//         }
//     })
// }
// one().then((input1)=>{
//     console.log("First number is positive:"+input1)
//     return two()
//     .then((input2)=>{
//         console.log("Second number is good for our problem:"+input2);
//         return division(input1, input2)
//     });
// })
// .then((output)=>{
//     console.log(output);
// })
// .catch((error)=>{
//     console.log(error);
// });