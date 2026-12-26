import { input } from "zod";
import { courierSchema, form } from "../common/common";

export const Courier = ()=>{
    let {register, control, handleSubmit, getValues, setValue, formState:{isValid, errors}} = form.imp.useForm({
        mode:'onSubmit',
        resolver:form.imp.zodResolver(courierSchema),
        defaultValues:{
            partnerName:'', partnerCode:'', prefix:'', baseUrl:'', integration:'',
            apiEndPoint:[
                {name:'genOrder', values:'', type:'i'},{name:'genMethod', values:'', type:'s'},{name:'canOrder', values:'', type:'i'},{name:'canMethod', values:'', type:'s'},
                {name:'trackOrder', values:'', type:'i'},{name:'trackMethod', values:'', type:'s'},{name:'refreshOrder', values:'', type:'i'},{name:'refreshMethod', values:'', type:'s'}
            ],
            authDetail:{userName:'', password:'', secretKey:''},
            status:'',
            tokenDetails:{accessToken:'', refreshToken:''}
        }
    });

    let {append, fields, remove} = form.imp.useFieldArray({
        control:control,
        name:   'apiEndPoint'
    })

    let submitRec = (data)=>{
        console.log(data);
    }
    
    let errorRec = (err)=>{
        console.log(err);
    }
    return (
        <>
            <h3>Courier Form</h3>

            <form onSubmit={(e)=>handleSubmit(submitRec, errorRec)(e)}>
                <div className="row">
                    <div className="rowVal">
                        <label>Partner Name</label>
                        <input type="text" {...register(`partnerName`)} onChange={(e)=>setValue('partnerCode',e.target.value.toUpperCase().replace(/\s+/g,''))} placeholder="Partner name"/>
                        <span>{errors?.partnerName?.message}</span>
                    </div>

                    <div className="rowVal">
                        <label>Prefix</label>
                        <input type="text" {...register(`prefix`)} placeholder="Prefix"/>
                        <span>{errors?.prefix?.message}</span>
                    </div>

                    <div className="rowVal">
                        <label>Integration</label>
                        <input type="text" {...register(`integration`)} placeholder="Integration"/>
                        <span>{errors?.integration?.message}</span>
                    </div>

                     <div className="rowVal">
                        <label>Baseurl</label>
                        <input type="text" {...register(`baseUrl`)} placeholder="Base Url"/>
                        <span>{errors?.baseUrl?.message}</span>
                    </div>
                </div>

                <div className="row">
                    <div className="rowVal">
                        <label>UserName</label>
                        <input type="text" {...register(`authDetail.userName`)}/>
                        <span>{errors?.authDetail?.userName?.message}</span>
                    </div>

                    <div className="rowVal">
                        <label>Password</label>
                        <input type="password" {...register(`authDetail.password`)}/>
                        <span>{errors?.authDetail?.password?.message}</span>
                    </div>

                    <div className="rowVal">
                        <label>Secret key</label>
                        <input type="text" {...register(`authDetail.secretKey`)}/>
                        <span>{errors?.authDetail?.secretKey?.message}</span>
                    </div>

                    <div className="rowVal">
                        <label>Status</label>
                        <select {...register(`status`)}>
                            <option value="">Select option</option>
                            <option value="ACTIVE">Active</option>
                            <option value="INACTIVE">In Active</option>
                        </select>
                        <span>{errors?.status?.message}</span>
                    </div>
                </div>

                <div className="row">
                    {fields.map((item, index)=>(
                        <div className="rowVal" key={item.id}>
                            <label>{item.name.toUpperCase()}</label>
                            {item.type === 'i' ? (
                                <input type="text" {...register(`apiEndPoint.${index}.values`)}/>
                            ):(
                                <select {...register(`apiEndPoint.${index}.values`)}>
                                    <option value="get">get</option>
                                    <option value="post">post</option>
                                </select>
                            )}
                            <span>{errors?.apiEndPoint?.[index]?.values?.message}</span>
                        </div>
                    ))}
                </div>
                <button type="submit">Submit</button>
            </form>
        </>
    )
};
export default Courier;