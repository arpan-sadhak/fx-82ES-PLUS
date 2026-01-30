// function lockZoom() {
//     const zoomLevel = window.devicePixelRatio || 1;
//     const scale = 0.8 / zoomLevel;
//     document.getElementById('wrapper').style.transform = `scale(${scale})`;
// }
// window.addEventListener('resize', lockZoom);
// window.addEventListener('load', lockZoom);
// --------------------------------------------------------------------------


class stack {
    data = [];
    length = 0;
    CI = -1;
    add(val) {
        this.data[this.length] = val;
        this.length++;
        this.CI++;
    }
    remove() {
        if (this.CI == this.length - 1) {
            this.data.pop();
            this.CI--;
            this.length--;
        }
        else {
            temp = this.CI;
            while (this.length - this.CI != 1) {
                data[this.CI] = data[this.CI + 1];
                this.CI++;
            }
            this.CI = temp - 1;
            this.length--;
            this.data.pop();
        }
    }
    clear() {
        this.data = [];
        this.length = 0;
        this.CI = -1;
    }
    calculate() {

    }
};

function precedence(op) {
    if (op === '+' || op === '-') return 1;
    if (op === '*' || op === '/' || op === '%') return 2;
    if (op === '^') return 3;
    return 0;
}

function isOperator(c) {
    return ['+', '-', '*', '/', '%', '^'].includes(c);
}

function infixToPostfix(expression) {
    let stack = [];
    let output = [];

    for (let i = 0; i < expression.length; i++) {
        let c = expression[i];

        if (/[a-zA-Z0-9]/.test(c)) {
            output.push(c);
        }

        else if (c === '(') {
            stack.push(c);
        }


        else if (c === ')') {
            while (stack.length && stack[stack.length - 1] !== '(') {
                output.push(stack.pop());
            }
            stack.pop();
        }

        else if (isOperator(c)) {
            while (
                stack.length &&
                precedence(stack[stack.length - 1]) >= precedence(c)
            ) {
                output.push(stack.pop());
            }
            stack.push(c);
        }
    }


    while (stack.length) {
        output.push(stack.pop());
    }

    return output;
}

function inFix() {
    let draft = math.data;
    let inFix = [];


    let A = 0;
    draft.forEach(element => {
        if (typeof (element) == 'number') {
            A = 10 * A + element;
        }
        else {
            inFix.push(A);
            A = 0;
            inFix.push(element);
        }
    });
    inFix.push(A);
    return inFix
}

function cal() {
    let a, b;
    let operationStack = [];
    let postFix = infixToPostfix(inFix());
    postFix.forEach(element => {
        if (isOperator(element)) {
            b = operationStack.pop();
            a = operationStack.pop();
            if (element === '+') operationStack.push(a + b);
            if (element === '-') operationStack.push(a - b);
            if (element === '*') operationStack.push(a * b);
            if (element === '/') operationStack.push(a / b);
            if (element === '%') operationStack.push(a % b);
        }
        else {
            operationStack.push(element);
        }
    });
    return operationStack.pop();
}



let math = new stack;

