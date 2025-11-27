import jwt from 'jsonwebtoken';

export function maketoken(payload){
    return jwt.sign(payload,'rivals')
}