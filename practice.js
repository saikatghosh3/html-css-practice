// for loop 

for(let i = 0; i<= 10; i++){
     console.log(i)
}

// print the numbers by 2 increment
for(let i = 0; i<= 10; i+=2){
     console.log(i)
}

// print number higher to lower 
for(let i = 10; i> 0; i--){
     console.log(i)
}

// inside for if condition 
for( i = 7; i<=100; i++){
    if(i %7 === 0){
        console.log(i);
    }
}

// console.log(i)

// here i will not work because it is outside scope 


// if we want to make it work then the code will be 

let i = 7; 
for(; i<=100;i++){
    if(i % 7 === 0 ){
        console.log(i)
    }
}
console.log(`outside i ${i}`);

// and output will be :
// 7
// 14
// 21
// 28
// 35
// 42
// 49
// 56
// 63
// 70
// 77
// 84
// 91
// 98
// outside i 101

// why because loop will check  1 time extra. and it will print  