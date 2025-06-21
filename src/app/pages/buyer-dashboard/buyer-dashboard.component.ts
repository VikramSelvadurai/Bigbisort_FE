import { Component } from '@angular/core';

@Component({
  selector: 'app-buyer-dashboard',
  templateUrl: './buyer-dashboard.component.html',
  styleUrls: ['./buyer-dashboard.component.scss']
})
export class BuyerDashboardComponent {
  orders = [
    {
      productId: 'P101',
      productName: 'Product A',
      orderDate: '2025-06-18',
      paymentMethod: 'Credit Card',
      quantity: 5
    },
    {
      productId: 'P102',
      productName: 'Product B',
      orderDate: '2025-06-17',
      paymentMethod: 'Net Banking',
      quantity: 3
    },
    {
      productId: 'P103',
      productName: 'Product C',
      orderDate: '2025-06-16',
      paymentMethod: 'UPI',
      quantity: 2
    }
  ];
}
