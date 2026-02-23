//Preparing a Common Interface to provide type security to Both request body and response body
export interface IObjectBase{
    id?:string
    name:string
    data:{[key:string]:string|number}
    createdAt?:any
    updatedAt?:any
}