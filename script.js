//Part 1

const numArray = [47, 4, 86, 68, 71];
const strArray = ['apple', 'orange', 'grapes']

function sumArr(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}

function averageAr(arr) {
    let sum = sumArr(arr);
    return sum / arr.length;
}

function stringsLongerThanGivenN(arr, n) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i].length > n) {
            result.push(arr[i]);
        }
    }
    return result;
}

console.log(sumArr(numArray));
console.log(averageAr(numArray));
console.log(stringsLongerThanGivenN(strArray, 5))

// Part 2

const CSV = [
    { id: "42", name: "Bruce", occupation: "Knight", age: "41" },
    { id: "48", name: "Barry", occupation: "Runner", age: "25" },
    { id: "57", name: "Bob", occupation: "Fry Cook", age: "19" },
    { id: "63", name: "Blaine", occupation: "Quiz Master", age: "58" },
    { id: "7", name: "Bilbo", occupation: "None", age: "111" }
]

function arrSort(arr) {
    let sortedArr = [];
    for (let i = 0; i < arr.length; i++) {
        if (i == 0 || i > 0 && Number(arr[i].age) < Number(arr[i - 1].age)) {
            sortedArr.unshift(arr[i]);
        } else {
            if (Number(arr[i].age) < Number(sortedArr[i - 1].age)){
                let temp = sortedArr[i-1]
                sortedArr.pop();
                sortedArr.push(arr[i]);
                sortedArr.push(temp);
            } else {
                sortedArr.push(arr[i])
            }
                
        }

    }
    return sortedArr;
}

function ageUnder50(arr) {
    let age = []
    for (let x = 0; x < arr.length; x++) {
        if (Number(arr[x].age) > 50){
            age.push(arr[x]);
        }
    }
    return age;
}

function changeKey(arr) {
    let newArr = [];
    for (let i = 0; i < arr.length; i++) {
        arr[i].job = arr[i].occupation;
        delete arr[i].occupation;
        newArr.push(arr[i]);
    }
    return newArr;
}


function sumAges(arr) {
    let temp = []
    for (let i = 0; i < arr.length; i++) {
        temp.push(Number(arr[i].age));
    }
    let sum = temp.reduce((accumulator, currentValue) => accumulator + currentValue, 0,);
    return sum;
}

console.log(arrSort(CSV));
console.log(ageUnder50(CSV));
console.log(changeKey(CSV));
console.log(sumAges(CSV));
console.log(sumAges(CSV)/CSV.length);

//Part 3