let cursor = document.getElementById('cursor');
{/*

// .
let point = document.body.childNodes[1].childNodes[3].childNodes[3].childNodes[33];
point.onclick =() => {
    math.add('.');
    console.log(point.innerText);
    cursor.append(point.innerText);

}
document.addEventListener("keypress", function(event) {
      if (event.key === ".") {
            math.add('.');
            console.log(point.innerText);
            cursor.append(point.innerText);
      }});
// 0
let zero = document.body.childNodes[1].childNodes[3].childNodes[3].childNodes[31];
zero.onclick =() => {
    console.log(zero.innerText);
    math.add(0);
    cursor.append(zero.innerText);
}
document.addEventListener("keypress", function(event) {
      if (event.key === "0") {
            math.add('0');
            console.log(zero.innerText);
            cursor.append(zero.innerText);
      }});
// 1
let one = document.body.childNodes[1].childNodes[3].childNodes[3].childNodes[21];
one.onclick =() => {
    math.add(1);
    console.log(one.innerText);
    cursor.append(one.innerText);
}
document.addEventListener("keypress", function(event) {
      if (event.key === "1") {
            math.add('1');
            console.log(one.innerText);
            cursor.append(one.innerText);
      }});
// 2
let two = document.body.childNodes[1].childNodes[3].childNodes[3].childNodes[23];
two.onclick =() => {
    math.add(2);
    console.log(two.innerText);
    cursor.append(two.innerText);

}
document.addEventListener("keypress", function(event) {
      if (event.key === "2") {
            math.add('2');
            console.log(two.innerText);
            cursor.append(two.innerText);
      }});
// 3
let three = document.body.childNodes[1].childNodes[3].childNodes[3].childNodes[25];
three.onclick =() => {
    math.add(3);
    console.log(three.innerText);
    cursor.append(three.innerText);

}
document.addEventListener("keypress", function(event) {
      if (event.key === "3") {
            math.add('3');
            console.log(three.innerText);
            cursor.append(three.innerText);
      }});
// 4
let four = document.body.childNodes[1].childNodes[3].childNodes[3].childNodes[11];
four.onclick =() => {
    math.add(4);
    console.log(four.innerText);
    cursor.append(four.innerText);

}
document.addEventListener("keypress", function(event) {
      if (event.key === "4") {
            math.add('4');
            console.log(four.innerText);
            cursor.append(four.innerText);
      }});
// 5
let five = document.body.childNodes[1].childNodes[3].childNodes[3].childNodes[13];
five.onclick =() => {
    math.add(5);
    console.log(five.innerText);
    cursor.append(five.innerText);
 
}
document.addEventListener("keypress", function(event) {
      if (event.key === "5") {
            math.add('5');
            console.log(five.innerText);
            cursor.append(five.innerText);
      }});

// 6
let six = document.body.childNodes[1].childNodes[3].childNodes[3].childNodes[15];
six.onclick =() => {
    math.add(6);
    console.log(six.innerText);
    cursor.append(six.innerText);

}
document.addEventListener("keypress", function(event) {
      if (event.key === "6") {
            math.add('6');
            console.log(six.innerText);
            cursor.append(six.innerText);
      }});

// 7
let seven = document.body.childNodes[1].childNodes[3].childNodes[3].childNodes[1];
seven.onclick =() => {
    math.add(7);
    console.log(seven.innerText);
    cursor.append(seven.innerText);

}
document.addEventListener("keypress", function(event) {
      if (event.key === "7") {
            math.add('7');
            console.log(seven.innerText);
            cursor.append(seven.innerText);
      }});
// 8
let eight = document.body.childNodes[1].childNodes[3].childNodes[3].childNodes[3];
eight.onclick =() => {
    math.add(8);
    console.log(eight.innerText);
    cursor.append(eight.innerText);
}
document.addEventListener("keypress", function(event) {
      if (event.key === "8") {
            math.add('8');
            console.log(eight.innerText);
            cursor.append(eight.innerText);
      }});
// 9
let nine = document.body.childNodes[1].childNodes[3].childNodes[3].childNodes[5];
nine.onclick =() => {
    math.add(9);
    console.log(nine.innerText);
    cursor.append(nine.innerText);
}
document.addEventListener("keypress", function(event) {
      if (event.key === "9") {
            math.add('9');
            console.log(nine.innerText);
            cursor.append(nine.innerText);
      }});
// AC
let AC = document.body.childNodes[1].childNodes[3].childNodes[3].childNodes[9];
AC.onclick = () => {
    console.clear();
    math.clear();
    cursor.innerText = '';
}
// del
let del = document.body.childNodes[1].childNodes[3].childNodes[3].childNodes[7];
del.onclick = () => {
    math.remove();
    console.log("removed");
    cursor.innerText = '';
    math.data.forEach(currentItem => {
        if (currentItem === '*') cursor.append(mul.innerText);
        else cursor.append(currentItem);
    });
}
// mul
let mul = document.body.childNodes[1].childNodes[3].childNodes[3].childNodes[17];
mul.onclick = () => {
    math.add('*');
    console.log(mul.innerText);
    cursor.append(mul.innerText);
}
document.addEventListener("keypress", function(event) {
      if (event.key === "*") {
            math.add('*');
            console.log(mul.innerText);
            cursor.append(mul.innerText);
      }});
// divi
let divi = document.body.childNodes[1].childNodes[3].childNodes[3].childNodes[19];
divi.onclick = () => {
    math.add('/');
    console.log(divi.innerText);
    cursor.append(divi.innerText);
};
document.addEventListener("keypress", function(event) {
      if (event.key === "/") {
            math.add('/');
            console.log(divi.innerText);
            cursor.append(divi.innerText);
      }});
// plus
let plus = document.body.childNodes[1].childNodes[3].childNodes[3].childNodes[27];
plus.onclick =()=>{
    math.add('+');
    console.log(plus.innerText);
    cursor.append(plus.innerText);
}; 
document.addEventListener("keypress", function(event) {
      if (event.key === "+") {
            math.add('+');
            console.log(plus.innerText);
            cursor.append(plus.innerText);
      }});
// subs
let subs = document.body.childNodes[1].childNodes[3].childNodes[3].childNodes[29];
subs.onclick = () => {
    math.add('-');
    console.log(subs.innerText);
    cursor.append(subs.innerText);
}
document.addEventListener("keypress", function(event) {
      if (event.key === "-") {
            math.add('-');
            console.log(subs.innerText);
            cursor.append(subs.innerText);
      }});

// ANS 
let answer=0;
let Ans = document.body.childNodes[1].childNodes[3].childNodes[3].childNodes[37];
// Ans.onclick = () => {
//     math.add(answer);
//     console.log(answer);
//     cursor.append(plus.innerText);
// }

// Equals to
let equal = document.body.childNodes[1].childNodes[3].childNodes[3].childNodes[39];
equal.onclick = () =>{
    answer = cal();
    cursor.innerText = answer;
    console.log(answer);
}
document.addEventListener("keypress", function(event) {
      if (event.key === "enter") {
            Ans = cal();
            cursor.innerText = Ans;
            console.log(answer);
      }});

*/}

let answer = 0;
document.querySelector('#digits').addEventListener('click', (event) => {
    if (event.target.parentNode.id == 'digits') {
        let which = event.target.childNodes[0].data;
        if (which === '=') {
            answer = cal();
            cursor.innerText = answer;
            console.log("ans:", answer);
        }
        else if (String(Number(which)) === 'NaN') {
            if (which === 'DEL') {
                math.remove();
                console.log("removed");
                cursor.innerText = '';
                math.data.forEach(currentItem => {
                    if (currentItem === '*') cursor.append("×");
                    else cursor.append(currentItem);
                });
            }
            else if (which === 'AC') {
                console.clear();
                math.clear();
                cursor.innerText = '';
            }
            else if (which === 'Ans') {
                math.add(answer);
                console.log(answer);
                cursor.append(answer);
            }
            else if (which === '×') {
                math.add('*');
                console.log('×');
                cursor.append(which);
            }
            else if (which === '×10') return;
            else {
                math.add(which);
                console.log(which);
                cursor.append(which);
            }
        }
        else if (String(Number(which)) !== 'NaN') {
            which = Number(which);
            math.add(which);
            console.log(which);
            cursor.append(which);
        }


        console.log("arr :", math.data);
    }
}, false)













