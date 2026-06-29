export interface IDetalleFactura {
  producto: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

export interface IFactura {
  numero: string;
  fecha: string;
  cliente: string;
  cedula: string;
  direccion: string;
  telefono: string;
  detalles: IDetalleFactura[];
  subtotal: number;
  iva: number;
  total: number;
}
