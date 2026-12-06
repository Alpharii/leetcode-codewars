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