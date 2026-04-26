
import { Injectable } from '@angular/core';
import { 
  AngularFirestore, AngularFirestoreCollection, 
  DocumentReference, QuerySnapshot 
} from '@angular/fire/compat/firestore';
import IProduct from '../models/product.model';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { switchMap, map } from 'rxjs/operators';
import { of, BehaviorSubject, combineLatest } from 'rxjs';
import { AngularFireStorage } from '@angular/fire/compat/storage';


@Injectable({
  providedIn: 'root'
})
export class ProductService {
  public productCollection: AngularFirestoreCollection<IProduct>
  pageProducts: IProduct[] = []
  pendingReq = false

  constructor(
    private db: AngularFirestore,
    private auth: AngularFireAuth,
    private storage: AngularFireStorage
  ) { 
    this.productCollection = db.collection('products')
  }

   createProduct(data: IProduct) : Promise<DocumentReference<IProduct>> {
    return this.productCollection.add(data)
  }

  getUserProducts(sort$: BehaviorSubject<string>){
    return combineLatest([
      this.auth.user, 
      sort$
    ]).pipe(
      switchMap(values => {
        const [user, sort] = values

        if(!user){
          return of([])
        }

        const query = this.productCollection.ref.where(
          'uid', '==', user.uid
        ).orderBy(
          'timestamp',
          sort === '1' ? 'desc' : 'asc'
        )
        return query.get()
      }),

      map(snapshot => (snapshot as QuerySnapshot<IProduct>).docs)
    )    
  }

  updateProduct(id: string, title: string, description: string, price: string, sku: string){
    return this.productCollection.doc(id).update({
      title,
      description,
      price,
      sku
    })
  }

   async deleteProd(product: IProduct) {
    const prodRef = this.storage.ref(`products/${product.fileName}`)

    await prodRef.delete()

    await this.productCollection.doc(product.docID).delete()
   }

   async getProducts(){
    if(this.pendingReq){
      return
    }

    this.pendingReq = true
    let query = this.productCollection.ref.orderBy(
      'timestamp', 'desc'
    ).limit(8)

    const { length } = this.pageProducts

    if(length){
      const lastDocID = this.pageProducts[length -1].docID
      const lastDoc = await this.productCollection.doc(lastDocID)
      .get()
      .toPromise()

      query = query.startAfter(lastDoc)
    }

    const snapshot = await query.get()

    snapshot.forEach(doc => {
      this.pageProducts.push({
        docID: doc.id,
        ...doc.data()
      })
    })

    this.pendingReq = false
   }

}
