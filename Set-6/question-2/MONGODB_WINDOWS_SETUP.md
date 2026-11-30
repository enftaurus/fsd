# Running Set-6 Question 2 on Windows (MongoDB setup from start)

The app connects to `mongodb://127.0.0.1:27017/studentdb`, so MongoDB must be running.
If MongoDB is not installed, use **Option A** (install on the PC, works offline) or **Option B** (MongoDB Atlas, cloud, needs internet).

---

## Option A - Install MongoDB on Windows

### Step 1: Check Node.js
Open **CMD**:
```
node -v
```
If it shows an error, install Node.js **LTS** from https://nodejs.org and reopen CMD.

### Step 2: Download MongoDB
1. Go to https://www.mongodb.com/try/download/community
2. Version: latest, Platform: **Windows**, Package: **msi**
3. Click **Download**.

### Step 3: Install
1. Run the `.msi` -> Next -> accept license -> choose **Complete**.
2. On **Service Configuration**: keep **"Install MongoD as a Service"** ticked (MongoDB starts automatically). Leave other settings default.
3. Keep **"Install MongoDB Compass"** ticked (GUI to see data).
4. Click **Install** (allow admin permission).

### Step 4: Check MongoDB is running
- Press `Win + R` -> type `services.msc` -> Enter.
- Find **MongoDB Server (MongoDB)** -> status should be **Running**.
- If not, right-click -> **Start**.

### Step 5: Run the project
```
cd Set-6\question-2
npm install
npm run dev
```
Expected output:
```
Server running on http://localhost:3000
MongoDB connected
```

### Step 6: Test
- Open http://localhost:3000 in the browser -> redirects to `/students` -> shows `[]` at first.
- Use **Thunder Client** (VS Code extension) or **Postman**:
  - **POST** `http://localhost:3000/students`, Body -> JSON:
    ```json
    {"name":"Rahul","rollNo":101,"branch":"CSE","marks":85}
    ```
    Terminal prints: `Student Created: Rahul (Roll 101)`
  - Copy the `_id` from the response, then:
  - **PUT** `http://localhost:3000/students/<id>` with body `{"marks":90}`
  - **DELETE** `http://localhost:3000/students/<id>`
- Open **MongoDB Compass** -> **Connect** (default `mongodb://localhost:27017`) -> `studentdb` -> `students` to see the data.

### If the service did not install / does not start
Start MongoDB manually in a **new CMD window** and keep it open:
```
mkdir C:\data\db
"C:\Program Files\MongoDB\Server\8.0\bin\mongod.exe" --dbpath C:\data\db
```
(Change `8.0` to the version folder you have.) Then run Step 5 in another CMD window.

---

## Option B - MongoDB Atlas (no install, needs internet)

1. Sign up free at https://www.mongodb.com/cloud/atlas/register
2. **Create** -> choose **Free (M0)** cluster.
3. Security Quickstart:
   - Create a **username and password** (note them down).
   - IP access: **Add My Current IP Address** (or `0.0.0.0/0` if the network changes).
4. **Connect -> Drivers** -> copy the connection string:
   ```
   mongodb+srv://rahul:<password>@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority
   ```
5. Put your password and add `studentdb` after `.net/`:
   ```
   mongodb+srv://rahul:mypass123@cluster0.abcde.mongodb.net/studentdb?retryWrites=true&w=majority
   ```
6. Run in **CMD** (note the `^` before `&`, CMD needs it):
   ```
   cd Set-6\question-2
   npm install
   set MONGO_URI=mongodb+srv://rahul:mypass123@cluster0.abcde.mongodb.net/studentdb?retryWrites=true^&w=majority
   npm run dev
   ```
   In **PowerShell** use this instead of the `set` line:
   ```
   $env:MONGO_URI="mongodb+srv://rahul:mypass123@cluster0.abcde.mongodb.net/studentdb?retryWrites=true&w=majority"
   ```
   The variable lasts only for that terminal window.
7. Test the same way as Step 6. In Atlas, see data under **Browse Collections**.

---

## Testing with PowerShell (instead of Postman)

The Linux `curl` commands break in PowerShell because of quoting. Use these:
```
Invoke-RestMethod http://localhost:3000/students

Invoke-RestMethod -Method Post -Uri http://localhost:3000/students -ContentType "application/json" -Body '{"name":"Rahul","rollNo":101,"branch":"CSE","marks":85}'

Invoke-RestMethod -Method Put -Uri http://localhost:3000/students/PASTE_ID -ContentType "application/json" -Body '{"marks":90}'

Invoke-RestMethod -Method Delete -Uri http://localhost:3000/students/PASTE_ID
```

---

## Common problems

| Problem | Fix |
|---|---|
| `MongoDB error: connect ECONNREFUSED 127.0.0.1:27017` | MongoDB not running - start the service or run `mongod` manually |
| Atlas: `bad auth` | Wrong username/password in the string |
| Atlas: timeout / could not connect | IP not allowed - add `0.0.0.0/0` in Network Access |
| `'nodemon' is not recognized` | Run `npm install` first |
| `EADDRINUSE 3000` | Another server is running - press Ctrl + C in that terminal |
| PowerShell: `running scripts is disabled` | Use CMD, or run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once |

Other backends (Set 4, 5, 13, 15) do not use MongoDB - just `npm install` and `npm run dev`.
