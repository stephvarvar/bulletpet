import firebase from 'firebase/compat/app'

export default interface IProduct {
    prodID?: string;
    docID?: string;
    uid: string;
    displayName: string;
    title: string;
    fileName: string;
    url: string;
    description: string;
    price: string;
    timestamp: firebase.firestore.FieldValue;
}