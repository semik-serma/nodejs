import otpGenerator from 'otp-generator';
console.log(otpGenerator.generate(6, { upperCaseAlphabets: false, specialChars: false }))