# AI-Powered Coffee Shop Web App ☕🤖

## 📌 Deskripsi Proyek
Proyek ini adalah prototipe aplikasi web *e-commerce* untuk kedai kopi modern ("Brew Coffee Shop") yang mengintegrasikan teknologi **Generative AI**. Dibangun menggunakan ekosistem *Front-End* modern, aplikasi ini menawarkan pengalaman antarmuka yang elegan, responsif, dan interaktif (Single Page Application).

Integrasi dengan **Google Gemini API** (`@google/genai`) memungkinkan aplikasi ini untuk memiliki fitur-fitur cerdas generasi berikutnya (seperti asisten virtual, rekomendasi menu dinamis, atau pembuatan konten otomatis).

## 🛠️ Teknologi yang Digunakan
- **Framework Utama:** React.js (v19)
- **Build Tool:** Vite
- **Styling:** Tailwind CSS (v4)
- **Routing:** React Router DOM
- **Icons & Animations:** Lucide React & Motion
- **AI Integration:** Google Gen AI SDK (`@google/genai`)

## 🚀 Cara Menjalankan Secara Lokal (Local Setup)

**Prasyarat:**
- Node.js terinstal di komputer.
- Kunci API (API Key) dari Google AI Studio.

**Langkah-langkah:**
1. Clone repository ini:
   \`\`\`bash
   git clone https://github.com/indraarya77/ai-coffee-shop-react.git
   cd ai-coffee-shop-react
   \`\`\`

2. Instal semua *dependencies*:
   \`\`\`bash
   npm install
   \`\`\`

3. Pengaturan *Environment Variables*:
   Buat file baru bernama `.env.local` di *root* direktori proyek, lalu masukkan Gemini API Key Anda:
   \`\`\`env
   GEMINI_API_KEY=masukkan_api_key_anda_di_sini
   \`\`\`

4. Jalankan *Development Server*:
   \`\`\`bash
   npm run dev
   \`\`\`
   Aplikasi dapat diakses melalui browser pada `http://localhost:3000` (atau *port* yang tertera di terminal).