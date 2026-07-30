// Interfaz genérica para cualquier respuesta del API
export interface ApiResponse<T> {
  Status: boolean;
  Value: any; // puede ser null o algún valor adicional
  Datos: T[];
  Msg: string;
  TotalRecords: number;
  TotalPages: number;
}
