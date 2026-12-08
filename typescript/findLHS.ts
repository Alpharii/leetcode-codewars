// 594. Longest Harmonious Subsequence
// Solved
// Easy
// Topics
// premium lock icon
// Companies
// We define a harmonious array as an array where the difference between its maximum value and its minimum value is exactly 1.

// Given an integer array nums, return the length of its longest harmonious subsequence among all its possible subsequences.

// Example 1:
// Input: nums = [1,3,2,2,5,2,3,7]
// Output: 5

// Explanation:
// The longest harmonious subsequence is [3,2,2,2,3].

// Example 2:
// Input: nums = [1,2,3,4]
// Output: 2

// Explanation:
// The longest harmonious subsequences are [1,2], [2,3], and [3,4], all of which have a length of 2.

// Example 3:
// Input: nums = [1,1,1,1]
// Output: 0

// Explanation:
// No harmonic subsequence exists.

function findLHS(nums: number[]): number {
    const freq = new Map()
    for (let i = 0; i < nums.length; i++) {
        freq.set(nums[i], (freq.get(nums[i]) ?? 0) + 1)
    }

    let longest = 0
    for(const [num, count] of freq){
        let nextNum = freq.get(num + 1)

        if(nextNum !== undefined){
            longest = Math.max(longest, nextNum + count)
        }
    }

    return longest
};

console.log(findLHS([3,1,2,2,5,2,3,7]))