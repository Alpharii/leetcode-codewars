// 3732. Maximum Product of Three Elements After One Replacement
// Solved
// Medium
// Topics
// premium lock icon
// Companies
// Hint
// You are given an integer array nums.

// You must replace exactly one element in the array with any integer value in the range [-105, 105] (inclusive).

// After performing this single replacement, determine the maximum possible product of any three elements at distinct indices from the modified array.

// Return an integer denoting the maximum product achievable.

 

// Example 1:

// Input: nums = [-5,7,0]

// Output: 3500000

// Explanation:

// Replacing 0 with -105 gives the array [-5, 7, -105], which has a product (-5) * 7 * (-105) = 3500000. The maximum product is 3500000.

// Example 2:

// Input: nums = [-4,-2,-1,-3]

// Output: 1200000

// Explanation:

// Two ways to achieve the maximum product include:

// [-4, -2, -3] → replace -2 with 105 → product = (-4) * 105 * (-3) = 1200000.
// [-4, -1, -3] → replace -1 with 105 → product = (-4) * 105 * (-3) = 1200000.
// The maximum product is 1200000.
// Example 3:

// Input: nums = [0,10,0]

// Output: 0

// Explanation:

// There is no way to replace an element with another integer and not have a 0 in the array. Hence, the product of all three elements will always be 0, and the maximum product is 0.

 

// Constraints:

// 3 <= nums.length <= 105
// -105 <= nums[i] <= 105

function maxProduct(nums: number[]): number {
    const map = new Map()
    let j = 0
    let lowestKey = Infinity
    let lowestFlag = lowestKey

    for(let i = 0; i<nums.length; i++){
        if(j < 3){
            map.set(nums[i], (map.get(nums[i]) || 0) + 1)
            if(Math.abs(lowestKey) > Math.abs(nums[i])){
                lowestKey = Math.abs(nums[i])
                lowestFlag = nums[i]
            }
            j++
        } else if(Math.abs(nums[i]) > Math.abs(lowestKey)){
            if(map.get(lowestFlag) > 1) {
                map.set(lowestFlag, map.get(lowestFlag) - 1)
            } else {
                map.delete(lowestFlag)
            }

            const [key1, key2] = map.keys()
            lowestKey = Math.abs(key1)
            lowestFlag = key1
            if (Math.abs(key2) < lowestKey) {
                lowestKey = Math.abs(key2);
                lowestFlag = key2;
            }
            if (Math.abs(nums[i]) < lowestKey) {
                lowestKey = Math.abs(nums[i]);
                lowestFlag = nums[i];
            }
            map.set(nums[i], (map.get(nums[i]) || 0) + 1)
        }
    }

    let sum = 1
    let isMultiplied = false

    for (let i = 0; i < 3; i++) {
        for (const [key, freq] of map) {
            if (freq > 0) {
                if(Math.abs(key) === lowestKey && freq > 0 && !isMultiplied){
                    sum *= 100000
                    isMultiplied = true
                }    
                else sum *= key
                map.set(key, freq - 1);
            }
        }
    }


    return Math.abs(sum)
};

console.log(maxProduct([-5,7,0]))
console.log(maxProduct([0,10,0]))
console.log(maxProduct([-4,-2,-1,-3]))
console.log(maxProduct([-800,212,116,967,534]))