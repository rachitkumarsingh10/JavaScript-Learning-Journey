const accountId =14453
let accountEmail ="repo@gmail.com" //

var accountPassword="12345"       /* not use because of scope problem
                                   it work as global variable
                                   */

accountCity="Praygraj"             // can declare varaible without let but not support this method

let accountState // undefined


console.log(accountId)

console.table([accountId,accountEmail,accountCity,accountPassword,accountState])