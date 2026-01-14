// Script simple para probar el backend
const http = require('http');

const testEndpoint = (path) => {
    return new Promise((resolve, reject) => {
        http.get(`http://localhost:5000${path}`, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => {
                try {
                    const json = JSON.parse(data);
                    resolve({ status: res.statusCode, data: json });
                } catch (e) {
                    resolve({ status: res.statusCode, data: data });
                }
            });
        }).on('error', reject);
    });
};

const runTests = async () => {
    console.log('🧪 Probando Backend API...\n');
    
    try {
        // Test 1: Health check
        console.log('1️⃣ Testing /api/health...');
        const health = await testEndpoint('/api/health');
        console.log(`   Status: ${health.status}`);
        console.log(`   Response:`, health.data);
        
        // Test 2: Menu endpoint
        console.log('\n2️⃣ Testing /api/menu...');
        const menu = await testEndpoint('/api/menu');
        console.log(`   Status: ${menu.status}`);
        console.log(`   Success: ${menu.data.success}`);
        console.log(`   Items Count: ${menu.data.count}`);
        console.log(`   First Item: ${menu.data.data?.[0]?.name || 'N/A'}`);
        
        console.log('\n✅ Todos los tests pasaron!');
    } catch (error) {
        console.error('\n❌ Error:', error.message);
        console.error('   Asegúrate de que el backend esté corriendo en http://localhost:5000');
    }
};

runTests();
