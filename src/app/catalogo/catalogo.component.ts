import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { finalize } from 'rxjs';
import { Producto } from '../models/producto';
import { ProductoService } from '../Services/producto.service';
import { CarritoService } from '../servicios/carrito.service';
import { CarritoComponent } from '../componentes/carrito/carrito.component';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule, CarritoComponent],
  templateUrl: './catalogo.component.html',
  styleUrls: ['./catalogo.component.css']
})
export class CatalogoComponent implements OnInit {
  productos: Producto[] = [];
  loading = true;

  private carritoService = inject(CarritoService);

  constructor(private productoService: ProductoService) {}

  ngOnInit(): void {
    this.productoService
      .getProductos()
      .pipe(finalize(() => (this.loading = false)))
      .subscribe((data) => {
        this.productos = data;
      });
  }

  agregar(producto: Producto) {
    this.carritoService.agregar(producto);
  }

  onImgError(evt: Event) {
    const el = evt.target as HTMLImageElement;
    // Fallback: simple SVG placeholder (gray box) inline as data URL
    const svg = encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="250" height="180">\n' +
      '<rect width="100%" height="100%" fill="#e5e7eb"/>\n' +
      '<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#6b7280" font-family="Arial" font-size="14">Imagen no disponible</text>\n' +
      '</svg>'
    );
    el.src = `data:image/svg+xml;charset=utf-8,${svg}`;
  }
}
