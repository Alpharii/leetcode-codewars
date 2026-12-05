function resultingString(s: string): string {
    const alphabet = [... 'abcdefghijklmnopqrstuvwxyz'];
    let char = s.split('')

    for(let i =0; i<char.length; i++){
        const nextCharIndex = alphabet.indexOf(char[i + 1]) + 1 || -2
        if(alphabet.indexOf(char[i]) + 1 === nextCharIndex - 1 || char[i] == "z" && char[i+1] == "a"){
            char.splice(i, 2)
            if(i !== 0){
                i = i-2
            } else i--
        } else if(alphabet.indexOf(char[i]) + 1 === nextCharIndex + 1 || char[i] == "a" && char[i+1] == "z"){
            char.splice(i,2)
            if(i !== 0){
                i = i-2
            } else i--
        }
    }

    return char.join('')
    //map seluruh char ke arr
    //loop
    // prev char = alphabet.indexOf(s[i] - 1) || null
    // next char = alphabet.indexOf(s[i] + 1) || null

    //if s[i] == prev char
    // s = [..s, s[i], s[i-1]]

    //if s[i] == next char
    // s = [..s, s[i], s[i+1]]
};

// console.log(resultingString("adcb"))
console.log(resultingString("bcda"))
console.log(resultingString("zadb"))
// console.log(resultingString("aeeddcbddaaadce"))
// console.log(resultingString("gflkii"))

// kontol