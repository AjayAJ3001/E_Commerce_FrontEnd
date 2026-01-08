import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-invoice',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './invoice.html',
  styleUrls: ['./invoice.css']
})
export class InvoiceComponent implements OnInit {
  invoiceData: any;
  isDownloading = false;

  constructor(private router: Router) { }

  ngOnInit() {
    console.log('InvoiceComponent initialized');
    const invoiceDataStr = sessionStorage.getItem('invoiceData') || localStorage.getItem('latestInvoice');
    const orderDataStr = sessionStorage.getItem('orderData');

    if (invoiceDataStr) {
      this.invoiceData = JSON.parse(invoiceDataStr);
      console.log('Loaded invoiceData:', this.invoiceData);
    } else if (orderDataStr) {
      this.invoiceData = JSON.parse(orderDataStr);
      this.invoiceData.orderId = 'ORD-' + Math.floor(Math.random() * 1000000);
      console.warn('Fallback to orderData');
    } else {
      console.error('No data found');
      this.router.navigate(['/']);
    }
  }

  printInvoice() {
    window.print();
  }

  downloadInvoice() {
    const data = document.getElementById('printable-area');
    if (data) {
      this.isDownloading = true;
      import('html2canvas').then(html2canvas => {
        import('jspdf').then(jsPDFModule => {
          const jsPDF = jsPDFModule.default;
          html2canvas.default(data, {
            scale: 2,
            useCORS: true,
            logging: false,
            backgroundColor: '#ffffff'
          }).then(canvas => {
            const imgWidth = 208;
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
            const contentDataURL = canvas.toDataURL('image/png');
            let pdf = new jsPDF('p', 'mm', 'a4');
            let position = 0;
            pdf.addImage(contentDataURL, 'PNG', 0, position, imgWidth, imgHeight);
            pdf.save(`Invoice_${(this.invoiceData?.orderId || '').toString().slice(-8) || 'Order'}.pdf`);
            this.isDownloading = false;
          }).catch(() => this.isDownloading = false);
        }).catch(() => this.isDownloading = false);
      }).catch(() => this.isDownloading = false);
    }
  }

  continueShopping() {
    sessionStorage.removeItem('invoiceData');
    sessionStorage.removeItem('orderData');
    this.router.navigate(['/']);
  }

  getSubtotal(): number {
    return this.invoiceData?.items?.reduce((total: number, item: any) =>
      total + (item.price * item.quantity), 0) || 0;
  }

  getTax(): number {
    return this.getSubtotal() * 0.1;
  }

  getShipping(): number {
    return this.getSubtotal() > 50 ? 0 : 5.99;
  }
}