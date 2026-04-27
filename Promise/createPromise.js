


let a=10;
console.log(a)

let myPromise= new Promise((res,rej)=>{
    
    //   res()
    // rej()

    let flg=false;
    if(flg)
        res(6);
    else
        rej();
})


// myPromise.then((A)=>{
//     console.log("hello",A)
// }).catch(()=>{
//     console.log("error")
// })
myPromise.then((A)=>{
    console.log("hello",A)
},()=>{
    console.log("error")
})
console.log("...............");

myPromise.then(()=>{
 console.log("one");
},()=>{
  console.log("two");
})