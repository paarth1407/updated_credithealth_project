---
description: How to deploy the Credit Health app to Vercel
---

1. **Push your code to GitHub**:
   Ensure your latest changes are pushed to your GitHub repository.

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com) and sign in.
   - Click **"Add New"** > **"Project"**.
   - Import your `Credit-health` repository.

3. **Set Environment Variables**:
   - In the "Environment Variables" section, add:
     - **Key**: `GEMINI_API_KEY`
     - **Value**: [Your Gemini API Key]

4. **Deploy**:
   - Click **"Deploy"**.
   - Once finished, Vercel will provide a public URL (e.g., `credit-health.vercel.app`).

5. **Verify**:
   - Open the URL and test the "Fetch from Bureau" and Chatbot features.
