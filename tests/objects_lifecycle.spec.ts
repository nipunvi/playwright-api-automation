import { test, expect, APIResponse } from '@playwright/test';
import { APIService } from '../APIService/APIService';
import { IObjectBase } from '../Models/ObjectBase';
import testData from '../TestData/TestData.json'


test.describe("RESTful API - Object Management Lifecycle",()=>{
    let apiService:APIService
    let id: string;

    test.beforeEach(async({request})=>{
        //Create an Instance from APIService class to use its request methods inside the beforeEach hook
        apiService = new APIService(request)
    })

    test("Should complete a full CRUD cycle (Read, Create, Update, Delete)",async()=>{

        //1. READ ALL (Initial Check)
        await test.step("Retrieve all existing objects",async()=>{

            //Make the get request
            const response : APIResponse = await apiService.getAllObjects();

            //Validate the response
            expect(response.status()).toBe(200);
            const resJson = await response.json();
            expect(resJson.length).toBeGreaterThan(0);
           

        })

        //2. CREATE (Capture the id)
        await test.step("Create a new object",async()=>{

            //Prepare the payload
            const payload : IObjectBase = testData.CreateAnObject_Data;

            //Make the Post request and get a response
            const response : APIResponse = await apiService.createObject(payload);

            expect(response.status()).toBe(200);
            const resJson : IObjectBase = await response.json();
            expect(resJson.id).toBeDefined();
            id = resJson.id!
            expect(resJson.createdAt).toBeDefined();
            
            
        })

        //3. RETRIEVE (Verify the added object)
        await test.step("Retrieve the newly created object by ID",async()=>{

            //Make the get request with an Id
            const response : APIResponse = await apiService.getObjectById(id);
            
            expect(response.status()).toBe(200);
            const resJson : IObjectBase = await response.json();
            expect(resJson.name).toEqual(testData.CreateAnObject_Data.name);
            expect(resJson.data.year).toEqual(testData.CreateAnObject_Data.data.year);
            
        })

        // 4. UPDATE (Modify the object)
        await test.step("Update the object details",async()=>{

            const payload : IObjectBase = testData.UpdateAnObject_Data;

            //Make the Put request
            const response : APIResponse = await apiService.updateObjectById(id,payload);

            expect(response.status()).toBe(200);
            const resJson  : IObjectBase = await response.json();
            expect(resJson.updatedAt).toBeDefined();
            
        })

        // 5. CONFIRM (Update verification)
        await test.step("Verify object is accurately updated",async()=>{

            const response : APIResponse = await apiService.getObjectById(id);

            expect(response.status()).toBe(200);
            const resJson : IObjectBase = await response.json();
            expect(resJson.name).toEqual(testData.UpdateAnObject_Data.name);
            expect(resJson.data["Memory capacity"]).toEqual(testData.UpdateAnObject_Data.data['Memory capacity']);
            
        })

        // 6. DELETE (Remove the object)
        await test.step("Delete the object",async()=>{

            //make the Delete Request
            const response : APIResponse = await apiService.deleteObjectById(id);
            expect(response.status()).toBe(200);
            const resJson = await response.json();
            expect(resJson.message).toContain(id);
            expect(resJson.message).toContain("deleted");
            
        })

    })
})
