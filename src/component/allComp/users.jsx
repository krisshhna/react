import { form, userDetailSchema } from "../common/common";

const User = ()=>{
    let arr = {courTyp:'', minQuan:1, minWght:1, minRate:50, maxQuan:3, maxWght:10, maxRate:150};
    let {register, getValues, control, setValue, handleSubmit, reset, formState:{isValid, errors}} = form.imp.useForm({
        mode:'onSubmit',
        resolver:form.imp.zodResolver(userDetailSchema),
        defaultValues:{name:'', userName:'', password:'',
                compDetails:{name:'', gstNumb:'', compAdd:'', city:''},
                courierType:[arr]
                }
        });
    
    let {append, remove, fields} = form.imp.useFieldArray({
        control:control,
        name:   'courierType'
    });

    const submitRec = (data)=>{
        console.log(data);
    }

    const errorRec  =   (error)=>{
        console.log(error);
    }

    return (
        <>
            <h3>Users page</h3>

            <form onSubmit={(e)=>handleSubmit(submitRec, errorRec)(e)}>
                <div className="row">
                    <div className="rowVal">
                         <label>Name</label>
                        <input type="text" placeholder="Name" {...register(`name`)}/>
                        <span>{errors?.name?.message}</span>
                    </div>

                    <div className="rowVal">
                        <label>UserName</label>
                        <input type="text" placeholder="user Name" {...register(`userName`)}/>
                        <span>{errors?.userName?.message}</span>
                    </div>

                    <div className="rowVal">
                        <label>Password</label>
                        <input type="text" placeholder="Password" {...register(`password`)}/>
                        <span>{errors?.password?.message}</span>
                    </div>
                </div>
                <div className="row">
                    <div className="rowVal">
                        <label>Name</label>
                        <input type="text" {...register(`compDetails.name`)}/>
                        <span>{errors?.compDetails?.name?.message}</span>
                    </div>

                    <div className="rowVal">
                        <label>GST</label>
                        <input type="text" {...register(`compDetails.gstNumb`)}/>
                        <span>{errors?.compDetails?.gstNumb?.message}</span>
                    </div>

                    <div className="rowVal">
                        <label>Address</label>
                        <input type="text" {...register(`compDetails.compAdd`)}/>
                        <span>{errors?.compDetails?.compAdd?.message}</span>
                    </div>

                    <div className="rowVal">
                        <label>City</label>
                        <input type="text" {...register(`compDetails.city`)}/>
                        <span>{errors?.compDetails?.city?.message}</span>
                    </div>
                </div>
                    <button type="button" onClick={()=>append(arr)}>+ Values</button>
              
                    {fields.map((item, ind)=>(
                    <div className="row" key={item.id}>
                        <div className="rowVal">
                            <label>Type</label>
                            <select {...register(`courierType.${ind}.courTyp`)}>
                                <option>None</option>
                                <option value="1">Air</option>
                                <option value="2">Water</option>
                                <option value="3">Road</option>
                            </select>
                            <span>{errors?.courierType?.[ind]?.courTyp?.message}</span>
                        </div>

                        <div className="rowVal">
                            <label>min quan</label>
                            <input type="text" {...register(`courierType.${ind}.minQuan`)}/>
                        </div>

                        <div className="rowVal">
                            <label>min weight</label>
                            <input type="text" {...register(`courierType.${ind}.minWght`)}/>
                        </div>

                        <div className="rowVal">
                            <label>min Rate</label>
                            <input type="text" {...register(`courierType.${ind}.minRate`)}/>
                        </div>

                        <div className="rowVal">
                            <label>min quan</label>
                            <input type="text" {...register(`courierType.${ind}.maxQuan`)}/>
                        </div>

                        <div className="rowVal">
                            <label>max weight</label>
                            <input type="text" {...register(`courierType.${ind}.maxWght`)}/>
                        </div>

                        <div className="rowVal">
                            <label>max Rate</label>
                            <input type="text" {...register(`courierType.${ind}.maxRate`)}/>
                        </div>
                        <div className="rowVal">
                            <label>.</label>
                            {ind!==0 && (
                                <button type="button" onClick={()=>{remove(ind)}}>x</button>
                            )}
                        </div>
                    </div>
                    ))}
                <button type="submit">Submit Record</button>
            </form>
        </>
    )
}
export default User;