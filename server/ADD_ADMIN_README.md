# Add Admin User Script

This script allows you to easily add admin users to the database.

## Usage

1. Make sure your server `.env` file is configured with `MONGO_URI`
2. Run the script:
   ```bash
   node add-admin.js
   ```
3. Follow the prompts to enter:
   - Admin name
   - Admin email
   - Admin password

The script will:
- Hash the password securely using bcrypt
- Create the admin user in MongoDB
- Confirm successful creation

## Example

```bash
$ node add-admin.js
Connecting to MongoDB...
Connected to MongoDB!

Enter admin name: John Doe
Enter admin email: john@example.com
Enter admin password: securepassword123

Hashing password...

✅ Admin user created successfully!
Name: John Doe
Email: john@example.com
Role: admin

Database connection closed.
```

## Notes

- The script will prevent duplicate emails
- Passwords are automatically hashed with bcrypt (salt rounds: 10)
- All users created with this script have the 'admin' role
