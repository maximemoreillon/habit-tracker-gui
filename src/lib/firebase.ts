import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const app = initializeApp({
	apiKey: 'AIzaSyDHKtaVzfCdc3xXaibiGmERLJ_JI6Srq-c',
	authDomain: 'habit-tracker-50a9c.firebaseapp.com',
	projectId: 'habit-tracker-50a9c',
	storageBucket: 'habit-tracker-50a9c.appspot.com',
	messagingSenderId: '572563891763',
	appId: '1:572563891763:web:7f2769d7d9efa0ca012546'
});

export const auth = getAuth(app);
export const firestore = getFirestore(app);
