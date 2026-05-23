async function login(usuario, password){

    const response = await fetch(API_URL,{
        method:'POST',
        body:JSON.stringify({
            action:'login',
            usuario,
            password
        })
    });

    const data = await response.json();

    if(data.success){

        localStorage.setItem(
            'session',
            JSON.stringify(data.user)
        );

        window.location='index.html';

    }else{
        alert('Credenciales incorrectas');
    }
}