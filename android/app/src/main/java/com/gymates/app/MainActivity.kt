package com.gymates.app

import android.app.Activity
import android.os.Bundle
import android.util.Log
import androidx.activity.ComponentActivity
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.compose.setContent
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.compose.rememberNavController
import com.google.android.gms.auth.api.signin.GoogleSignIn
import com.google.android.gms.common.api.ApiException
import com.gymates.app.data.local.TokenManager
import com.gymates.app.data.remote.RetrofitClient
import com.gymates.app.navigation.NavGraph
import com.gymates.app.navigation.Screen
import com.gymates.app.ui.theme.GymatesTheme
import com.gymates.app.ui.viewmodel.AuthUiState
import com.gymates.app.ui.viewmodel.AuthViewModel
import com.gymates.app.utils.GoogleSignInHelper

class MainActivity : ComponentActivity() {
    
    private lateinit var tokenManager: TokenManager
    
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        
        tokenManager = TokenManager(this)
        
        val savedToken = tokenManager.getToken()
        if (savedToken != null) {
            RetrofitClient.setAuthToken(savedToken)
        }
        
        setContent {
            GymatesTheme {
                Surface(color = MaterialTheme.colorScheme.background) {
                    val navController = rememberNavController()
                    val authViewModel: AuthViewModel = viewModel()
                    
                    val authUiState by authViewModel.uiState.collectAsState()
                    
                    // Launcher para Google Sign-In
                    val googleSignInLauncher = rememberLauncherForActivityResult(
                        contract = ActivityResultContracts.StartActivityForResult()
                    ) { result ->
                        Log.d("MainActivity", "Google Sign-In result: ${result.resultCode}")
                        
                        if (result.resultCode == Activity.RESULT_OK) {
                            val task = GoogleSignIn.getSignedInAccountFromIntent(result.data)
                            try {
                                val account = task.getResult(ApiException::class.java)
                                Log.d("MainActivity", "Google account: ${account?.email}")
                                
                                account?.let {
                                    // Llamar al backend con los datos de Google
                                    authViewModel.googleAuth(
                                        googleId = it.id ?: "",
                                        email = it.email ?: "",
                                        fullName = it.displayName ?: "",
                                        profilePicture = it.photoUrl?.toString()
                                    )
                                }
                            } catch (e: ApiException) {
                                Log.e("MainActivity", "Google Sign-In failed", e)
                                Log.e("MainActivity", "Error code: ${e.statusCode}")
                                // Mostrar error al usuario
                                authViewModel.setError("Error al iniciar sesión con Google. Por favor intenta nuevamente.")
                            }
                        } else if (result.resultCode == Activity.RESULT_CANCELED) {
                            Log.d("MainActivity", "User cancelled Google Sign-In")
                            // Resetear estado para que el botón quede habilitado
                            authViewModel.resetState()
                        }
                    }
                    
                    // Observar el éxito de Google Auth y guardar token
                    LaunchedEffect(authUiState) {
                        if (authUiState is AuthUiState.Success) {
                            val token = (authUiState as AuthUiState.Success).token
                            if (token.isNotEmpty()) {
                                Log.d("MainActivity", "Saving token from Google Auth")
                                tokenManager.saveToken(token)
                            }
                        }
                    }
                    
                    val startDestination = if (tokenManager.isLoggedIn()) {
                        Screen.Home.route
                    } else {
                        Screen.Login.route
                    }
                    
                    NavGraph(
                        navController = navController,
                        startDestination = startDestination,
                        authViewModel = authViewModel,
                        onGoogleSignInClick = {
                            val signInIntent = GoogleSignInHelper.getGoogleSignInClient(this).signInIntent
                            googleSignInLauncher.launch(signInIntent)
                        },
                        onLogout = {
                            // Cerrar sesión local
                            tokenManager.clearToken()
                            RetrofitClient.setAuthToken(null)
                            
                            // Cerrar sesión de Google para que muestre selector la próxima vez
                            GoogleSignInHelper.getGoogleSignInClient(this).signOut()
                            
                            navController.navigate(Screen.Login.route) {
                                popUpTo(0) { inclusive = true }
                            }
                        },
                        tokenManager = tokenManager
                    )
                }
            }
        }
    }
}
