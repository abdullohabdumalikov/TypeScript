import { useState, useRef, useEffect } from 'react'
import './App.css'

function App() {
  // const string: string = 'String type'
  // const number: number = 123
  // const boolean: boolean = true
  // const strArray: string[] = ['a', 'b', 'c']
  // const numArray: number[] = [1, 2, 3]
  // const tuple: [string, number] = ['tuple', 123]
  // const nullType: null = null
  // const undefinedType: undefined = undefined
  // const obj: { name: string; age: number } = {
  //   name: 'Abdulloh',
  //   age: 12,
  // }
  // let any: any = 5
  // any = 'salom'
  // let unknown: unknown = 5
  // unknown = 'salom'
  // function log(): void {
  //   console.log('Hech narsa qaytarmaydi')
  // }

  // type typeAlies = {
  //   name: string
  //   age: number
  // }
  // const user: typeAlies = {
  //   name: 'Abdulloh',
  //   age: 12,
  // }

  // const union: number | string = 123

  // let literal: 'salom' | 'hello'
  // literal = 'salom'

  // //
  // //  MISOLLAR
  // //

  // // 1. String
  // function hello(name: string): string {
  //   return `Hello, ${name}!`
  // }

  // console.log(hello('Abdulloh'))

  // // 2. Number

  // function add(a: number, b: number): number {
  //   return a + b
  // }

  // console.log(add(5, 10))

  // // 3. Boolean

  // function isEven(num: number): boolean {
  //   return num % 2 === 0
  // }

  // console.log(isEven(4))

  // // 4. String Array

  // function joinWords(words: string[]): string {
  //   return words.join(' ')
  // }

  // console.log(joinWords(['Hello', 'TypeScript']))

  // // 5. Number Array

  // function sumNumbers(numbers: number[]): number {
  //   return numbers.reduce((sum, num) => sum + num, 0)
  // }

  // console.log(sumNumbers([1, 2, 3, 4, 5]))

  // // 6. Tuple

  // function getUser(name: string, age: number): [string, number] {
  //   return [name, age]
  // }

  // console.log(getUser('Abdulloh', 12))

  // // 7. Null & Undefined

  // function greet(name: string | null): string {
  //   if (name) {
  //     return `Hello, ${name}!`
  //   } else {
  //     return 'Hello, stranger!'
  //   }
  // }

  // console.log(greet('Abdulloh'))

  // // 8. Any

  // function value(value: any): void {
  //   console.log(value)
  // }

  // value('This is a string')

  // //  9. Unknown

  // function chekValue(value: unknown): void {
  //   if (typeof value === 'string') {
  //     console.log('String value:', value)
  //   } else if (typeof value === 'number') {
  //     console.log('Number value:', value)
  //   } else if (typeof value === 'boolean') {
  //     console.log('Boolean value:', value)
  //   } else {
  //     console.log('Unknown type')
  //   }
  // }

  // chekValue(false)

  // // 10. Void
  // function sayHello(name: string): void {
  //   console.log(`Hello, ${name}!`)
  // }

  // sayHello('Abdulloh')

  // // 11. Type Aliases

  // type Employee = {
  //   name: string
  //   age: number
  //   job: string
  // }

  // function getEmployeeInfo(employee: Employee): string {
  //   return `${employee.name} is ${employee.age} years old and works as a ${employee.job}.`
  // }

  // console.log(getEmployeeInfo({ name: 'Abdulloh', age: 12, job: 'Developer' }))

  // // 12. Union Types

  // function formatValue(value: number | string): string {
  //   if (typeof value === 'number') {
  //     return `Number: ${value}`
  //   } else {
  //     return `String: ${value}`
  //   }
  // }
  // console.log(formatValue(79561))

  // // 13. Literal Types?

  // function greetLiteral(greeting: 'Hi' | 'Hello'): string {
  //   return `${greeting}, how are you?`
  // }
  // console.log(greetLiteral('Hi'))

  //any unknown

  // let str: unknown = 'hello'

  // typeof str === 'string'
  //   ? console.log(str.toUpperCase())
  //   : console.log('Not a string')

  // function a(a?: string): void {
  //   if (a) {
  //     console.log(a.toUpperCase())
  //   } else {
  //     console.log('No string provided')
  //   }
  // }

  // a()

  // function b(a: string = 'olma'): void {
  //   if (a) {
  //     console.log(a.toUpperCase())
  //   } else {
  //     console.log('No string provided')
  //   }
  // }

  // b("salom")

  // function handleClick(): never {
  //   throw new Error('This function always throws an error')
  // }

  // handleClick()

  // let x: never

  // interface User {
  //   name: string
  //   age: number
  // }

  // interface Admin extends User {
  //   role: string
  //   job: string
  // }

  // let admin: Admin = {
  //   name: 'Abdulloh',
  //   age: 12,
  //   role: 'Super Admin',
  //   job: 'Developer',
  // }

  // let user: User = {
  //   name: 'Abdulloh',
  //   age: 12,
  // }

  // let user2: User = {
  //   name: 'Abdulloh',
  //   age: 12,
  // }

  // type tuple = [string, number]

  // let tuple1: tuple = ['tuple', 123]

  // type stringOrNumber = string | number

  // let value: stringOrNumber = 'Hello'

  // let value2: stringOrNumber = 123

  // interface Person {
  //   name: string
  //   age: number
  // }

  // interface Person {
  //   job: string
  // }

  // let person: Person = {
  //   name: 'Abdulloh',
  //   age: 12,
  //   job: 'Developer',
  // }

  //           //
  //  !MISOL!  //
  //           //

  // interface Product {
  //   name: string
  //   price: number
  // }
  // interface Product {
  //   category: string
  //   color: string
  // }

  // let product: Product = {
  //   name: 'Nokia 3310',
  //   price: 999999999,
  //   category: 'Mobile',
  //   color: 'Transparent',
  // }

  // console.log(product)

  // interface User extends Product {
  //   username: string
  //   email: string
  // }

  // const user: User = {
  //   username: 'Abdulloh',
  //   email:"abdulloh",
  //   name: 'Nokia 3310',
  //   price: 999999999,
  //   category: 'Mobile',
  //   color: 'Transparent',
  // }

  // type tupple  =   [string, number]

  //   let tuple1: tupple = ['tuple', 123]

  //   type stringOrNumber = string | number

  //   let value: stringOrNumber = 'Hello'

  //   let value2: stringOrNumber = 123

  //   interface Person {
  //     name: string
  //     age: number
  //   }

  //   interface Person {
  //     job: string
  //   }

  //   let person: Person = {
  //     name: 'Abdulloh',
  //     age: 12,
  //     job: 'Developer',
  //   }

  // TODO: Bundan pasiga misollar yozish kerak

  // interface User {
  //   name: string
  //   age: number
  // }

  // const user: Partial<User> = {
  //   name: 'Abdulloh',
  // }

  // interface User {
  //   name?: string
  //   age?: number
  // }

  // const user: Required<User> = {
  //   name: 'Ali',
  //   age: 20,
  // }

  // const user: Readonly<User> = {
  //   name: 'Ali',
  //   age: 20,
  // }

  // // user.name = 'Vali' // ❌ xatolik

  // console.log(user)

  // type UserWithoutAge = Omit<User, 'age'>

  // let user: UserWithoutAge = {
  //   name: 'Abdulloh',
  // }

  // type UserName = Pick<User, 'age'>

  // // { name: string }

  // let user: UserName = {
  //   age: 12,
  // }

  // type User = {
  //   name: string
  // }

  // type Admin = User & {
  //   role: string
  // }

  // let admin: Admin = {
  //   name: 'Abdulloh',
  //   role: 'Super Admin',
  // }

  //            //
  // !MISOLLAR! //
  //            //

  // *Partial
  // interface UserAcc {
  //   name: string
  //   pass: number
  // }

  // const user: UserAcc = {
  //   name: 'Akmal',
  //   pass: 123,
  // }

  // function updUser(user: UserAcc, newData: Partial<UserAcc>): UserAcc {
  //   return { ...user, ...newData }
  // }

  // const updatedUser = updUser(user, {
  //   name: 'Abdulloh',
  // })

  // console.log(updatedUser)

  // *Required

  // interface Settings {
  //   theme: string
  //   lang: string
  // }

  // function saveSettings(settings: Required<Settings>): void {
  //   console.log(
  //     `Settings saved: Theme - ${settings.theme}, Language - ${settings.lang}`,
  //   )
  // }

  // saveSettings({
  //   theme: 'dark',
  //   lang: 'uz',
  // })

  // *Readonly

  // interface User {
  //   name: string
  //   age: number
  // }

  // const user: Readonly<User> = {
  //   name: 'Abdulloh',
  //   age: 12,
  // }

  // // user.name = 'Abdullox' //!ERROR

  // console.log(user)

  // *Pick
  // interface User {
  //   name: string
  //   age: number
  //   email: string
  // }

  // const PickName: Pick<User, 'name'> = {
  //   name: 'Abdulloh',
  // }

  // *Omit

  // interface User {
  //   name: string
  //   pass: number
  // }

  // type OmitPass = Omit<User, 'pass'>

  // const user: OmitPass = {
  //   name: 'Abdulloh',
  // }

  // console.log(user)

  // type Color = {
  //   color: string
  // }
  // type Fruit = Color & {
  //   name: string
  // }

  // const myfavorites: Fruit = {
  //   name: 'Olma',
  //   color: 'Transparent',
  // }

  // console.log(
  //   `My favorite fruit is ${myfavorites.name} and its color is ${myfavorites.color}.`,
  // )

  // !Bugungi dars

  // type A = 'a' | 'b' | 'c'
  // type B = Exclude<A, 'b'>

  // const value: B = 'c'

  // type A = 'a' | 'b' | 'c'
  // type B = Extract<A, 'b'>

  // const value: B = 'b'

  // type A = Uppercase<'hello'>

  // const b:A = 'HELLO'

  // type A = Lowercase<'HELLO'>

  // const b:A = 'hello'
  // type A = Capitalize<'hello'>

  // const b: A = 'Hello'

  // type A = Uncapitalize<'hello'>

  // const b: A = 'hello'
  // type A = number | null | undefined

  // type B = NonNullable<A>

  // const value: B = 12

  // function getUser() {
  //   return { name: 'Ali', age: 20 }
  // }

  // type User = ReturnType<typeof getUser>

  // const b: User = {
  //   name: 'Abdulloh',
  //   age: 12,
  // }

  // function login(name: string, password: number) {}

  // type Params = Parameters<typeof login>

  // const b: Params = ['olma', 12]

  // type User = Record<string, number>

  // const obj: User = {
  //   age: 20,
  //   year: 2026,
  //   age1: 12,
  // }

  // type Status = 'success' | 'error' | 'loading' | 'message'

  // const statusText: Record<Status, string> = {
  //   success: 'Bajarildi',
  //   error: 'Xatolik',
  //   loading: 'Yuklanmoqda',
  //   message: '404 topilmadi',
  // }

  // TODO: MISOLLAR

  // *Exclude
  // type Users = 'admin' | 'user' | 'guest'
  // type withoutGuest = Exclude<Users, 'guest'>

  // *Extract
  // type Users = 'admin' | 'user' | 'guest'
  // type onlyAdmin = Extract<Users, 'admin'>

  // *NonNullable

  // type Nullable = string | number | null | undefined
  // type NonNullableType = NonNullable<Nullable>

  // const value: NonNullableType = 'Hello'

  // console.log(value)

  // *ReturnType

  // function getUser() {
  //   return { name: 'Abdulloh', age: 12 }
  // }

  // type User = ReturnType<typeof getUser>

  // *Parameters

  // function login(name: string, password: number) {
  //   console.log(`Logging in with name: ${name} and password: ${password}`)
  // }

  // const params: Parameters<typeof login> = ['Abdulloh', 123]

  // *Record

  // type User = Record<string, string>

  // const userObj: User = {
  //   name: 'Abdulloh',
  //   age: '12',
  // }

  // console.log(userObj)

  // TODO: Bugungi dars

  //*generics

  // function A(b: any): void {
  //   console.log(b)
  // }

  // A(12)

  // function identity<T>(arg: T): T {
  //   return arg
  // }

  // identity<number>(123)

  // interface Box<T> {
  //   value: T
  // }

  // const numberBox: Box<number> = {
  //   value: 123,
  // }

  // const stringBox: Box<string> = {
  //   value: 'Hello',
  // }

  // const arrayBox: Box<string[]> = {
  //   value: ['a', 'b', 'c',],
  // }

  //*default generic

  // interface Box<T = string > {
  //   value: T
  // }

  // const defaultBox: Box = {
  //   value: 'Hello',
  // }

  // const numberBox: Box<number> = {
  //   value: 123,
  // }

  //*object generics

  // function getFirst<T>(arr: T[]): T {
  //   return arr[0]
  // }

  // getFirst([1, 2, 3])
  // getFirst(['a', 'b'])

  //*multi generics

  // function pair<K, V, R>(key: K, value: V, result: R): [K, V, R] {
  //   return [key, value, result]
  // }

  // pair<string, number, boolean>('age', 20, true)

  //              //
  //  !MISOLLAR!  //
  //              //

  // !Default Generics

  // *1
  // interface APIResult<T = string> {
  //   data: T
  // }

  // const Result: APIResult = {
  //   data: 'API successfully fetched',
  // }

  // *2
  // type Input<T = string> = {
  //   value: T
  // }

  // const stringInput: Input = {
  //   value: 'Hello',
  // }

  // !Object Generics

  // *1

  // function onjGen<T>(obj: T): T {
  //   return obj
  // }

  // const stud1 = onjGen({
  //   name: 'Abdulloh',
  //   age: 12,
  // })

  // *2

  // function processData<T>(data: T): T {
  //   return data
  // }

  // const product = processData({
  //   name: 'Laptop',
  //   price: 999.99,
  // })

  // !Multi Generics

  // *1

  // function multiGen<K, V>(key: K, value: V): [K, V] {
  //   return [key, value]
  // }

  // let test = multiGen<string, number>('age', 20)

  // *2

  // function createItem<I, N>(id: I, name: N) {
  //   return {
  //     id,
  //     name,
  //   }
  // }

  // const item = createItem<number, string>(1, 'Item 1')

  // Bugungi

  //type guard

  // *in

  // interface User {
  //   name: string
  //   age: number
  // }

  // interface Admin {
  //   name: string
  //   role: string
  // }

  // function isAdmin(user: User | Admin): user is Admin {
  //   return 'role' in user
  // }

  // const user1: User = { name: 'Abdulloh', age: 12 }
  // const user2: Admin = { name: 'Ali', role: 'Super Admin' }

  // console.log(isAdmin(user1)) // false
  // console.log(isAdmin(user2)) // true

  //*typeof in
  // function printValue(value: string | number) {
  //   if (typeof value === 'string') {
  //     console.log(value.toUpperCase()) // string sifatida ishlaydi
  //   } else {
  //     console.log(value.toFixed(1)) // number sifatida ishlaydi
  //   }
  // }

  // printValue('hello')
  // printValue(123.456)

  // const user = { name: 'Ali', age: 20 }

  // console.log('name' in user) // true
  // console.log('email' in user) // false

  // type A = { a: number }
  // type B = { b: string }

  // function check(obj: A | B): void {
  //   if ('a' in obj) {
  //     console.log(obj.a) // A type
  //   } else {
  //     console.log(obj.b) // B type
  //   }
  // }

  // check({ a: 123 })
  // check({ b: 'Hello' })

  //record

  // const statusText: Record<string, number> = {
  //   age: 20,
  //   year: 2026,
  // }

  //exclude

  // type Users = 'admin' | 'user' | 'guest'
  // type withoutGuest = Exclude<Users, 'guest'>
  // const value: withoutGuest = 'admin'

  //nonnullable

  // type Nullable = string | number | null | undefined
  // type NonNullableType = NonNullable<Nullable>
  // const value: NonNullableType = 12

  //*Discriminated Union

  // type Success = {
  //   type: 'success'
  //   data: string
  // }

  // type ErrorRes = {
  //   type: 'error'
  //   error: string
  // }
  // type Loading = {
  //   type: 'loading'
  // }

  // type Response = Success | ErrorRes | Loading

  // function handle(res: Response) {
  //   if (res.type === 'success') {
  //     console.log(res.data) // ✅ faqat Success
  //   } else if (res.type === 'error') {
  //     console.log(res.error) // ✅ faqat Error
  //   } else if (res.type === 'loading') {
  //     console.log('Loading...') // ✅ faqat Loading
  //   }
  // }

  // handle({ type: 'success', data: 'API successfully fetched' })
  // handle({ type: 'error', error: 'Failed to fetch API' })
  // handle({ type: 'loading' })

  const inpref = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inpref.current?.focus()
  }, [])

  const [click, setClick] = useState(0)

  return (
    <>
      <input ref={inpref} />
      <button onClick={() => setClick(click + 1)}>{click}</button>
    </>
  )
}

export default App
