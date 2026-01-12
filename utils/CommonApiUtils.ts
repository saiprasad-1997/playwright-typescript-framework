import { APIRequestContext } from "@playwright/test";
import apiPathData from '../data/api-data/api-path-data.json';
import CommonUtils from "./CommonUtils";

export default class CommonApiUtils {

    private request : APIRequestContext;

    constructor(request : APIRequestContext) {
        this.request = request;
    }

    public async createToken() {
        const commonUtilsObj = new CommonUtils();
        const apiUsername = commonUtilsObj.decryptData(process.env.API_USER_NAME!);
        const apiPassword = commonUtilsObj.decryptData(process.env.API_PASSWORD!);
        // console.log("API Username: ", apiUsername);
        // console.log("API Password: ", apiPassword);
        const response = await this.request.post(apiPathData.auth_path, {
            data: {
                "username": apiUsername,
                "password": apiPassword
            }
        });
        const respJson = await response.json();
        // console.log("Token Response: ", respJson);
        return respJson.token;
        
    }
}