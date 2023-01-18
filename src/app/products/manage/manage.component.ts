import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute, Params } from '@angular/router';
import { ProductService } from 'src/app/service/product.service';
import IProduct from 'src/app/models/product.model';
import { ModalService } from 'src/app/service/modal.service';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-manage',
  templateUrl: './manage.component.html',
  styleUrls: ['./manage.component.css']
})
export class ManageComponent implements OnInit {

  videoOrder = '1'
  products: IProduct[] = []
  activeProd: IProduct | null = null
  sort$: BehaviorSubject<string>

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private prodService: ProductService,
    private modal: ModalService
  ) { 
    this.sort$ = new BehaviorSubject(this.videoOrder)
  }

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params: Params) => {
      this.videoOrder = params.sort === '2' ? params.sort : '1'
      this.sort$.next(this.videoOrder)
    })

    this.prodService.getUserProducts(this.sort$).subscribe(docs => {
      this.products = []

      docs.forEach(doc => {
        this.products.push({
          ...doc.data(),
          docID: doc.id
        }) 
      })
    })
  }

  sort(event: Event) {
    const { value } = (event.target as HTMLSelectElement)

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        sort: value
      }
    })
  }

    openModal($event: Event, product: IProduct){
      $event.preventDefault()

      this.activeProd = product
      this.modal.toggleModal('editProd')
    }

    update($event: IProduct){
      this.products.forEach((element, index) => {
        if(element.docID == $event.docID)
        this.products[index].title = $event.title
      })
    }

    deleteProd($event: Event, product: IProduct){
      $event.preventDefault()

      this.prodService.deleteProd(product)

      this.products.forEach((element, index) => {
        if(element.docID == product.docID) {
          this.products.splice(index, 1)
        }
      })
    }
  
}

