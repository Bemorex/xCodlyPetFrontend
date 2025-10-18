import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiAuthService } from './api-auth';

export interface UploadResponse {
  message: string;
  url?: string;
  urls?: string[];
  filename?: string;
  count?: number;
}

@Injectable({
  providedIn: 'root',
})
export class ApiUploadService {
  private http = inject(HttpClient);
  private authService = inject(ApiAuthService);
  private apiUrl = environment.apiUrl;

  uploadImage(file: File, folder: string = 'general'): Observable<UploadResponse> {
    const headers = this.authService.getAuthHeaders();
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', folder);

    return this.http.post<UploadResponse>(`${this.apiUrl}/upload/image`, formData, { headers });
  }

  uploadImages(files: File[], folder: string = 'general'): Observable<UploadResponse> {
    const headers = this.authService.getAuthHeaders();
    const formData = new FormData();

    files.forEach((file) => {
      formData.append('files', file);
    });
    formData.append('folder', folder);

    return this.http.post<UploadResponse>(`${this.apiUrl}/upload/images`, formData, { headers });
  }

  uploadPetImages(files: File[]): Observable<UploadResponse> {
    const headers = this.authService.getAuthHeaders();
    const formData = new FormData();

    files.forEach((file) => {
      formData.append('files', file);
    });

    return this.http.post<UploadResponse>(`${this.apiUrl}/upload/pet-images`, formData, {
      headers,
    });
  }

  uploadReportImages(files: File[]): Observable<UploadResponse> {
    const headers = this.authService.getAuthHeaders();
    const formData = new FormData();

    files.forEach((file) => {
      formData.append('files', file);
    });

    return this.http.post<UploadResponse>(`${this.apiUrl}/upload/report-images`, formData, {
      headers,
    });
  }

  uploadProfileImage(file: File): Observable<UploadResponse> {
    const headers = this.authService.getAuthHeaders();
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post<UploadResponse>(`${this.apiUrl}/upload/profile-image`, formData, {
      headers,
    });
  }

  deleteImage(imageUrl: string): Observable<any> {
    const headers = this.authService.getAuthHeaders();
    return this.http.delete(
      `${this.apiUrl}/upload/image?image_url=${encodeURIComponent(imageUrl)}`,
      { headers }
    );
  }

  deleteImages(imageUrls: string[]): Observable<any> {
    const headers = this.authService.getAuthHeaders();
    return this.http.delete(`${this.apiUrl}/upload/images`, {
      headers,
      body: { image_urls: imageUrls },
    });
  }

  getImageInfo(imageUrl: string): Observable<any> {
    const headers = this.authService.getAuthHeaders();
    return this.http.get(
      `${this.apiUrl}/upload/image/info?image_url=${encodeURIComponent(imageUrl)}`,
      { headers }
    );
  }

  getImageUrl(relativePath: string): string {
    if (relativePath.startsWith('http')) {
      return relativePath;
    }

    if (relativePath.startsWith('/uploads/')) {
      return `http://localhost:8001${relativePath}`;
    }

    return `http://localhost:8001/uploads/${relativePath}`;
  }

  validateImageFile(file: File): { valid: boolean; error?: string } {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    const maxSizeBytes = 10 * 1024 * 1024; // 10MB

    if (!allowedTypes.includes(file.type)) {
      return {
        valid: false,
        error: 'Tipo de archivo no válido. Solo se permiten: JPG, PNG, GIF, WEBP',
      };
    }

    if (file.size > maxSizeBytes) {
      return {
        valid: false,
        error: 'El archivo es demasiado grande. Máximo 10MB',
      };
    }

    return { valid: true };
  }

  validateImageFiles(files: File[]): { valid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (files.length > 10) {
      errors.push('Máximo 10 archivos por upload');
    }

    files.forEach((file, index) => {
      const validation = this.validateImageFile(file);
      if (!validation.valid) {
        errors.push(`Archivo ${index + 1}: ${validation.error}`);
      }
    });

    return {
      valid: errors.length === 0,
      errors,
    };
  }
}
