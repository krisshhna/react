import z, { map } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import { useParams } from "react-router-dom";

export const form = {
    imp: {zodResolver, useFieldArray, useForm, z, useParams}
}
// all Forms
export const loginSchema = z.object({ // login Form
    userName:z.string().min(1, 'Username is required!!!'),
    password:z.string().min(1, 'Password is required!!!')
});

export const userDetailSchema = z.object({ // user Details 
    name:       z.string().min(3, 'Name is required'),
    userName:   z.string().optional(),
    password:   z.string().optional(),
    compDetails:z.object({
        name:   z.string().min(2, 'Name is required'),
        gstNumb:z.string().min(4, 'Gst number is required'),
        compAdd:z.string().min(3, 'Address is required'),
        city:   z.string().min(3, 'City name is required'),
    }),
    courierType:z.array(z.object({
        courTyp:z.string().min(2, 'name is required'),
        minQuan:z.coerce.number().optional().default(1),
        minWght:z.coerce.number().optional().default(1),
        minRate:z.coerce.number().positive(),
        maxQuan:z.coerce.number().optional().default(3),
        maxWght:z.coerce.number().optional().default(10),
        maxRate:z.coerce.number().positive()
    })),
})

export const allDetails = ()=>{
    let allRec = ['genOrder','genMethod','canOrder','canMethod','trackOrder','trackMethod','refreshOrder','refreshMethod'];
    return z.tuple(allRec.map((item)=>z.object({
        name:   z.string().default(item).optional(),
        values: z.string().min(1,' required'),
        type:   z.string().optional()
    })))
}

export const courierSchema = z.object({
    partnerName:    z.string().min(1,'Name is required'),
    partnerCode:    z.string().min(1,'Code is required'),
    prefix:         z.string().min(1,'prefix is required'),
    integration:    z.string().min(1,'Integration is required.'),
    baseUrl:        z.string().min(1,'Baseurl is required.'),
    apiEndPoint:    allDetails(),
    authDetail:     z.object({
        userName:   z.string().min(1, 'UserName is required'),
        password:   z.string().min(1, 'Password is required'),
        secretKey:  z.string().min(1,'Secret Key is required'),
    }),
    status:         z.string().default('ACTIVE'),
    tokenDetails:   z.object({
        accessToken:z.string().optional(),
        refreshToken:z.string().optional(),
    })
});

// all forms end 

export const allListing = [
    {id:1, name:'Asus', price:34500},
    {id:2, name:'Acer', price:45800},
    {id:3, name:'Apple', price:98800},
    {id:4, name:'Lenovo', price:25800},
    {id:5, name:'Vivo', price:47800},
    {id:6, name:'Samsung', price:35600},
    {id:7, name:'Dell', price:65890},
    {id:8, name:'HP', price:65870},
];

export const formater = (amt)=>{
    return new Intl.NumberFormat('en-In',{style:'currency',currency:'INR'}).format(amt);
}