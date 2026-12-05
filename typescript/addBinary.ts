// 67. Add Binary
// Solved
// Medium
// Topics
// premium lock icon
// Companies
// Given two binary strings a and b, return their sum as a binary string.

 

// Example 1:

// Input: a = "11", b = "1"
// Output: "100"
// Example 2:

// Input: a = "1010", b = "1011"
// Output: "10101"
 

// Constraints:

// 1 <= a.length, b.length <= 104
// a and b consist only of '0' or '1' characters.
// Each string does not contain leading zeros except for the zero itself.

function addBinary(a: string, b: string): string {
    let longest = Math.max(a.length, b.length)
    let aLen = Number(a.length -1)
    let bLen = Number(b.length -1)
    let result = ""
    let temp = false

    for(let i = 0; i < longest; i++){
        while (temp === true){
            if(a[aLen- i] === "1" && b[bLen - i] === "1"){
                result += "1"
                temp = true
                i++
            } else if (a[aLen- i] === "0" && b[bLen - i] === "0"){
                result += "1"
                temp = false
                i++
            } else if(a[aLen- i] === "1" ||  b[bLen - i] === "1") {
                result += "0"
                temp = true
                i++
            } else {
                result += 1
                temp = false
                i++
            }
        }

        if (a[aLen- i] === "1" && b[bLen - i] === "1"){
            temp = true
            result += "0"
        } else if (a[aLen- i] === "0" && b[bLen - i] === "0"){
            result += "0"
            temp = false
        } else if(a[aLen- i] === "1" ||  b[bLen - i] === "1") {
            result += "1"
            temp = false
        } else if(a[aLen- i] === "0" ||  b[bLen - i] === "0") {
            result += "0"
            temp = false
        }
    }

    if(temp === true){
        result += "1"
    }

    return result.split("").reverse().join('')
};

//izin jago