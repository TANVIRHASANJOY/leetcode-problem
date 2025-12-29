var isPalindrome = function(x) {
  // Negative numbers are not palindrome
  if (x < 0) return false;

  let original = x;
  let reversed = 0;

  while (x > 0) {
    let digit = x % 10;              
    reversed = reversed * 10 + digit; 
    x = Math.floor(x / 10);         
  } 

  return original === reversed;
};

// Examples
console.log(isPalindrome(121));  // true
console.log(isPalindrome(-121)); // false
console.log(isPalindrome(10));   // false
console.log(isPalindrome(7));    // true
