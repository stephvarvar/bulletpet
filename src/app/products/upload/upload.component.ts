import { Component, OnDestroy } from '@angular/core';
import { AngularFireStorage, AngularFireUploadTask } from '@angular/fire/compat/storage';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { v4 as uuid } from 'uuid'
import { last, switchMap } from 'rxjs/operators'
import { AngularFireAuth } from '@angular/fire/compat/auth';
import firebase from 'firebase/compat/app';
import { ProductService } from 'src/app/service/product.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-upload',
  templateUrl: './upload.component.html',
  styleUrls: ['./upload.component.css']
})

export class UploadComponent implements OnDestroy {
  isDragover = false
  file: File | null = null
  hideForm = false
  showAlert = false
  alertMsg = 'Please wait! Your file is being uploaded'
  alertColor = 'blue'
  inSubmission = false
  percentage = 0
  showPercentage = false
  user: firebase.User | null = null
  task?: AngularFireUploadTask

  constructor(
    private storage: AngularFireStorage,
    private auth: AngularFireAuth,
    private productService: ProductService,
    private router: Router
  ) {
    auth.user.subscribe(user => this.user = user)
   }


  title = new FormControl('', {
    validators: [
      Validators.required,
      Validators.minLength(3)
    ]
  })
  description = new FormControl('', {
    validators: [
      Validators.required,
      Validators.minLength(3)
    ]
  })
  price = new FormControl('', {
    validators: [
      Validators.required
    ]
  })


  uploadForm = new FormGroup({
    title: this.title,
    description: this.description,
    price: this.price
  })

  ngOnDestroy(): void {
    this.task?.cancel()
  }

  storeFile($event: Event){
    this.isDragover = false

    this.file = ($event as DragEvent).dataTransfer ?
    ($event as DragEvent).dataTransfer?.files.item(0) ?? null :
    ($event.target as HTMLInputElement).files?.item(0) ?? null

    if(!this.file || this.file.type !== 'image/jpeg') {
      return
    }
    this.hideForm = true
  }

  uploadFile(){
    this.uploadForm.disable()
    this.showAlert = true
    this.alertMsg = 'Please wait! Your file is being uploaded'
    this.alertColor = 'blue'  
    this.inSubmission = true
    this.showPercentage = true

  
    const prodFileName = uuid()
    const prodPath = `products/${prodFileName}.jpeg`
    this.task = this.storage.upload(prodPath, this.file)
    const prodRef = this.storage.ref(prodPath)

     this.task.percentageChanges().subscribe(progress => {
        this.percentage = progress as number / 100
      })

      this.task.snapshotChanges().pipe(
        last(),
        switchMap(() => prodRef.getDownloadURL())
      ).subscribe({
        next: async (url) => {
          const product = {
            uid: this.user?.uid as string,
            displayName: this.user?.displayName as string,
            title: this.title.value as string,
            description: this.description.value as string,
            price: this.price.value as string,
            fileName: `${prodFileName}.jpeg`,
            url,
            timestamp: firebase.firestore.FieldValue.serverTimestamp()
          }

          const prodDocRef = await this.productService.createProduct(product)

          console.log(product)

          this.alertMsg = 'Success! Your file has been uploaded.'
          this.alertColor = 'green'
          this.showPercentage = false

          setTimeout(() => {
              this.router.navigate([
                'products', prodDocRef.id
              ])
          }, 1000)
        },
        error: (error) => {
          this.uploadForm.enable()
          this.alertMsg = 'An unexpected error occured, please try again later.'
          this.alertColor = 'red'
          this.inSubmission = true
          this.showPercentage = false
          console.log(error)
        }
      })
    }
  }