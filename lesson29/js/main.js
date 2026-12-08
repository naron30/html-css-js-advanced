var emrat = ['naroni','denati','mati','tuana'];

console.log(emrat)

console.log(emrat[0])


console.log(emrat[1])

console.log(emrat[2])

//kjo shton nje emer n lista
emrat.push('rion')

console.log(emrat)

//kjo largon nje emer nga  lista
emrat.pop()

console.log(emrat)

//shton nje emer n poziten e par
emrat.unshift('blerti')
console.log(emrat)


//hek nje emer n poziten e par
emrat.shift()
console.log(emrat)

//kjpo tregon se sa elemente jan n list
console.log(emrat.length)



console.log(emrat.indexOf('tuana'))

console.log(emrat.includes('arti'))
console.log(emrat.includes('tuana'))



var number =[1,2,3,4,5]

console.log(number)

console.log(number.reverse())

number.sort()
console.log(number)


var list1 =[1,1,1,1,1,1,1]

var list2 =[1,2,2,3,4,4,4]

var rezultati =list1.concat(list2)

console.log(rezultati)

console.log(Math.floor(Math.random)*5)
