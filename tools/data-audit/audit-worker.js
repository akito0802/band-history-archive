import {audit} from './audit.js';
self.onmessage=async e=>{try{const {file,data}=e.data;let input=data;if(file){try{input=JSON.parse(await file.text());}catch{throw Error('JSON読み込みエラー');}}self.postMessage({ok:true,result:audit(input)});}catch(error){self.postMessage({ok:false,message:error instanceof Error?error.message:'検査処理に失敗しました'});}};
