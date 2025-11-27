import bcrypt, { hashSync } from 'bcrypt'

export const bcrypthash=async(monkey)=>{
    return hashSync(monkey,10)
}