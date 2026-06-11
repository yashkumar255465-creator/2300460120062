export const Log = async (stack, level, packageName, message) => {
    const url = 'http://4.224.186.213/evaluation-service/logs'; 
    
    // Yahan apna naya token daalein. Dhyan rahe quotes ke andar koi extra space na ho.
    const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJqb3NoaXlhc2g3ODYwMEBnbWFpbC5jb20iLCJleHAiOjE3ODExNjY3ODEsImlhdCI6MTc4MTE2NTg4MSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjQyYWI1YjAzLTNiYzEtNDRmNy04OWE2LWNiOTUzMDZkOTRhZSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6Inlhc2hrdW1hciIsInN1YiI6ImE0NmE3OWU2LTQxNTEtNDU0OC04N2E2LTgyZTU5NzAxZDNiMyJ9LCJlbWFpbCI6Impvc2hpeWFzaDc4NjAwQGdtYWlsLmNvbSIsIm5hbWUiOiJ5YXNoa3VtYXIiLCJyb2xsTm8iOiIyMzAwNDYwMTIwMDYyIiwiYWNjZXNzQ29kZSI6IkJBVkRTaCIsImNsaWVudElEIjoiYTQ2YTc5ZTYtNDE1MS00NTQ4LTg3YTYtODJlNTk3MDFkM2IzIiwiY2xpZW50U2VjcmV0IjoiTUNHaFFRWUhXSGpqdUtWdCJ9.GZSy70PBG5PGfLjrDU0-NI7OXk3DEyy1T17ly6hZVuc"; 

    const payload = {
        stack: stack,
        level: level,
        package: packageName,
        message: message
    };

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}` 
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            console.error(`Log failed with status: ${response.status}`);
            // Yeh line humein batayegi ki server exactly kya error de raha hai
            const errorText = await response.text(); 
            console.error("Server says:", errorText); 
        } else {
            console.log("Success! Status 200/201. Middleware is working perfectly.");
        }
    } catch (error) {
        console.error("Middleware Error:", error);
    }
};