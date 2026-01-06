import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
import { getDatabase, ref, set } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyDz8tvf4KgFiDyFdcwgMXv5BNrg46o_BmI",
    authDomain: "creative-studio-f6cca.firebaseapp.com",
    databaseURL: "https://creative-studio-f6cca-default-rtdb.firebaseio.com",
    projectId: "creative-studio-f6cca"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

const regBtn = document.getElementById('do-register');

if (regBtn) {
    regBtn.addEventListener('click', async () => {
        const email = document.getElementById('reg-email').value;
        const pass = document.getElementById('reg-pass').value;
        const studio = document.getElementById('reg-studio').value;

        if(!email || !pass || !studio) return alert("Please fill all fields");

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
            const uid = userCredential.user.uid;
            
            // Generate ID: VF + 4 random characters
            const studioID = "VF-" + Math.random().toString(36).substring(2, 6).toUpperCase();

            // Store in 'creators' folder so security rules work
            await set(ref(db, 'creators/' + studioID), {
                adminUID: uid,
                email: email,
                studioName: studio,
                studioID: studioID
            });

            // Update UI
            document.getElementById('reg-box').classList.add('hidden');
            document.getElementById('display-id').innerText = studioID;
            document.getElementById('success-box').classList.remove('hidden');

        } catch (error) {
            alert(error.message);
        }
    });
}