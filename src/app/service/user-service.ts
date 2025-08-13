import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private urlApi = "https://dummyjson.com/users";
  
  constructor(private http: HttpClient) {}

  public getData (): Observable<{ id: number; firstName: string; lastName: string }[]> {
    return this.http.get<{ users: { id: number; firstName: string; lastName: string }[] }>(this.urlApi).pipe(
      map(response => response.users)
    );
  }
}