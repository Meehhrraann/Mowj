import {S3Client,PutObjectCommand,DeleteObjectCommand,GetObjectCommand} from '@aws-sdk/client-s3';import {getSignedUrl} from '@aws-sdk/s3-request-presigner';
export function getS3(){const {S3_ENDPOINT,S3_REGION,S3_ACCESS_KEY,S3_SECRET_KEY}=process.env;if(!S3_ENDPOINT||!S3_ACCESS_KEY||!S3_SECRET_KEY)throw new Error('Storage env is not configured');return new S3Client({endpoint:S3_ENDPOINT,region:S3_REGION||'us-east-1',forcePathStyle:true,credentials:{accessKeyId:S3_ACCESS_KEY,secretAccessKey:S3_SECRET_KEY}})}
export async function signedUpload(key,type){const s=getS3();return getSignedUrl(s,new PutObjectCommand({Bucket:process.env.S3_BUCKET,Key:key,ContentType:type}),{expiresIn:600});}
export async function signedRead(key){const s=getS3();return getSignedUrl(s,new GetObjectCommand({Bucket:process.env.S3_BUCKET,Key:key}),{expiresIn:300});}
export async function deleteObject(key){return getS3().send(new DeleteObjectCommand({Bucket:process.env.S3_BUCKET,Key:key}));}
