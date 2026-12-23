# Sanjay Kushwaha - Portfolio (MERN)

React (Vite) + framer-motion, Node/Express, MongoDB. Red / black / grey theme.
MongoDB me projects, profile (photo, skills, timeline) aur visitors ke contact messages store hote hain.

## Setup
Node.js 18+ aur MongoDB (local ya Atlas) chahiye.

```bash
# 1) Backend
cd server
npm install
cp .env.example .env        # Windows: copy .env.example .env
npm run seed                # admin + aapka profile + 3 GitHub projects
npm run dev                 # http://localhost:5000

# 2) Frontend (naya terminal)
cd client
npm install
npm run dev                 # http://localhost:5173
```

## Admin
- Login: http://localhost:5173/admin/login  (footer ke chhote "Admin" link se bhi)
- Default: `admin@portfolio.com` / `Admin@12345` (`.env` me ADMIN_EMAIL / ADMIN_PASSWORD badal sakte ho). **Production me zaroor badalna.**
- Password bhool gaye: `cd server && node resetAdmin.js apna@email.com NayaPassword`

### Admin me kya hota hai
- **Projects:** add / edit / delete. Excel, Python, Power BI, Tableau, SQL, ML, Web category. Cover image, extra screenshots, GitHub / live link, aur Excel ya Python file upload (visitors download kar sakte hain). "Featured" ON karne par landing page par bada spotlight card banta hai.
- **Profile & Photo:** hero ki photo, resume PDF, naam, headline, about, contact, social links, stats, skills aur growth timeline.
- **Messages:** contact form ke messages, Reply (email), WhatsApp, status.

## Notes
- GitHub section browser se seedha GitHub API se live repos laata hai (`githubUsername` Profile me badlo).
- Skills ke percentage seed me andaze se hain. Admin > Profile me apne asli level daalo.
- Phone / WhatsApp khali ho to website par hide rehte hain.
- Uploads `server/uploads` me jaate hain (png, jpg, webp, gif, xlsx, xls, csv, pdf, py, ipynb, zip, pbix, twbx; max 25 MB).
- Production: `cd client && npm run build`; alag domain par ho to `VITE_API_URL` aur `VITE_SERVER_URL` set karo, aur server `.env` me `CLIENT_URL`, `JWT_SECRET`.

## Free hosting (short)
1. **Database:** MongoDB Atlas free (M0). Network Access me `0.0.0.0/0` allow karo, connection string `MONGO_URI` me.
2. **Backend:** Render (Web Service, Root Directory `server`, Build `npm install`, Start `npm start`). Env: `MONGO_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`. Ek baar Shell/local se `npm run seed` chalao.
3. **Frontend:** Vercel ya Netlify (Root Directory `client`, build `npm run build`, output `dist`). Env: `VITE_API_URL=https://<backend>.onrender.com/api` aur `VITE_SERVER_URL=https://<backend>.onrender.com`.
Free Render service idle me so jati hai (pehli request slow) aur uski disk temporary hoti hai, isliye admin se upload ki gayi files redeploy par ud sakti hain.

## Permanent uploads (Cloudinary, free)
Render free par disk temporary hoti hai. Admin se upload ki files (photo, screenshots, Excel, PDF) permanent rakhne ke liye:
1. cloudinary.com par free account banao. Dashboard > Settings > API Keys / "API Environment variable" se `cloudinary://...` wali value copy karo.
2. Render > Environment me `CLOUDINARY_URL` naam se wo value daalo (ya `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`). Redeploy.
3. Server start par log me `Uploads: Cloudinary (permanent)` dikhega. Set na ho to files local disk par jati hain.
Images Cloudinary par image ki tarah, baaki files (xlsx, py, pdf, zip) raw ki tarah save hoti hain, aur website par seedha https link se khulti hain.
