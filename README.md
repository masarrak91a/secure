README.md
Secure Messaging Application — 3DES-CBC Encryption Demo

This project is a secure messaging demonstration application built using React / Next.js and CryptoJS. The application demonstrates how plaintext messages are encrypted using the 3DES-CBC algorithm before being displayed and later decrypted back into readable plaintext.

The project was developed as part of the Software Testing and Quality Assurance course.

Features
Send plaintext messages between users
Encrypt messages using 3DES-CBC
Display encrypted ciphertext inside the UI
Decrypt ciphertext back into plaintext
Display Base64 and Hexadecimal ciphertext
CBC mode with random IV generation
Compound Components React architecture
Cybersecurity dashboard style interface
Encryption telemetry visualization
Theme switching support
Technologies Used
Next.js
React
CryptoJS
JavaScript
CSS
Project Structure
/components
   /Chat
      index.jsx
      Message.jsx
      MessageList.jsx
      Input.jsx
      EncryptionBadge.jsx
      InfoPanel.jsx

/lib
   crypto.js
Installation
1. Clone the Repository
git clone <repository-url>
2. Open the Project Folder
cd secure-messaging-app
3. Install Dependencies
npm install
Environment Variables

Create a .env.local file in the root directory:

ENCRYPTION_KEY=your-secret-key
Running the Project

Start the development server:

npm run dev

Then open:

http://localhost:3000
Build Validation

To verify that the project builds correctly:

npm run build

To run lint validation:

npm run lint
Encryption Workflow
Plaintext Message
↓
3DES-CBC Encryption
↓
Ciphertext Generation
↓
Ciphertext Displayed in UI
↓
Decryption
↓
Readable Plaintext
Educational Purpose Notice

This project is designed for educational and demonstration purposes.

Although the project demonstrates real encryption using 3DES-CBC, some implementation decisions were simplified for classroom visualization and frontend demonstration.

Modern production systems typically use stronger algorithms such as AES together with secure backend key management.