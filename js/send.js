// 태블릿 페이지는 대원을 '추가'만 해요. 읽기 함수는 아예 불러오지 않아요.
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const db = getFirestore(initializeApp(firebaseConfig));

export function sendRescuer(r) {
  return addDoc(collection(db, "rescuers"), { ...r, t: serverTimestamp() });
}
