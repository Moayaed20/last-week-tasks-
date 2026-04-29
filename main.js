const commenChar=(str1,str2)=>{
    str1=str1.split('')
    str2=str2.split('')
    let commenChar=[]
    for (let index = 0; index < str1.length; index++) {
        const element = str1[index];
        if (str2.includes(element)) {
            if (!commenChar.includes(element)) {
                commenChar.push(element)
            }
        }
    }
    return commenChar
}

    // console.log(commenChar('hello','world'))

function isWeekend(dateString) {
  // Create a new Date object from the string
  const date = new Date(dateString);
  
  const day = date.getDay();
  
  return day === 6 || day === 0;
}

console.log(isWeekend('2024-06-15'))
const addbusinessDays=(dateString,days)=>{
    let date = new Date(dateString);
    let dayOfWeek = date.getDay();
    while (days > 0) {
        date.setDate(date.getDate() + 1);
        dayOfWeek = date.getDay();
        if (dayOfWeek !== 0 && dayOfWeek !== 6) {
            days--;
        }
    }
    return date.toISOString().split('T')[0];
}
// console.log(addbusinessDays('2026-04-10', 1)) 