package com.gymates.app.data.model

data class ErrorResponse(
    val message: String,
    val error: String?,
    val statusCode: Int?
)
