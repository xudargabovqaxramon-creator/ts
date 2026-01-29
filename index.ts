// Uy ishi

//  1- masala
const obj: object = { name: "kaxax", age: 12 };

function upperCaseKeys(obj: object): object {
  return Object.fromEntries(
    Object.entries(obj).map(([key, value]) => [key.toUpperCase(), value]),
  );
}

const data = { name: "Ali", age: 25, country: "Uzbekistan" };

// 2 - masala

function fizzBuzz(n: number): string[] {
  const result: string[] = [];

  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) result.push("FizzBuzz");
    else if (i % 3 === 0) result.push("Fizz");
    else if (i % 5 === 0) result.push("Buzz");
    else result.push(i.toString());
  }

  return result;
}

// 3- masala

function getPermutations(str: string): string[] {
  if (str.length <= 1) return [str];

  const result: string[] = [];

  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    const rest = str.slice(0, i) + str.slice(i + 1);

    for (const perm of getPermutations(rest)) {
      result.push(char + perm);
    }
  }

  return result;
}

// 4 -masala

function jsonDiff(obj1: object, obj2: object): object {
  const result: any = {};

  for (const key in obj2) {
    if (!(key in obj1) || (obj1 as any)[key] !== (obj2 as any)[key]) {
      result[key] = (obj2 as any)[key];
    }
  }

  return result;
}

const oldData = { name: "Ali", age: 25, city: "Toshkent" };
const newData = { name: "Ali", age: 26, country: "Uzbekistan" };

// 5 - masala

// function sortIPs(ips: string[]): string[] {
//   return ips.sort((a, b) => {
//     const aParts = a.split(".").map(Number);
//     const bParts = b.split(".").map(Number);

//     for (let i = 0; i < 4; i++) {
//       if (aParts[i] !== bParts[i]) {
//         return aParts[i] - bParts[i];
//       }
//     }
//     return 0;
//   });
// }

// console.log(
//   sortIPs(["192.168.1.1", "10.0.0.1", "172.16.0.1", "192.168.0.1"])
// );

// 6 -masala

// function compressString(str: string): string {
//   let result = "";
//   let count = 1;

//   for (let i = 1; i <= str.length; i++) {
//     if (str[i] === str[i - 1]) {
//       count++;
//     } else {
//       result += str[i - 1] + count;
//       count = 1;
//     }
//   }

//   return result;
// }

// console.log(compressString("aaabbcddd"));
// console.log(compressString("hhhello"));
// console.log(compressString("abcd"));

// // 7 -masala

// function isValidSudoku(board: number[][]): boolean {
//   const isValid = (nums: number[]) => {
//     const set = new Set<number>();
//     for (const n of nums) {
//       if (n === 0) continue;
//       if (set.has(n)) return false;
//       set.add(n);
//     }
//     return true;
//   };

//   // rows
//   for (let r = 0; r < 9; r++) {
//     if (!isValid(board[r])) return false;
//   }

//   // columns
//   for (let c = 0; c < 9; c++) {
//     const col = board.map(row => row[c]);
//     if (!isValid(col)) return false;
//   }

//   // 3x3 boxes
//   for (let br = 0; br < 9; br += 3) {
//     for (let bc = 0; bc < 9; bc += 3) {
//       const box: number[] = [];
//       for (let r = 0; r < 3; r++) {
//         for (let c = 0; c < 3; c++) {
//           box.push(board[br + r][bc + c]);
//         }
//       }
//       if (!isValid(box)) return false;
//     }
//   }

//   return true;
// }

// 8 - masala

function groupAnagrams(words: string[]): string[][] {
  const map: Record<string, string[]> = {};

  for (const word of words) {
    const key = word.split("").sort().join("");
    if (!map[key]) map[key] = [];
    map[key].push(word);
  }

  return Object.values(map);
}

// console.log(
//   groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])
// );

////-------------------- Amaliyot ------------------------------



// 1- masala


const arr: number[] = [21, 212, 32, 11];

function count(arr: number[]): number {
  return 3;
}

const str: string[] = ["sallom", "hi", "namaste"];

function length_str(str: string[]) {
  let res = [];
  for (let i = 0; i < str.length; i++) {
    let string = str[i];
    if (string !== undefined) {
      res.push(string.length);
    }
  }
  return res;
}


// -------------------------------------------------------

