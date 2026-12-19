const intersection = function(nums1 , nums2) {
    const map1 = {};
    const map2 = {};
    let result = [];

    for(let items of nums1){
        map1[items] = (map1[items] || 0) + 1;
    }

    for(let items of nums2){
        map2[items] = (map2[items] || 0) + 1
    }

    for(let key in map1){
        if(key in map2){
            result.push(Number(key))
        }
    }

    return result

}

console.log(intersection([1,2,2,1], [2,2])); // [2]
console.log(intersection([4,9,5], [9,4,9,8,4])); // [9 , 4] or [4 , 9]