import mongoose from 'mongoose';
import ServiceRequest from './models/ServiceRequest';
import Complaint from './models/Complaint';
import { connectDB } from './config/database';
import dotenv from 'dotenv';

dotenv.config();

async function testDatabase() {
    try {
        await connectDB();
        console.log('✅ Database connected');

        // Check ServiceRequest count
        const serviceRequestCount = await ServiceRequest.countDocuments();
        console.log(`📋 Service Requests in DB: ${serviceRequestCount}`);

        if (serviceRequestCount > 0) {
            const recentRequests = await ServiceRequest.find().sort({ createdAt: -1 }).limit(3);
            console.log('Recent Service Requests:');
            recentRequests.forEach((req, index) => {
                console.log(`  ${index + 1}. ${req.machine} - ${req.issue} (${req.status})`);
                console.log(`     Created: ${req.createdAt}`);
                if (req.preferredTime) {
                    console.log(`     Preferred Time: ${req.preferredTime}`);
                }
            });
        }

        // Check Complaint count
        const complaintCount = await Complaint.countDocuments();
        console.log(`🎫 Complaints in DB: ${complaintCount}`);

        if (complaintCount > 0) {
            const recentComplaints = await Complaint.find().sort({ createdAt: -1 }).limit(3);
            console.log('Recent Complaints:');
            recentComplaints.forEach((comp, index) => {
                console.log(`  ${index + 1}. ${comp.ticketId} - ${comp.subject} (${comp.status})`);
                console.log(`     Created: ${comp.createdAt}`);
            });
        }

        // Check if collections exist
        const collections = await mongoose.connection.db!.listCollections().toArray();
        const collectionNames = collections.map(col => col.name);
        console.log('📊 Available collections:', collectionNames);

        process.exit(0);
    } catch (error) {
        console.error('❌ Database test failed:', error);
        process.exit(1);
    }
}

testDatabase();
