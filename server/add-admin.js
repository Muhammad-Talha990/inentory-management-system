const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const readline = require('readline');

// Load environment variables
require('dotenv').config();

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

// User Schema (matching your existing schema)
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['admin', 'manager', 'staff'], default: 'staff' },
    createdAt: { type: Date, default: Date.now },
});

const User = mongoose.model('User', userSchema);

async function addAdmin() {
    try {
        // Connect to MongoDB
        console.log('Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB!\n');

        // Get user input
        const name = await question('Enter admin name: ');
        const email = await question('Enter admin email: ');
        const password = await question('Enter admin password: ');

        // Hash password
        console.log('\nHashing password...');
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const newAdmin = new User({
            name,
            email,
            password: hashedPassword,
            role: 'admin'
        });

        await newAdmin.save();
        console.log('\n✅ Admin user created successfully!');
        console.log(`Name: ${name}`);
        console.log(`Email: ${email}`);
        console.log(`Role: admin\n`);

    } catch (error) {
        if (error.code === 11000) {
            console.error('\n❌ Error: Email already exists in database!');
        } else {
            console.error('\n❌ Error creating admin:', error.message);
        }
    } finally {
        rl.close();
        await mongoose.connection.close();
        console.log('Database connection closed.');
        process.exit(0);
    }
}

addAdmin();
