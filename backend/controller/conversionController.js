import {converterService} from '../services/converterService.js'

export const unitConverter = (req,res) =>{
    const {category,fromUnit,toUnit,value} = req.body;
    try {
        const result = converterService(category,fromUnit,toUnit,value);
        return res.status(200).json({
            status:"success",
            category:category,
            fromUnit:fromUnit,
            toUnit:toUnit,
            input:Number(value),
            result:result
        })
    } catch (error) {
        return res.status(400).json({
            status:"error",
            message:error.message
        })
    }
    

}