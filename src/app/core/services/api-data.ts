import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { ApiAuthService } from './api-auth';

@Injectable({
  providedIn: 'root',
})
export class ApiDataService {
  private http = inject(HttpClient);
  private authService = inject(ApiAuthService);
  private apiUrl = environment.apiUrl;

  getUserProfile(uid: string): Observable<any> {
    const headers = this.authService.getAuthHeaders();
    return this.http.get<any>(`${this.apiUrl}/users/${uid}`, { headers });
  }

  updateUserProfile(uid: string, data: any): Observable<any> {
    const headers = this.authService.getAuthHeaders();
    return this.http.put<any>(`${this.apiUrl}/users/profile`, data, { headers });
  }

  getAllUsers(): Observable<any[]> {
    const headers = this.authService.getAuthHeaders();
    return this.http.get<any[]>(`${this.apiUrl}/users`, { headers });
  }

  generatePetId(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      const r = (Math.random() * 16) | 0;
      const v = c == 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  getAllPets(): Observable<any[]> {
    const headers = this.authService.getAuthHeaders();
    return this.http
      .get<any[]>(`${this.apiUrl}/pets`, { headers })
      .pipe(map((pets) => pets.map((pet) => this.transformPetFromApi(pet))));
  }

  getUserPets(userId: string): Observable<any[]> {
    const headers = this.authService.getAuthHeaders();
    return this.http
      .get<any[]>(`${this.apiUrl}/pets/my-pets`, { headers })
      .pipe(map((pets) => pets.map((pet) => this.transformPetFromApi(pet))));
  }

  getPet(petId: string): Observable<any> {
    const headers = this.authService.getAuthHeaders();
    return this.http
      .get<any>(`${this.apiUrl}/pets/${petId}`, { headers })
      .pipe(map((pet) => this.transformPetFromApi(pet)));
  }

  async createPet(petData: any): Promise<void> {
    const headers = this.authService.getAuthHeaders();
    const transformedData = this.transformPetToApi(petData);

    return this.http.post<any>(`${this.apiUrl}/pets`, transformedData, { headers }).toPromise();
  }

  updatePet(petId: string, data: any): Promise<void> {
    const headers = this.authService.getAuthHeaders();
    const transformedData = this.transformPetToApi(data, true);

    return this.http
      .put<any>(`${this.apiUrl}/pets/${petId}`, transformedData, { headers })
      .toPromise();
  }

  async deletePet(petId: string): Promise<void> {
    const headers = this.authService.getAuthHeaders();
    return this.http.delete<any>(`${this.apiUrl}/pets/${petId}`, { headers }).toPromise();
  }

  private transformPetFromApi(pet: any): any {
    return {
      xId: pet.id,
      xIdUser: pet.user_id,
      xName: pet.name,
      xType: pet.type,
      xBreed: pet.breed,
      xBirthDate: new Date(pet.birth_date),
      xGender: pet.gender,
      xColorPrimary: pet.color_primary,
      xColorSecondary: pet.color_secondary,
      xDescription: pet.description,
      xImage: pet.images,
      xCurrentStatus: pet.current_status,
      xCreatedAt: new Date(pet.created_at),
      xUpdatedAt: pet.updated_at ? new Date(pet.updated_at) : null,
      xHasPedigree: pet.has_pedigree,
      xFurType: pet.fur_type,
      xIsDeceased: pet.is_deceased,
      xIsNeutered: pet.is_neutered,
    };
  }

  private transformPetToApi(pet: any, isUpdate: boolean = false): any {
    const transformed: any = {};

    if (!isUpdate) {
      transformed.user_id = this.authService.user()?.id;
    }

    if (pet.xName !== undefined) transformed.name = pet.xName;
    if (pet.xType !== undefined) transformed.type = pet.xType;
    if (pet.xBreed !== undefined) transformed.breed = pet.xBreed;
    if (pet.xBirthDate !== undefined) transformed.birth_date = pet.xBirthDate;
    if (pet.xGender !== undefined) transformed.gender = pet.xGender;
    if (pet.xColorPrimary !== undefined) transformed.color_primary = pet.xColorPrimary;
    if (pet.xColorSecondary !== undefined) transformed.color_secondary = pet.xColorSecondary;
    if (pet.xDescription !== undefined) transformed.description = pet.xDescription;
    if (pet.xImage !== undefined) transformed.images = pet.xImage;
    if (pet.xCurrentStatus !== undefined) transformed.current_status = pet.xCurrentStatus;
    if (pet.xHasPedigree !== undefined) transformed.has_pedigree = pet.xHasPedigree;
    if (pet.xFurType !== undefined) transformed.fur_type = pet.xFurType;
    if (pet.xIsDeceased !== undefined) transformed.is_deceased = pet.xIsDeceased;
    if (pet.xIsNeutered !== undefined) transformed.is_neutered = pet.xIsNeutered;

    return transformed;
  }

  generateReportId(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      const r = (Math.random() * 16) | 0;
      const v = c == 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  getAllReports(): Observable<any[]> {
    const headers = this.authService.getAuthHeaders();
    return this.http
      .get<any[]>(`${this.apiUrl}/reports`, { headers })
      .pipe(map((reports) => reports.map((report) => this.transformReportFromApi(report))));
  }

  getReport(reportId: string): Observable<any> {
    const headers = this.authService.getAuthHeaders();
    return this.http
      .get<any>(`${this.apiUrl}/reports/${reportId}`, { headers })
      .pipe(map((report) => this.transformReportFromApi(report)));
  }

  getUserReports(userId: string): Observable<any[]> {
    const headers = this.authService.getAuthHeaders();
    return this.http
      .get<any[]>(`${this.apiUrl}/reports/my-reports`, { headers })
      .pipe(map((reports) => reports.map((report) => this.transformReportFromApi(report))));
  }

  async createReport(reportData: any): Promise<void> {
    const headers = this.authService.getAuthHeaders();
    const transformedData = this.transformReportToApi(reportData);

    return this.http.post<any>(`${this.apiUrl}/reports`, transformedData, { headers }).toPromise();
  }

  updateReport(reportId: string, data: any): Promise<void> {
    const headers = this.authService.getAuthHeaders();
    const transformedData = this.transformReportToApi(data, true);

    return this.http
      .put<any>(`${this.apiUrl}/reports/${reportId}`, transformedData, { headers })
      .toPromise();
  }

  getReportsStats(): Observable<any> {
    const headers = this.authService.getAuthHeaders();
    return this.http.get<any>(`${this.apiUrl}/reports/stats`, { headers });
  }

  private transformReportFromApi(report: any): any {
    return {
      xId: report.id,
      xIdPet: report.pet_id,
      xIdUser: report.user_id,
      xReportType: report.report_type,
      xIncidentDate: new Date(report.incident_date),
      xIncidentTime: report.incident_time,
      xLastSeenLocation: report.last_seen_location,
      xLatitude: report.latitude,
      xLongitude: report.longitude,
      xCircumstances: report.circumstances,
      xRewardAmount: report.reward_amount,
      xImages: report.images,
      xStatus: report.status,
      xCreatedAt: new Date(report.created_at),
      xResolvedAt: report.resolved_at ? new Date(report.resolved_at) : null,
      xPetInfo: report.xPetInfo,
      xUserInfo: report.xUserInfo,
    };
  }

  private transformReportToApi(report: any, isUpdate: boolean = false): any {
    const transformed: any = {};

    if (!isUpdate) {
      transformed.user_id = this.authService.user()?.id;
    }

    if (report.xIdPet !== undefined) transformed.pet_id = report.xIdPet;
    if (report.xReportType !== undefined) transformed.report_type = report.xReportType;
    if (report.xIncidentDate !== undefined) transformed.incident_date = report.xIncidentDate;
    if (report.xIncidentTime !== undefined) transformed.incident_time = report.xIncidentTime;
    if (report.xLastSeenLocation !== undefined)
      transformed.last_seen_location = report.xLastSeenLocation;
    if (report.xLatitude !== undefined) transformed.latitude = report.xLatitude;
    if (report.xLongitude !== undefined) transformed.longitude = report.xLongitude;
    if (report.xCircumstances !== undefined) transformed.circumstances = report.xCircumstances;
    if (report.xRewardAmount !== undefined) transformed.reward_amount = report.xRewardAmount;
    if (report.xImages !== undefined) transformed.images = report.xImages;
    if (report.xStatus !== undefined) transformed.status = report.xStatus;

    return transformed;
  }
}
