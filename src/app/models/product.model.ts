import firebase from 'firebase/compat/app'

export default interface IProduct {
    docID?: string;
    uid: string;
    displayName: string;
    title: string;
    fileName: string;
    url: string;
    description: string;
    price: string;
    sku: string;
    timestamp: firebase.firestore.FieldValue;
}