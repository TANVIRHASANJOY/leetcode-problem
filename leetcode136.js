
// 136. Single Number

var singleNumber = function(nums) {
    let single = 0;
    for(let i=0; i<nums.length; i++){
        single = single ^ nums[i];
    }
    return single;
};
console.log(nums[2,2,1,4,1])
