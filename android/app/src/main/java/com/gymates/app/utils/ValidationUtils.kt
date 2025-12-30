package com.gymates.app.utils

import android.util.Patterns

object ValidationUtils {
    
    data class ValidationResult(
        val isValid: Boolean,
        val errorMessage: String? = null
    )
    
    fun validateEmail(email: String): ValidationResult {
        return when {
            email.isBlank() -> ValidationResult(false, "El email es requerido")
            !Patterns.EMAIL_ADDRESS.matcher(email).matches() -> 
                ValidationResult(false, "Ingresa un email válido")
            else -> ValidationResult(true)
        }
    }
    
    fun validateUsername(username: String): ValidationResult {
        return when {
            username.isBlank() -> ValidationResult(false, "El nombre de usuario es requerido")
            username.length < 3 -> ValidationResult(false, "Mínimo 3 caracteres")
            username.length > 20 -> ValidationResult(false, "Máximo 20 caracteres")
            !username.matches(Regex("^[a-zA-Z0-9_]+$")) -> 
                ValidationResult(false, "Solo letras, números y guiones bajos")
            else -> ValidationResult(true)
        }
    }
    
    fun validateFullName(fullName: String): ValidationResult {
        return when {
            fullName.isBlank() -> ValidationResult(false, "El nombre completo es requerido")
            fullName.length < 2 -> ValidationResult(false, "Mínimo 2 caracteres")
            fullName.length > 50 -> ValidationResult(false, "Máximo 50 caracteres")
            else -> ValidationResult(true)
        }
    }
    
    fun validatePassword(password: String): ValidationResult {
        return when {
            password.isBlank() -> ValidationResult(false, "La contraseña es requerida")
            password.length < 8 -> ValidationResult(false, "Mínimo 8 caracteres")
            !password.any { it.isUpperCase() } -> 
                ValidationResult(false, "Debe contener al menos una mayúscula")
            !password.any { it.isLowerCase() } -> 
                ValidationResult(false, "Debe contener al menos una minúscula")
            !password.any { it.isDigit() } -> 
                ValidationResult(false, "Debe contener al menos un número")
            else -> ValidationResult(true)
        }
    }
    
    fun validatePasswordConfirmation(password: String, confirmPassword: String): ValidationResult {
        return when {
            confirmPassword.isBlank() -> ValidationResult(false, "Confirma tu contraseña")
            password != confirmPassword -> ValidationResult(false, "Las contraseñas no coinciden")
            else -> ValidationResult(true)
        }
    }
    
    fun getPasswordStrength(password: String): PasswordStrength {
        if (password.length < 8) return PasswordStrength.WEAK
        
        var score = 0
        if (password.length >= 12) score++
        if (password.any { it.isUpperCase() }) score++
        if (password.any { it.isLowerCase() }) score++
        if (password.any { it.isDigit() }) score++
        if (password.any { !it.isLetterOrDigit() }) score++
        
        return when {
            score < 3 -> PasswordStrength.WEAK
            score < 5 -> PasswordStrength.MEDIUM
            else -> PasswordStrength.STRONG
        }
    }
    
    enum class PasswordStrength {
        WEAK, MEDIUM, STRONG
    }
}
