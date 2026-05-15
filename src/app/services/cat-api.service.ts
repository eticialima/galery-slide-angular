import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Cat {
  id: string;
  url: string;
  width: number;
  height: number;
}

@Injectable({
  providedIn: 'root'
})
export class CatApiService {
  private apiUrl = 'https://api.thecatapi.com/v1/images/search';
  private apiKey = 'live_b0Jkr4Ucs9kWG8RVBj5GHqEPZPPCZlV3gP0pCQ3A7k2hM0KuXGqF0bvLVH8rxQKv';

  constructor(private http: HttpClient) {}

  getCats(limit: number = 12, breed?: string): Observable<Cat[]> {
    let params = new HttpParams()
      .set('limit', limit.toString())
      .set('api_key', this.apiKey);

    if (breed) {
      params = params.set('breed_ids', breed);
    }

    return this.http.get<Cat[]>(this.apiUrl, { params });
  }
}
