let arr = "ceza1232nne2313p";

let ans = arr.split("").filter((ch)=>/[a-zA-Z]/.test(ch)).join("");
console.log(ans);
