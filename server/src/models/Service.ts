import mongoose,{Schema} from "mongoose";

interface IService {
  name: string;
  description: string;
  price: number;
  duration: number;
  isActive: boolean;
}

const serviceSchema = new Schema<IService>({
    name:{type:String, required: true,},
    description:{type:String, required: true,},
    price:{type:Number, required: true,min: 0,},
    duration:{type:Number, required: true,min: 1,},
    isActive:{type:Boolean, required: true,},
});
const Service = mongoose.model<IService>("Service", serviceSchema);

export default Service;