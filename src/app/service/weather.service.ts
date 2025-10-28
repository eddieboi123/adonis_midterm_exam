import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private apiKey = 'f4f4fbeb6aad46f09c141121252310';
  private apiURL = 'https://api.weatherapi.com/v1/';

  constructor(private http: HttpClient){}

  getWeather(city: string): Observable<any>{
    const url = `${this.apiURL}current.json?key=${this.apiKey}&query=${city}`;
    return this.http.get(url);
  }
}
