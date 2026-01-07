import cryptoJs from 'crypto-js';

export default class CommonUtils {

    private secretKey: string;

    /**
     * Initializes the CommonUtils class with a secret key for encryption.
     * The secret key is retrieved from the environment variables.
     */

    constructor() {
        // this.seceretKey = process.env.SECRET_KEY ? process.env.SECRET_KEY : "";

        if(process.env.SECRET_KEY) {
            this.secretKey = process.env.SECRET_KEY;
        } else {
            throw new Error("Please provide the SECRET_KEY while starting the execution");
        }
    }
    /**
     * provides encryption for the given data
     * @param data 
     * @returns encryptedData
     */
    public encryptData(data: string){
        const encryptedData = cryptoJs.AES.encrypt(data, this.secretKey).toString();
        console.log("Encrypted Data: ", encryptedData);
        return encryptedData;    
    }
    /**
     * provides decryption for the given encrypted data
     * @param encryptedData 
     * @returns decryptedData
     */
    public decryptData(encData: string){
        if (!encData || encData.trim() === '') {
            throw new Error("Encrypted data cannot be empty");
        }
        const decryptedData = cryptoJs.AES.decrypt(encData, this.secretKey).toString(cryptoJs.enc.Utf8);
        if (!decryptedData || decryptedData.trim() === '') {
            throw new Error("Decryption failed. Invalid SECRET_KEY or corrupted data");
        } 
        // console.log("Decrypted Data: ", decryptedData);
        return decryptedData;
    }
}