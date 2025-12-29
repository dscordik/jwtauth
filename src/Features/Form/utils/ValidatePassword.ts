export const validatePassword = (text:string):boolean => {
    const passwordLength = 12
    const passwordNumber = ['1','2','3','4','5','6','7','8','9']
    const passwordString = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'
        if (text.length <= passwordLength) {
            return false
        }
        if (!text.split('').some(item => passwordNumber.includes(item))) {
            return false
        }
        if (!text.split('').some(item => passwordString.includes(item))) {
            return false
        }

    return true
}