import { Component } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { CryptoOptionsComponent } from './crypto-options/crypto-options.component';
import { CryptoPriceChartComponent } from './crypto-price-chart/crypto-price-chart.component';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, CryptoPriceChartComponent, CryptoOptionsComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'CryptoChart';
}
