import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBA_A8tH9qtWxmqKdf8YkoXtU5GWtbZyfA",
  authDomain: "cineverse-dc123.firebaseapp.com",
  projectId: "cineverse-dc123",
  appId: "1:376810931444:web:775c683279f4e7d6f68aa1",
};

export const auth = getAuth(initializeApp(firebaseConfig));