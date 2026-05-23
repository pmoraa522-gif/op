const API_URL =
'https://script.google.com/macros/s/AKfycbxMnTF_vGmkTgVYFlkJjjg7DLmthhNtDNm8to0YXQxqiLIN27KoCTJcKheODqn6abQ_/exec';

async function apiRequest(action,payload={}){

    try{

        const response = await fetch(API_URL,{
            method:'POST',
            body:JSON.stringify({
                action,
                ...payload
            })
        });

        return await response.json();

    }catch(error){

        console.error(error);

        return {
            success:false,
            message:'Error conexión'
        };
    }
}