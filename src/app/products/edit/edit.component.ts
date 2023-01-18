import { Component, OnInit, OnDestroy, Input, OnChanges, Output, EventEmitter } from '@angular/core';
import { ModalService } from 'src/app/service/modal.service';
import IProduct from 'src/app/models/product.model';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ProductService } from 'src/app/service/product.service';



@Component({
  selector: 'app-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.css']
})

export class EditComponent implements OnInit, OnDestroy, OnChanges {
  
  @Input() activeProd: IProduct | null = null
  inSubmission = false
  showAlert = false
  alertColor = 'blue'
  alertMsg = 'Please wait, updating product.'
  @Output() update = new EventEmitter

  prodID = new FormControl()

  prodImg = new FormControl()

  title = new FormControl('', {
    validators: [
      Validators.required,
      Validators.minLength(3)
    ],
    nonNullable: true
  })
  description = new FormControl('', {
    validators: [
      Validators.required,
      Validators.minLength(3)
    ],
    nonNullable: true
  })
  price = new FormControl('', {
    validators: [
      Validators.required
    ],
    nonNullable: true
  })

  editForm = new FormGroup({
    title: this.title,
    description: this.description,
    price: this.price
  })


  constructor(
    private modal: ModalService,
    private productService: ProductService,
    ) { }

  ngOnInit(): void {
    this.modal.register('editProd')
  }

  ngOnDestroy() {
    this.modal.unregister('editProd')
  }

  ngOnChanges(){
    if(!this.activeProd){
      return
    }
    this.inSubmission = false
    this.showAlert = false
    this.prodID.setValue(this.activeProd.docID)
    this.title.setValue(this.activeProd.title)
    this.description.setValue(this.activeProd.description)
    this.price.setValue(this.activeProd.price)
  }

  async submit(){
    if(!this.activeProd){
      return
    }
      this.inSubmission = true
      this.showAlert = true
      this.alertColor = 'blue'
      this.alertMsg = 'Please wait, updating product.'

    try {
      await this.productService.updateProduct(
      this.prodID.value,
      this.title.value,
      this.description.value,
      this.price.value
      )
    } catch(e) {
      this.inSubmission = false
      this.alertColor = 'red'
      this.alertMsg = 'Something went wrong. Try again later.'
      return
    }
      this.activeProd.title = this.title.value
      this.update.emit(this.activeProd)
      this.inSubmission = false
      this.alertColor = 'green'
      this.alertMsg = 'Success!'
  }
}
