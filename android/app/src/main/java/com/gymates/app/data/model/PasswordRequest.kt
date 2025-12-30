package com.gymates.app.data.model

data class ForgotPasswordRequest(
    val email: String
)

data class ResetPasswordRequest(
    val token: String,
    val newPassword: String
)

data class GoogleAuthRequest(
    val googleId: String,
    val email: String,
    val fullName: String,
    val profilePicture: String?
)

data class MessageResponse(
    val message: String
)
