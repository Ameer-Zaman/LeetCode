var lengthOfLastWord = function(s) {
    s = s.trim(" ").replace(/\s+/g, " ");
    s = s.split(" ");
    const length = s.length - 1;
   
    return s[length].length
};

console.log(lengthOfLastWord("   fly me   to   the moon  "));
console.log(lengthOfLastWord("luffy is still joyboy"))