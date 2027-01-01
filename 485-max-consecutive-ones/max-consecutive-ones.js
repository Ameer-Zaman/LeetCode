var findMaxConsecutiveOnes = function(nums) {
    let currentNum = 0;
    let maxCount = 0;
    let countVals = []

    for(let i = 0; i < nums.length; i++){
        currentNum = nums[i];

        if(currentNum === 1){
            maxCount++;
            countVals.push(maxCount);
        } else {
            maxCount = 0;
        }
    }

    return countVals.length === 0 ? 0 : Math.max(...countVals);
};

console.log(findMaxConsecutiveOnes([1,1,0,1,1,1]))