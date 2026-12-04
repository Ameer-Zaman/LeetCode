var majorityElement = function(nums) {
    let obj = {};

    for(let ele of nums){
        obj[ele] = (obj[ele] || 0) + 1;
    }

    const maxVal = Math.max(...Object.values(obj))
    const maxkey = Object.keys(obj).filter(key => obj[key] === maxVal)

    return Number(maxkey[0]);
};

console.log(majorityElement([3,2,3]))
console.log(majorityElement([2,2,1,1,1,2,2]))