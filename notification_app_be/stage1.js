// Import the logger from your middleware folder
import { Log } from '../logging_middleware/index.js';

const runTest = async () => {
    console.log("Starting the test...");

    try {
        // 1. Log an INFO message
       await Log("backend", "info", "db", "Testing connection.");
        console.log("Log request sent! Check your terminal for any errors.");
        
    } catch (error) {
        console.error("Test failed:", error);
    }
}

runTest();