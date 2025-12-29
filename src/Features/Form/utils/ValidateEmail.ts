export const validateEmail = (text:string):boolean => {
    const symbols = [`~`,`!`,`#`,`$`,`=`,`+`]
    const emailExample = 'example@gmail.com'
    const emailNeed = '@'
    if (text.length < emailExample.length) {
        return false
    }
    if (!text.includes(emailNeed)) {
        return false
    }
    for (const item of text) {
        if (symbols.includes(item) ) {
            return false
        }

    }
    return true
}
