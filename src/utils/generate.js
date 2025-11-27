import otpGenerator from 'otp-generator';
export const generateotp=async()=>{
    return otpGenerator.generate(6, { upperCaseAlphabets: false, specialChars: false })
}