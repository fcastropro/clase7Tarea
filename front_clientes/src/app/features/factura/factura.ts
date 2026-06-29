import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IFactura, IDetalleFactura } from '../../core/interfaces/ifactura';

@Component({
  selector: 'app-factura',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './factura.html',
  styleUrl: './factura.css'
})
export class Factura {
  frmFactura: FormGroup;
  frmDetalle: FormGroup;
  detalles: IDetalleFactura[] = [];
  factura?: IFactura;
  mensaje = '';

  constructor(private readonly fb: FormBuilder) {
    const fechaActual = new Date().toISOString().substring(0, 10);

    this.frmFactura = this.fb.group({
      numero: new FormControl('001-001-000000001', [Validators.required]),
      fecha: new FormControl(fechaActual, [Validators.required]),
      cliente: new FormControl('', [Validators.required, Validators.minLength(3)]),
      cedula: new FormControl('', [Validators.required, Validators.minLength(10), Validators.maxLength(13)]),
      direccion: new FormControl('', [Validators.required]),
      telefono: new FormControl('', [Validators.required, Validators.minLength(7), Validators.maxLength(17)])
    });

    this.frmDetalle = this.fb.group({
      producto: new FormControl('', [Validators.required, Validators.minLength(2)]),
      cantidad: new FormControl(1, [Validators.required, Validators.min(1)]),
      precioUnitario: new FormControl(0.01, [Validators.required, Validators.min(0.01)])
    });
  }

  agregarDetalle(): void {
    this.mensaje = '';

    if (this.frmDetalle.invalid) {
      this.frmDetalle.markAllAsTouched();
      return;
    }

    const producto = this.limpiar(this.frmDetalle.value.producto ?? '');
    const cantidad = Number(this.frmDetalle.value.cantidad ?? 0);
    const precioUnitario = Number(this.frmDetalle.value.precioUnitario ?? 0);

    this.detalles.push({
      producto,
      cantidad,
      precioUnitario,
      subtotal: cantidad * precioUnitario
    });

    this.frmDetalle.reset({
      producto: '',
      cantidad: 1,
      precioUnitario: 0.01
    });

    this.generarReporte();
  }

  eliminarDetalle(indice: number): void {
    this.detalles.splice(indice, 1);
    this.generarReporte();
  }

  generarReporte(): void {
    this.mensaje = '';

    if (this.frmFactura.invalid) {
      this.frmFactura.markAllAsTouched();
      this.mensaje = 'Complete los datos de la factura.';
      return;
    }

    if (this.detalles.length === 0) {
      this.mensaje = 'Ingrese al menos un producto.';
      return;
    }

    const subtotal = this.detalles.reduce((total, item) => total + item.subtotal, 0);
    const iva = subtotal * 0.15;
    const total = subtotal + iva;

    this.factura = {
      numero: this.limpiar(this.frmFactura.value.numero ?? ''),
      fecha: this.frmFactura.value.fecha ?? '',
      cliente: this.limpiar(this.frmFactura.value.cliente ?? ''),
      cedula: this.limpiar(this.frmFactura.value.cedula ?? ''),
      direccion: this.limpiar(this.frmFactura.value.direccion ?? ''),
      telefono: this.limpiar(this.frmFactura.value.telefono ?? ''),
      detalles: this.detalles,
      subtotal,
      iva,
      total
    };
  }

  limpiarFormulario(): void {
    const fechaActual = new Date().toISOString().substring(0, 10);

    this.frmFactura.reset({
      numero: '001-001-000000001',
      fecha: fechaActual,
      cliente: '',
      cedula: '',
      direccion: '',
      telefono: ''
    });

    this.frmDetalle.reset({
      producto: '',
      cantidad: 1,
      precioUnitario: 0.01
    });

    this.detalles = [];
    this.factura = undefined;
    this.mensaje = '';
  }

  imprimir(): void {
    this.generarReporte();

    if (this.factura) {
      setTimeout(() => window.print(), 100);
    }
  }

  private limpiar(valor: string): string {
    return valor.trim().replaceAll('<', '').replaceAll('>', '');
  }
}
