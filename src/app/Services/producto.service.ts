import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, map, catchError, of } from 'rxjs';
import { Producto } from '../models/producto';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private xmlUrl = 'assets/productos.xml';

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private http: HttpClient
  ) {}

  getProductos(): Observable<Producto[]> {
    // Evitar ejecutar en el servidor (SSR), donde DOMParser no existe
    if (!isPlatformBrowser(this.platformId)) {
      return of([] as Producto[]);
    }
    return this.http.get(this.xmlUrl, { responseType: 'text' }).pipe(
      map(xmlString => {
        const parser = new DOMParser();
        const xml = parser.parseFromString(xmlString, 'application/xml');
        const productos: Producto[] = [];
        const nodes = xml.getElementsByTagName('producto');
        for (let i = 0; i < nodes.length; i++) {
          const node = nodes[i];
          const rawImg = node.getElementsByTagName('imagen')[0]?.textContent?.trim() || '';
          const imagen = rawImg && !/^https?:\/\//i.test(rawImg) && !rawImg.startsWith('assets/')
            ? `assets/images/${rawImg}`
            : rawImg;
          productos.push({
            id: Number(node.getElementsByTagName('id')[0].textContent),
            nombre: node.getElementsByTagName('nombre')[0].textContent || '',
            descripcion: node.getElementsByTagName('descripcion')[0].textContent || '',
            precio: Number(node.getElementsByTagName('precio')[0].textContent),
            imagen
          });
        }
        return productos;
      }),
      catchError(err => {
        console.error('Error cargando productos.xml', err);
        return of([] as Producto[]);
      })
    );
  }
}