/**
 * Función para asegurar independencia de los tests de samples 
 * y no depender de otro test para tener un token de sesión válido
 */
 async function okLogin()
 {
    // 1. Login como productor (pepe) para obtener un token válido
     const response = await fetch('/api/auth/login', {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify({ username: 'pepe', password: '12345' }) // Usamos pepe hardcodeado
     });
     const data = await response.json();
     // Guardamos el token para tests de samples
     localStorage.setItem('test_token', data.token);
 }

/**
 * Test: GET /api/samples/my-samples
 */
 testUtils.createTestButton("Test eliminar sambples Dinamico", async (btn) => {
    // 1. Asegurar y guardar una sesión válida
    await okLogin();
    const token = localStorage.getItem('test_token');
    
    // 2. Realizar la petición
    const response = await fetch('/api/samples/my-samples', {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    
    const data = await response.json();
    if (Array.isArray(data) && data.length > 0) {
        testUtils.log("hay samples para borrar");
        const primerid = data[0].id;
        testUtils.log(primerid);
        const response2 = await fetch(`/api/samples/${primerid}`, {
        method: 'DELETE',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`//mucho muy importante ya que cada peticion es stateless 
        }
     });
    if (response2.ok) {
        testUtils.setSuccess(btn);
        testUtils.log(`Muestra con ID ${primerid} borrada exitosamente.`);
    } else {
        testUtils.log(`El servidor rechazó el borrado. Status: ${response2.status}`);
    }
    } else {
        testUtils.log("se debe subir un sample primero");
    }
    
}); 