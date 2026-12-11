import { HttpClient } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';
import { Monitor } from '../monitor.model';
import { firstValueFrom } from 'rxjs';

@Injectable({providedIn:'root'})
export class MonitorsService {
    constructor(private http:HttpClient){}
     private url = 'http://localhost:3000/monitors';
   getAll():Promise<Monitor[]>{
    return firstValueFrom(this.http.get<Monitor[]>(this.url))
   }
   getById(id:number):Promise<Monitor>{
    return firstValueFrom(this.http.get<Monitor>(`${this.url}/${id}`))
   }
   create(monitor: Omit<Monitor, 'id'>):Promise<Monitor>{
    return firstValueFrom(this.http.post<Monitor>(this.url,monitor))
   }
   delete(id:number):Promise<void>{
    return firstValueFrom(this.http.delete<void>(`${this.url}/${id}`))
   }
}
