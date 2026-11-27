import mongoose from 'mongoose';
const schema=new mongoose.Schema({title:{type:String,required:true},slug:{type:String,required:true,unique:true},description:String,category:{type:String},videoObjectKey:String,thumbnailObjectKey:String,videoSize:Number,videoMimeType:String,duration:Number,isPublished:{type:Boolean,default:false},isFeatured:{type:Boolean,default:false},sortOrder:{type:Number,default:0}}, {timestamps:true});
export default mongoose.models.Portfolio||mongoose.model('Portfolio',schema);
