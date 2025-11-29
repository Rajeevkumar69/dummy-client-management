import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BaseService } from './base.service';
import { map, catchError, timeout } from 'rxjs/operators';

@Injectable({
     providedIn: 'root'
})
export class ApiService extends BaseService {

     constructor(
          protected _http: HttpClient
     ) {
          super();
     }

     public getUser() {
          let url: string = 'https://jsonplaceholder.typicode.com/users';
          return this._http.get(url).pipe(map(this.handleMap), catchError(this.handleError));
     }
}