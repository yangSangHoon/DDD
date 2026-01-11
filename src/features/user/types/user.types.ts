export interface UserProfile {
  id: string;
  email: string;
  name: string;
  profileImage?: string;
  bio?: string;
  phone?: string;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateProfileRequest {
  name?: string;
  bio?: string;
  phone?: string;
}

export interface UpdateProfileImageRequest {
  imageUri: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}
