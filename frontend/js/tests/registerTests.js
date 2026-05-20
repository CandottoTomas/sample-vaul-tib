const timestamp = Date.now();
const usernameDinamico = `Tomas_${timestamp}`;

 /**
 * Test: POST /api/auth/register
 */
 testUtils.createTestButton("Test Registro Correcto (Tomas y 123)", async (btn) => {
    const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: usernameDinamico, password: '123' }) // Harcodeo los datos del formulario
    });
    
    const data = await response.json();
    testUtils.log(data);

    if (response.ok) {
        testUtils.setSuccess(btn);
    }
});
