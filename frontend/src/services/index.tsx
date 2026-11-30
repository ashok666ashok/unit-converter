export interface Payload {
    category:string
    fromUnit:string,
    toUnit:string,
    value:string|number
}

export const convert_unit = async (payload:Payload)=> {
    try {
        const response  = await fetch("https://unit-converter-backend-kappa.vercel.app/unitConverter",{
            method:"POST",
            headers:{
                "Content-Type" : "Application/json"
            },
            body:JSON.stringify(payload)
        });
        const result = await response.json()
        return result;
    } catch (error) {
        console.log("Error: ",error);
    }

}  