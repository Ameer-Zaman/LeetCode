var isValid = function(s) {
    const stack = [];
    const opposite = { ')' : '(' , '}' : '{' , ']' : '[' }
   
   for(let val of s){
        if(val === '(' || val === '{' || val === '['){
            stack.push(val);
        } else {
            if(stack.pop() !== opposite[val]) return false;
        }

   }

    return stack.length === 0;

};

console.log(isValid("({})"));