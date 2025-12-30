package com.gymates.app.data.repository

import com.google.gson.Gson
import com.gymates.app.data.model.*
import com.gymates.app.data.remote.RetrofitClient

class AuthRepository {
    
    private val apiService = RetrofitClient.apiService
    private val gson = Gson()
    
    private fun parseErrorMessage(errorBody: String?): String {
        return try {
            if (errorBody != null) {
                val errorResponse = gson.fromJson(errorBody, ErrorResponse::class.java)
                errorResponse.message
            } else {
                "Error desconocido"
            }
        } catch (e: Exception) {
            errorBody ?: "Error desconocido"
        }
    }
    
    suspend fun register(
        email: String,
        username: String,
        password: String,
        fullName: String
    ): Result<String> {
        return try {
            val request = RegisterRequest(email, username, password, fullName)
            val response = apiService.register(request)
            
            if (response.isSuccessful && response.body() != null) {
                val authResponse = response.body()!!
                RetrofitClient.setAuthToken(authResponse.token)
                Result.success(authResponse.token)
            } else {
                val errorMessage = parseErrorMessage(response.errorBody()?.string())
                Result.failure(Exception(errorMessage))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
    
    suspend fun login(email: String, password: String): Result<String> {
        return try {
            val request = LoginRequest(email, password)
            val response = apiService.login(request)
            
            if (response.isSuccessful && response.body() != null) {
                val authResponse = response.body()!!
                RetrofitClient.setAuthToken(authResponse.token)
                Result.success(authResponse.token)
            } else {
                val errorMessage = parseErrorMessage(response.errorBody()?.string())
                Result.failure(Exception(errorMessage))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
    
    suspend fun forgotPassword(email: String): Result<String> {
        return try {
            val request = ForgotPasswordRequest(email)
            val response = apiService.forgotPassword(request)
            
            if (response.isSuccessful && response.body() != null) {
                Result.success(response.body()!!.message)
            } else {
                Result.failure(Exception(response.message() ?: "Error al enviar email"))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
    
    suspend fun resetPassword(token: String, newPassword: String): Result<String> {
        return try {
            val request = ResetPasswordRequest(token, newPassword)
            val response = apiService.resetPassword(request)
            
            if (response.isSuccessful && response.body() != null) {
                Result.success(response.body()!!.message)
            } else {
                Result.failure(Exception(response.message() ?: "Error al actualizar contraseña"))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
    
    suspend fun googleAuth(
        googleId: String,
        email: String,
        fullName: String,
        profilePicture: String?
    ): Result<String> {
        return try {
            val request = GoogleAuthRequest(googleId, email, fullName, profilePicture)
            val response = apiService.googleAuth(request)
            
            if (response.isSuccessful && response.body() != null) {
                val authResponse = response.body()!!
                RetrofitClient.setAuthToken(authResponse.token)
                Result.success(authResponse.token)
            } else {
                val errorMessage = parseErrorMessage(response.errorBody()?.string())
                Result.failure(Exception(errorMessage))
            }
        } catch (e: Exception) {
            Result.failure(e)
        }
    }
    
    fun logout() {
        RetrofitClient.setAuthToken(null)
    }
}
