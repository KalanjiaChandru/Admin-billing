import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase/firesbase";
import { doc, serverTimestamp, setDoc, Timestamp } from "firebase/firestore";

export const registerUser = async (
  email: string,
  Password: string,
  profile: { firstName: string; lastName: string }
) => {
  const credentialUser = await createUserWithEmailAndPassword(
    auth,
    email,
    Password
  );

  const user = credentialUser.user;

  await setDoc(doc(db, "users", user.uid), {
    ...profile,
    email,
    role: "user",
    createdAt: serverTimestamp(),
    uid: user.uid,
  });

  return user;
};
