// challenge1
function challenge1(width, height) {
    let rectangleString = '';
    if (width > 0 && height > 0) {
        for (let i = 0; i < height; i++) {
            for (let j = 0; j < width; j++) {
                rectangleString += '*';
            }
            rectangleString += '\n';
        }
    }
    return rectangleString;
}

// challenge2
function challenge2(array){
    for(let i=0; i<array.length/2; i++){
        let temp = array[i];
        array[i] = array[array.length-1-i];
        array[array.length-1-i] = temp;
    }
    return array;
}

// challenge3
function challenge3(array){
    if (array.length === 0) return 0;
    let sum = 0;
    for (let i = 0; i < array.length; i++) {
        sum += array[i];
    }
    return sum / array.length;
}

// challenge4
function challenge4(text ,char){
    let count = 0;
    for(let i=0; i<text.length; i++){
        if(char === text[i]){
            count++;
        }
    }
    return count;
}

// challenge5
function challenge5(string){
    let count = 0;
    let wordLength = 0;
    for (let i = 0; i < string.length; i++) {
        if(string[i] !== ' ') {
            wordLength++;
        }else if(wordLength > 0) {
            count++;
            wordLength = 0;
        }
    }
    if (wordLength > 0) count++;
    return count;
}

// challenge6
function challenge6(array){
    if(array.length == 0){
        return "There is no vote";
    }
    let countA = 0, countB = 0, countC = 0;
    for(let i=0; i <array.length; i++){
        if(array[i] == "A"){
            countA++;
        }else if(array[i] == "B"){
            countB++;
        }else if(array[i] == "C"){
            countC++;
        }
    }
    let winner = [];
    if(countA >= countB && countA >= countC){
        winner += "A ";
    }
    if(countB >= countA && countB >= countC){
        winner += "B ";
    }
    if(countC >= countB && countC >= countA){
        winner += "C";
    }
    return winner;
}

// challenge1
console.log(challenge1(2,3));

// challenge2
let arr = [1,2,3,4,5];
console.log(challenge2(arr));

// challenge3
let score = [2,2,4,4,3];
console.log(challenge3(score));

// challenge4
let text = "hello world";
let char = "l"
console.log(challenge4(text, char));

// challenge5
let string = "I want to sleep";
console.log(challenge5(string));

// challenge6
let array = ['A','B','C'];
console.log(challenge6(array));