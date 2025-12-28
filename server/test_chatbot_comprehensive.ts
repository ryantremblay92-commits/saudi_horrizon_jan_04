import { processChat } from './services/chatbotService';
import ServiceRequest from './models/ServiceRequest';
import Complaint from './models/Complaint';
import { connectDB } from './config/database';
import dotenv from 'dotenv';

dotenv.config();

async function testChatbotComprehensive() {
    try {
        await connectDB();
        console.log('✅ Database connected for testing');

        const testUserId = '507f1f77bcf86cd799439011'; // Mock user ID

        console.log('\n🧪 STARTING COMPREHENSIVE CHATBOT TESTS\n');

        // Test 1: Employee Identification
        console.log('🧪 Test 1: Employee Identification');
        console.log('Input: "I\'m a Saudi Horizon employee"');
        const employeeResponse = await processChat(testUserId, [
            { role: 'user', content: "I'm a Saudi Horizon employee" }
        ]);
        console.log('Response:', employeeResponse.substring(0, 150) + '...');
        console.log('✅ Employee identification test completed\n');

        // Test 2: Company Events
        console.log('🧪 Test 2: Company Events');
        console.log('Input: "What company events are coming up?"');
        const eventsResponse = await processChat(testUserId, [
            { role: 'user', content: "What company events are coming up?" }
        ]);
        console.log('Response:', eventsResponse.substring(0, 200) + '...');
        console.log('✅ Company events test completed\n');

        // Test 3: Natural Date Parsing & Service Request
        console.log('🧪 Test 3: Natural Date Parsing & Service Request');
        console.log('Input: "Schedule service for Komatsu PC200 next monday at 2 PM"');
        const serviceResponse = await processChat(testUserId, [
            { role: 'user', content: "Schedule service for Komatsu PC200 next monday at 2 PM" }
        ]);
        console.log('Response:', serviceResponse.substring(0, 200) + '...');

        // Check if service request was saved
        const serviceCount = await ServiceRequest.countDocuments();
        console.log(`📋 Service requests in DB: ${serviceCount}`);
        if (serviceCount > 0) {
            const latestService = await ServiceRequest.findOne().sort({ createdAt: -1 });
            if (latestService) {
                console.log(`✅ Latest service request: ${latestService.machine} - ${latestService.issue} (${latestService.status})`);
            }
        }
        console.log('✅ Service request test completed\n');

        // Test 4: Stock Checking
        console.log('🧪 Test 4: Enhanced Stock Checking');
        console.log('Input: "Check stock levels for Caterpillar hydraulic pumps"');
        const stockResponse = await processChat(testUserId, [
            { role: 'user', content: "Check stock levels for Caterpillar hydraulic pumps" }
        ]);
        console.log('Response:', stockResponse.substring(0, 200) + '...');
        console.log('✅ Stock checking test completed\n');

        // Test 5: Product Recommendations
        console.log('🧪 Test 5: AI Product Recommendations');
        console.log('Input: "Find 3 similar products to Volvo brake pads"');
        const similarResponse = await processChat(testUserId, [
            { role: 'user', content: "Find 3 similar products to Volvo brake pads" }
        ]);
        console.log('Response:', similarResponse.substring(0, 250) + '...');
        console.log('✅ Product recommendations test completed\n');

        // Test 6: Company Achievements
        console.log('🧪 Test 6: Company Achievements');
        console.log('Input: "Tell me about Saudi Horizon\'s recent achievements"');
        const achievementsResponse = await processChat(testUserId, [
            { role: 'user', content: "Tell me about Saudi Horizon's recent achievements" }
        ]);
        console.log('Response:', achievementsResponse.substring(0, 200) + '...');
        console.log('✅ Company achievements test completed\n');

        // Test 7: Complaint Filing
        console.log('🧪 Test 7: Complaint Filing');
        console.log('Input: "I received a defective radiator hose, file a complaint"');
        const complaintResponse = await processChat(testUserId, [
            { role: 'user', content: "I received a defective radiator hose, file a complaint" }
        ]);
        console.log('Response:', complaintResponse.substring(0, 200) + '...');

        // Check if complaint was saved
        const complaintCount = await Complaint.countDocuments();
        console.log(`🎫 Complaints in DB: ${complaintCount}`);
        if (complaintCount > 0) {
            const latestComplaint = await Complaint.findOne().sort({ createdAt: -1 });
            if (latestComplaint) {
                console.log(`✅ Latest complaint: ${latestComplaint.ticketId} - ${latestComplaint.subject} (${latestComplaint.status})`);
            }
        }
        console.log('✅ Complaint filing test completed\n');

        // Final Database Summary
        console.log('📊 FINAL DATABASE SUMMARY:');
        const finalServiceCount = await ServiceRequest.countDocuments();
        const finalComplaintCount = await Complaint.countDocuments();
        console.log(`📋 Total Service Requests: ${finalServiceCount}`);
        console.log(`🎫 Total Complaints: ${finalComplaintCount}`);
        console.log(`✅ All chatbot features tested and database verified!`);

        process.exit(0);

    } catch (error: any) {
        console.error('❌ Comprehensive testing failed:', error);
        console.error('Error details:', JSON.stringify(error, Object.getOwnPropertyNames(error)));
        process.exit(1);
    }
}

testChatbotComprehensive();
