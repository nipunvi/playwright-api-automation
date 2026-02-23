import { APIRequestContext } from "@playwright/test";
import { IObjectBase } from "../Models/ObjectBase";
export class APIService {
    private request: APIRequestContext;

    //Parameterized constructor to get APIRequestContext from the beforeEach hook at the Testcase
    constructor(request:APIRequestContext){
        this.request = request;
    }

    //Get request
    async getAllObjects(){
        return await this.request.get("/objects");
    }

    //Post request
    async createObject(payload:IObjectBase){
        return await this.request.post("/objects",{ data:payload })
    }

    //Get by id request
    async getObjectById(id:string){
        return await this.request.get(`objects/${id}`)
    }

    //Put request
    async updateObjectById(id:string, payload:IObjectBase){
        return await this.request.put(`objects/${id}`,{ data:payload })
    }

    //Delete request
    async deleteObjectById(id:string){
        return await this.request.delete(`objects/${id}`)
    }
}